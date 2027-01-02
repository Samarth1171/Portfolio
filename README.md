# Samarth Saluja — Portfolio

Personal portfolio for Samarth Saluja. The site is built to feel like opening a designer’s Figma file: file tabs, a canvas, and a quiet inspector.

This repository currently contains **stage 1**: project setup, the design system, navigation, the opening intro, the Home hero, and the zoomed-out photo board.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script              | Purpose                    |
| ------------------- | -------------------------- |
| `npm run dev`       | Local development server   |
| `npm run build`     | Production build           |
| `npm run start`     | Serve the production build |
| `npm run lint`      | ESLint                     |
| `npm run typecheck` | TypeScript, no emit        |
| `npm run format`    | Prettier                   |

Copy `.env.example` to `.env.local` only when later stages need secrets. Stage 1 runs with no environment variables.

## What’s in stage 1

- Design tokens matching `docs/tokens/tokens.json`, using the cool monochrome palette
- Shared controls with hover, focus-visible, pressed, disabled, and loading states
- One navbar: face mark, name, file tabs, Work with me
- Intro screen with **Have a look**, dismissed for the session
- Home hero: **Learning through experimenting**, Mumbai, @samvetica
- Zoomable photo board with selectable placeholder tiles
- Stub routes: `/works`, `/works/[slug]`, `/playground`, `/playground/[slug]`, `/blog/[slug]`, `/about`, `/contact`
- Design system review page at `/design-system`

Admin, comments, scribble, reactions, the rest of Home, and the CMS are later stages.

## Architecture

```
src/app/                 App Router pages
src/components/ui/       Design system
src/components/layout/   Navbar and shell
src/components/intro/    Opening screen
src/components/home/     Hero, canvas, inspector, toolbar
src/lib/content/         Content repository interface + local seed
src/styles/tokens.css    Figma variable tokens
public/assets/           Exported SVG identity, wordmark, icons
docs/                    PRD, roadmap, copy, handoff
```

Pages read projects, posts, experiments, and canvas photos through `content` in `src/lib/content`. Stage 1 uses a local repository. A later stage can swap in the portfolio’s own Supabase project without rewriting the UI.

Do not hardcode project case studies in markup. Seed data keeps `[TODO]` notes in source where facts are still missing. Unfinished optional content stays unpublished.

## Later-stage decisions already respected

- Comments will be private, ephemeral on the page, rate limited, and stored for the owner
- Admin will live on a secret slug from env, with a hashed password, server checks, rate-limited login, an httpOnly session cookie, and noindex
- Social sync is deferred; profiles stay manual
- Behance embeds will use an official URL plus a fallback
- The portfolio gets its own Supabase project
- No emails in this build

See `SECURITY.md` and `docs/HANDOFF.md`.

## License

MIT-ready. A LICENSE file will be added when the repository is ready to publish under MIT.
