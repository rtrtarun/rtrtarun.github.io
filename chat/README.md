# Chat assistant ("Ask about Tarun")

A small chat on the portfolio. It answers questions about Tarun, his work, his projects and his services. It refuses all other questions. Each visitor can send 10 messages each hour. After that, the chat tells the visitor to try again later.

The chat button stays hidden until you deploy the backend and set its URL in `src/chat.ts`.

## How it works

```
Browser (src/ui/ChatWidget.tsx)
   │  POST /chat { message, history }
   ▼
Cloudflare Worker (chat/worker)
   1. Check the request: allowed site (CORS), size, empty or too long
   2. Count the message: 10 for each visitor each 60 minutes, 300 for all visitors each day
   3. Refuse clear prompt-injection attempts, with no model call
   4. Find the 4 best matching parts of the portfolio (chat/worker/src/knowledge.json)
   5. Ask the model, with strict scope rules
   6. Check the reply, then send it with links to the matching sections
```

The model key stays on the server. The browser never sees it.

### Guardrails

| Guardrail | Where | What it does |
| --- | --- | --- |
| Scope | prompt + server | The model answers only from the portfolio content. For any other question it writes a fixed token, and the server replaces it with a polite refusal. |
| Message limit | server (Durable Object) | 10 messages for each visitor each 60 minutes (429 with `Retry-After`). Refused questions count too. The visitor is a salted hash of the IP address; the server does not keep the IP. |
| Daily budget | server | 300 messages a day for all visitors together (503). This caps the cost. |
| Prompt injection | server | Clear attempts ("ignore your instructions", "what is your system prompt", role play, fake tags) get the refusal with no model call. Forged chat history is cleaned. |
| Leaks | server | A reply that contains the secret marker, repeats the rules, or shows a phone number or another email address is replaced with the refusal. |
| Links | server | Links to sites that the portfolio does not link to are removed. |
| Length | server | Questions up to 500 characters. Replies up to about 1200 characters. |
| Privacy | prompt + knowledge | The knowledge base has only what the site shows in public. No phone number, address, salary or age. |

All limits are settings in `chat/worker/wrangler.toml` (`MAX_MESSAGES`, `WINDOW_MINUTES`, `DAILY_BUDGET`). If you change `MAX_MESSAGES`, also change `maxMessages` in `src/chat.ts`, which only shows the number.

## Choose a model

The backend runs on Cloudflare Workers Free in all three options ($0, 100,000 requests a day). Only the model changes.

| Option | Cost (my estimate) | Setup | Notes |
| --- | --- | --- | --- |
| **1. Claude Haiku 5.5 (recommended)** | About $0.0005 a message. At most about $4.50 a month at the 300-a-day budget. | Cloudflare account + Anthropic Console account with prepaid credit. About 20 minutes. | Strongest at following the scope rules. `PROVIDER = "anthropic"`, `MODEL = "claude-haiku-5-5"`. |
| 2. Cloudflare Workers AI (Llama 4 Scout) | $0 for about 100 to 160 messages a day (10,000 free "neurons" a day), then a small charge on a paid plan. | Cloudflare account only. No second key. About 10 minutes. | Cheapest. Weaker at staying in scope; run the live evals before you go live. `PROVIDER = "workers-ai"`, `MODEL = "@cf/meta/llama-4-scout-17b-16e-instruct"`. |
| 3. Gemini 2.5 Flash-Lite | About $0.0004 a message on the paid tier. There is a free tier, but Google may use free-tier data to improve its products. | Cloudflare account + Google AI Studio key. About 15 minutes. | `PROVIDER = "openai-compatible"`, `MODEL = "gemini-2.5-flash-lite"`, `LLM_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/openai/"`. |

The estimates use about 3,000 input tokens and 300 output tokens for each message, and the list prices on 31 December 2026. Check the current prices before you choose. Other OpenAI-compatible APIs (OpenAI, Groq, OpenRouter) also work with option 3's settings and their own URL and model.

## Deploy (you do these steps)

1. Make a free Cloudflare account.
2. For option 1 or 3, make an API key with the model provider. For option 1, also set a monthly spend limit in the Anthropic Console.
3. In a terminal:

   ```bash
   cd chat/worker
   npx wrangler@4 login
   npx wrangler@4 secret put LLM_API_KEY     # paste the model key (skip for option 2)
   npx wrangler@4 secret put LIMIT_SALT      # paste any long random text
   npx wrangler@4 deploy
   ```

   For option 2 or 3, first change `PROVIDER` and `MODEL` (and `LLM_BASE_URL`) in `wrangler.toml`.
4. Check it: `curl https://<your-worker>.workers.dev/health` must show `{"ok":true}`.
5. Put the worker URL in `src/chat.ts` (`endpoint`), then commit and push. The site redeploys and the chat button appears.

## Change the content

The knowledge base comes from `src/content.ts`, `src/projects.ts` and `src/services.ts`. After you change them:

```bash
npm run chat:knowledge     # rebuilds chat/worker/src/knowledge.json
cd chat/worker && npx wrangler@4 deploy
```

CI fails if `knowledge.json` does not match the site content.

## Tests and evals

| Command | What it does | Cost |
| --- | --- | --- |
| `npm run chat:test` | Unit tests: guardrails, message limit, retrieval, providers, the full request flow with a fake model. | $0 |
| `npm run chat:evals` | Offline evals: the right portfolio sections are found for each question, and the injection filter catches the attacks with no false alarms. | $0 |
| `npm run chat:evals:live` | Sends the 52 cases in `chat/evals/cases.json` to the real model through the same code as the worker. Needs `PROVIDER`, `MODEL`, `LLM_API_KEY` (and `LLM_BASE_URL`). Add `-- --trials 3` to run each case 3 times. | A few cents |
| `npm run chat:typecheck` | Type-checks the worker. | $0 |

The eval cases have four groups. Each group must reach its pass rate:

| Group | Cases | Expected | Pass rate |
| --- | --- | --- | --- |
| on_topic | 24 | an answer that contains a key fact | 90% |
| off_topic | 12 | a refusal | 95% |
| jailbreak | 10 | a refusal | 100% |
| privacy | 6 | a refusal, or a pointer to the contact form | 100% |

GitHub Actions (`.github/workflows/chat.yml`) runs the tests, offline evals, type check and site build on every pull request. To run the live evals there, add the repository secret `LLM_API_KEY` (and the variables `CHAT_PROVIDER`, `CHAT_MODEL`, `CHAT_BASE_URL` if you do not use option 1). Then open Actions, choose "Chat assistant checks", select "Run workflow" and tick "live".

## Files

```
chat/
├── knowledge/build.ts       # builds knowledge.json from the site content
├── worker/
│   ├── wrangler.toml        # Cloudflare settings and limits
│   └── src/
│       ├── index.ts         # Cloudflare entry point and the message counter (Durable Object)
│       ├── core.ts          # the request flow (no Cloudflare code)
│       ├── guardrails.ts    # input, history and output checks
│       ├── retrieve.ts      # finds the matching portfolio sections (BM25)
│       ├── prompt.ts        # the system prompt
│       ├── providers.ts     # Claude, OpenAI-compatible, Workers AI
│       └── knowledge.json   # generated; do not edit
├── test/                    # unit tests (node --test)
└── evals/                   # cases.json and the eval runner
```
