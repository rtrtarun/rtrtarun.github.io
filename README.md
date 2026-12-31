# Rongali Tarun | Agentic AI Engineer

Personal portfolio. React, TypeScript and Tailwind CSS on Vite, with no 3D or canvas rendering.

## Sections

| # | Section | Content |
| --- | --- | --- |
| 00 | Hero | Role, tagline, an animated agent-run trace, headline numbers |
| 01 | Projects | Gist cards; each opens a full case study at `#/projects/<slug>` (problem, architecture, features, guardrails, screenshots, status) |
| 02 | Experience | About, current focus, and the work history with clickable stories |
| 03 | Skills | Skill groups (some explain themselves) and certifications |
| 04 | Contact | Contact form, links, resume |

## Edit your content

- Projects: [src/projects.ts](src/projects.ts). Screenshots live in `public/assets/<project>/` as WebP.
- Everything else (about, experience, skills, certifications, links, contact): [src/content.ts](src/content.ts).
- Resume: `public/resume_sde_detailed.pdf`. Photo: `public/assets/tarun.jpg`.

A project without a UI can set `terminal` (a real request and response) instead of screenshots; with neither, its architecture is shown on the card.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Contact form

Messages are stored in a Google Sheet and emailed to you by a small Google Apps Script ([integrations/google-apps-script/Code.gs](integrations/google-apps-script/Code.gs), setup steps in its header). Deploy it as a web app, then set `contact.formUrl` in `src/content.ts` to its `/exec` URL. The form shows whether the message was stored; it is rate-limited per sender and has a honeypot for bots. With no URL set, the form opens the visitor's email app instead.

## Chat assistant

An "Ask about Tarun" chat answers questions about the portfolio only, with a limit of 10 messages for each visitor each hour. The backend is a small Cloudflare Worker in [chat/](chat/README.md), with guardrails, tests and evals. The chat button stays hidden until you deploy the worker and set `endpoint` in [src/chat.ts](src/chat.ts). Setup steps and model choices: [chat/README.md](chat/README.md).

## Deploy on GitHub Pages

`.github/workflows/deploy.yml` builds and publishes on every push to `main`. One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Structure

```
src/
├── content.ts      # profile, experience, skills, certifications, links
├── projects.ts     # project gists and case studies
├── services.ts     # service plans and prices (also used by the chat assistant)
├── chat.ts         # chat assistant settings (endpoint)
├── lib/            # theme, scroll lock, active section, project route
└── ui/             # Nav, Hero, Projects (cards + case study), Experience, Skills, Contact
```
