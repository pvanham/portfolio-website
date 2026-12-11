# Parker Van Ham — Portfolio Website

[![CI](https://github.com/pvanham/portfolio-website/actions/workflows/ci.yml/badge.svg)](https://github.com/pvanham/portfolio-website/actions/workflows/ci.yml)

Studio site for custom software, automations, AI tools, websites, and SEO. Visitors can read service pages and case studies, ask the on-site assistant, and send a project inquiry.

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript 5 (strict mode)
- **Styling:** Tailwind CSS 4
- **AI / RAG:** Vercel AI SDK, Upstash Vector (hybrid embeddings + BM25), OpenAI GPT-5.6 Luna
- **Rate Limiting:** Upstash Redis
- **Bot protection:** Vercel BotID
- **Contact:** Resend, with `@react-email/render` turning the React email template into HTML
- **Validation:** Zod
- **Animation:** Motion, used in the chat panel
- **Analytics:** Vercel Analytics

## Features

- **Homepage** — Offer, featured case studies, service list, process, FAQ, a working assistant prompt, and the project inquiry form
- **Services** — `/services` and statically generated `/services/[slug]` pages for automations, software, mobile apps, AI applications, websites, and SEO
- **Work** — `/work` and statically generated `/work/[slug]` case studies, each with its own Open Graph image. `/projects` and `/projects/[slug]` permanently redirect to the work routes
- **About, contact, and privacy** — `/about`, `/contact`, and `/privacy`
- **AI chatbot** — RAG assistant powered by OpenAI GPT-5.6 Luna. It answers from the Upstash Vector knowledge base through an agentic `retrieve` tool on the Vercel AI SDK
- **Contact form** — Server action with Zod validation, Vercel BotID, a honeypot, a timing check, keyword spam filtering, and an Upstash rate limit. `/skills` permanently redirects to `/services`

## Architecture

This is a Next.js App Router application. Pages are server-rendered so the marketing site, metadata, and case studies are the thing a visitor or search engine receives.

- **Server-rendered metadata.** Titles, descriptions, canonical URLs, Open Graph tags, and per-route `opengraph-image` files are generated on the server so Slack, Teams, and LinkedIn unfurl a designed preview instead of a bare title.
- **Static service and case-study pages.** Each service and case study is a statically generated route (`generateStaticParams`) so those links are shareable, indexable, and, for case studies, get their own OG image.
- **Server Actions for forms.** The contact form posts to a typed Server Action instead of a custom API route. Validation, BotID, rate limiting, and Resend delivery stay on the server.
- **Selective client JavaScript.** Pages stay Server Components. Client boundaries are the navbar, chat, and contact form. `ChatLoader` defers the chat session (AI SDK and markdown) until it is needed. Motion animates the chat panel.
- **Tailwind CSS 4 tokens.** Color, radius, and font tokens live in `:root` and are mapped through `@theme inline` so components use semantic classes (`bg-background`, `text-primary`) instead of one-off hex values.
- **Accessibility as a first-class constraint.** Semantic landmarks, a skip link, a single page `<h1>`, and a chat panel that is a focus-trapped modal on mobile but a non-modal docked panel on desktop, so the page stays usable while it is open.

### RAG chatbot

```mermaid
flowchart LR
  Txt["src/data/content/*.txt"] --> Ingest["ingest-data.ts chunking"]
  Ingest --> Vec["Upstash Vector hybrid index"]
  User["Visitor question"] --> UI["ChatSession useChat"]
  UI --> Api["POST /api/chat"]
  Api --> Guard["BotID + Upstash rate limit"]
  Guard --> Stream["streamText with retrieve tool"]
  Stream --> Vec
  Vec --> Stream
  Stream --> UI
  UI --> Cite["Retrieval steps + source citations"]
```

The `retrieve` tool returns structured output (`{ context, sources }`) and uses `toModelOutput` to hand the model only the text, so the UI can render which sources an answer came from and link back to those pages without changing the prompt.

### Contact email

The inquiry template is `src/components/email/ContactEmail.tsx`. Resend renders it with `@react-email/render`, which must stay installed. Without that package, submit throws and the form shows "An unexpected error occurred."

Until a sending domain is verified, mail goes out as `Studio Inquiry <onboarding@resend.dev>` to the Resend account address (`parkervanham@gmail.com`). Resend only delivers that test sender to the account email.

### Deployment

The site deploys on [Vercel](https://vercel.com). Environment variables live in the Vercel project. GitHub Actions runs `typecheck`, `lint`, and `build` on pushes to `main` and `development`, and on every pull request. CI uses Node.js 24.

## Project Structure

```
src/
├── app/              # Next.js App Router (pages, API routes, server actions)
├── components/       # UI primitives (ui/), chat/, marketing/, and email/
├── lib/              # Utilities, Upstash Vector client, site metadata, constants
├── data/             # services.ts, projects.ts, work.ts, faqs.ts
│   └── content/      # Plain-text RAG knowledge base (*.txt)
├── assets/           # Static images
└── scripts/          # Data ingestion for Upstash Vector
```

## Getting Started

### Prerequisites

- Node.js 20 or newer (CI uses 24)
- npm

### 1. Clone and install

```bash
git clone https://github.com/pvanham/portfolio-website.git
cd portfolio-website
npm install
```

### 2. Environment variables

Copy the example file and fill in your keys:

```bash
cp .env.example .env.local
```

Required variables:

```env
# AI chatbot (OpenAI)
OPENAI_API_KEY=sk-...

# Upstash Vector (RAG retrieval)
UPSTASH_VECTOR_REST_URL=https://...
UPSTASH_VECTOR_REST_TOKEN=...

# Upstash Redis (chat and contact rate limiting)
UPSTASH_REDIS_REST_URL=https://...
UPSTASH_REDIS_REST_TOKEN=...

# Contact form (Resend)
RESEND_API_KEY=re_...
```

### 3. RAG setup (Upstash Vector)

1. Create an [Upstash Vector](https://console.upstash.com/) index with built-in embedding support (e.g. `bge-small-en-v1.5`).
2. Create an [Upstash Redis](https://console.upstash.com/) database for rate limiting.
3. Add the credentials to `.env.local`.
4. Run the ingestion script to embed content from `src/data/content/*.txt`:

```bash
npm run ingest
```

To clear and re-ingest:

```bash
npm run ingest -- --clear
```

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command             | Description                                      |
| ------------------- | ------------------------------------------------ |
| `npm run dev`       | Start development server                         |
| `npm run build`     | Production build                                 |
| `npm run start`     | Start production server                          |
| `npm run lint`      | Run ESLint                                       |
| `npm run typecheck` | Generate Next.js types, then `tsc --noEmit`      |
| `npm run ingest`    | Ingest RAG content into Upstash Vector           |

## Updating the Chatbot Knowledge Base

Edit or add `.txt` files in `src/data/content/`. Current sources:

- `about_parker.txt`
- `skills.txt`
- `home.txt`
- `services.txt`
- `contact.txt`
- `Resume.txt`
- `project-best-cnc-router.txt`
- `project-buy-a-cnc-router.txt`
- `project-pulse-notifications.txt`
- `project-early-bird.txt`
- `project-tee-time-bot.txt`
- `project-industrial-cnc-router-leads.txt`
- `project-sous.txt`
- `project-portfolio-website.txt`
- `project-z3-wellness.txt`
- `project-el-parque.txt`
- `project-hospital-system.txt`

After changing content, re-run the ingestion script.

## Lighthouse

Measure scores against a production build (`npm run build && npm run start`), not the dev server. Re-measure after a redesign before recording numbers here.

## License

Private — all rights reserved.
