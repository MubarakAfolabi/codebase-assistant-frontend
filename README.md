# Codebase Assistant: frontend

The web app for [Codebase Assistant](ADD-LINK-HERE-backend-repo): ask plain-English questions about a GitHub repository and get answers that point to the exact files and lines they came from.

**Live demo:** https://codebase-assistant-frontend-pied.vercel.app/ · **API:** https://github.com/MubarakAfolabi/codebase-assistant

## What it does

- Pick an indexed repository, or **paste a public GitHub link** to add your own. It's private to your browser and deleted after 24 hours.
- Watch indexing progress while the repository is read.
- Ask a question and get an answer with numbered sources. Each source shows the file, line range and code excerpt, with a link to the lines on GitHub.
- Refusals are part of the design: **Not sure** when the code doesn't answer the question, and **Couldn't verify** when an answer named code that wasn't in what was retrieved.
- Works on phones: the sidebar becomes a menu and the repository name sits in the header.

## Built with

Next.js (App Router), React, TypeScript, Tailwind CSS v4, Zustand for state, and lucide-react for icons. Fonts are Inter, JetBrains Mono and Space Grotesk through `next/font`. Colours and fonts are CSS variables in `app/globals.css`.

## Run it

You need the API from the backend repository running first.

```bash
npm install
echo "NEXT_PUBLIC_API_URL=http://localhost:4000" > .env.local
npm run dev
```

Open http://localhost:3000. Set `NEXT_PUBLIC_API_URL` to wherever the API runs. The API's `ALLOWED_ORIGIN` must be this app's address.

## How it's organised

```
app/               layout, page, global styles
components/chat/   answer text, source cards, the answer states
components/home/   start screen, question box, indexing progress
components/layout/ header and sidebar
components/repos/  repository list, add-a-repo dialog, background refresh
store/             Zustand stores (repositories, chat, sidebar)
lib/api.ts         the only place that talks to the API
```

Added repositories are tied to a random id the app keeps in this browser's local storage and sends as `X-Session-Id`. It is not a login.

## Limits

- Answers are written by an AI model from the code it retrieves and can be wrong. Check the linked lines.
- Added repositories must be public, and large ones are rejected (about 300 chunks of code).
- Answers arrive all at once; they don't stream.
- The example questions on the start screen are written for the sample app.
