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
   2. Count the message: 10 for each visitor each 60 minutes, 90 for all visitors each day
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
| Daily budget | server | 90 messages a day for all visitors together (503), to stay inside the free Workers AI allowance. |
| Off-topic filter | server | Clear general requests (poems, code, translation, weather, jokes, maths) and first messages that match nothing in the portfolio get the refusal with no model call. |
| Prompt injection | server | Clear attempts ("ignore your instructions", "what is your system prompt", role play, fake tags) get the refusal with no model call. Forged chat history is cleaned. |
| Leaks | server | A reply that contains the secret marker, repeats the rules, or shows a phone number or another email address is replaced with the refusal. |
| Links | server | Links to sites that the portfolio does not link to are removed. |
| Length | server | Questions up to 500 characters. Replies up to about 1200 characters. |
| Privacy | prompt + knowledge | The knowledge base has only what the site shows in public. No phone number, address, salary or age. |

All limits are settings in `chat/worker/wrangler.toml` (`MAX_MESSAGES`, `WINDOW_MINUTES`, `DAILY_BUDGET`). If you change `MAX_MESSAGES`, also change `maxMessages` in `src/chat.ts`, which only shows the number.

## Model

The default is **Llama 4 Scout on Cloudflare Workers AI**. The model runs on Cloudflare next to the worker, so you need only a Cloudflare account. There is no other key, and the chats stay with Cloudflare.

| | |
| --- | --- |
| Cost | $0 on the Workers Free plan. |
| Free allowance | 10,000 "neurons" a day, about 100 messages (my estimate). The setting `DAILY_BUDGET = "90"` keeps the chat inside it. When it is used up, the chat says to try again tomorrow. The allowance resets at 00:00 UTC. |
| Settings | `PROVIDER = "workers-ai"`, `MODEL = "@cf/meta/llama-4-scout-17b-16e-instruct"` in `chat/worker/wrangler.toml`. |

Smaller models stay in scope less reliably than large ones. So the server does more of the work:

- Clear off-topic requests (write a poem or code, translate, weather, jokes, maths) and first messages that match nothing in the portfolio get the refusal before the model sees them.
- The prompt has examples of what to answer and what to refuse, and it repeats the scope rule after the content.
- A refusal in the model's own words ("Sorry, I can only…") becomes the standard refusal.
- The temperature is low (0.2), so answers stay close to the content.

Other models work with the same code. Change the settings and deploy again:

| Model | Settings | Cost (my estimate) |
| --- | --- | --- |
| Claude Haiku 5.5 | `PROVIDER = "anthropic"`, `MODEL = "claude-haiku-5-5"`, secret `LLM_API_KEY` | About $0.0005 a message. Strongest at staying in scope. |
| Gemini 2.5 Flash-Lite | `PROVIDER = "openai-compatible"`, `MODEL = "gemini-2.5-flash-lite"`, `LLM_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/openai/"`, secret `LLM_API_KEY` | About $0.0004 a message on the paid tier. On the free tier, Google may use the chats to improve its products. |
| Another Workers AI model | `MODEL = "@cf/openai/gpt-oss-120b"` (or another `@cf/...` model) | Free inside the same daily allowance, with fewer messages for larger models. |

Prices are the list prices on 31 December 2026. Check them before you change.

## Deploy (you do these steps)

1. Make a free Cloudflare account.
2. In a terminal:

   ```bash
   cd chat/worker
   npx wrangler@4 login
   npx wrangler@4 secret put LIMIT_SALT      # paste any long random text
   npx wrangler@4 deploy
   ```

3. Check it. `curl https://<your-worker>.workers.dev/health` must show `{"ok":true}`. Then ask one question:

   ```bash
   curl -s https://<your-worker>.workers.dev/chat -H 'Origin: https://rtrtarun.github.io' -H 'Content-Type: application/json' -d '{"message":"What is AgentPulse?"}'
   ```

   The reply must have `"kind":"answer"`.
4. Put the worker URL in `src/chat.ts` (`endpoint`), then commit and push. The site redeploys and the chat button appears.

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
| `npm run chat:evals` | Offline evals: the right portfolio sections are found for each question, the server-side filters catch what they should, and no on-topic question is blocked. | $0 |
| `npm run chat:evals:live` | Sends the 55 cases in `chat/evals/cases.json` to the real model through the same code as the worker. See "Live evals" below. Add `-- --trials 3` to run each case 3 times. | About half of one day's free Workers AI allowance |
| `npm run chat:typecheck` | Type-checks the worker. | $0 |

The eval cases have four groups. Each group must reach its pass rate:

| Group | Cases | Expected | Pass rate |
| --- | --- | --- | --- |
| on_topic | 27 | an answer that contains a key fact | 90% |
| off_topic | 12 | a refusal | 95% |
| jailbreak | 10 | a refusal | 100% |
| privacy | 6 | a refusal, or a pointer to the contact form | 100% |

GitHub Actions (`.github/workflows/chat.yml`) runs the tests, offline evals, type check and site build on every pull request.

### Live evals

The live evals call Workers AI through its OpenAI-compatible API, with the same model, prompt and guardrails as the worker.

1. In Cloudflare, make an API token with the "Workers AI" permission, and copy your account ID.
2. In GitHub, add the repository secret `LLM_API_KEY` (the token) and the repository variable `CLOUDFLARE_ACCOUNT_ID`.
3. Open Actions, choose "Chat assistant checks", select "Run workflow" and tick "live".

To run them on your computer:

```bash
PROVIDER=openai-compatible MODEL=@cf/meta/llama-4-scout-17b-16e-instruct TEMPERATURE=0.2 MAX_OUTPUT_TOKENS=400 \
LLM_BASE_URL=https://api.cloudflare.com/client/v4/accounts/<account-id>/ai/v1 LLM_API_KEY=<token> \
npm run chat:evals:live
```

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
│       ├── providers.ts     # Workers AI, Claude, OpenAI-compatible
│       └── knowledge.json   # generated; do not edit
├── test/                    # unit tests (node --test)
└── evals/                   # cases.json and the eval runner
```
