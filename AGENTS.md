# WorkBot

WorkBot is an enterprise workflow platform, built over the 40 days of Plank's
AI FDE Course. It is one Next.js app: App Router, TypeScript, Tailwind CSS and
shadcn/ui, deployed on Vercel.

## Commands

- `pnpm dev`: start the development server
- `pnpm check`: ESLint, Prettier, types and a production build. CI runs the same command.
- `pnpm format`: format every file with Prettier
- `pnpm dlx shadcn@latest add <name>`: add a UI component

## Where files go

- `src/app/`: routes. `page.tsx` is a page, `route.ts` an API endpoint.
- `src/components/`: shared components. `src/components/ui/` holds the ones shadcn generates.
- `src/lib/`: modules without UI.
- Import with the `@/` alias, which points to `src/`.

## Conventions

- Use Server Components by default. Add `"use client"` only for state, effects or browser APIs, on the smallest component that needs it.
- Read `process.env` in one module only, `src/lib/config.ts`. Create it with the first feature that needs configuration.
- Keep Cache Components on. A component that reads request-time or uncached data sits inside `<Suspense>`.
- Compute or fetch a page's data at the top of its component, then return the markup.
- Never commit credentials or confidential data. This repository is public.

## Workflow

- One branch and one pull request per feature, kept small.
- `pnpm check` must pass before you open a pull request.
- Merge with a merge commit, so commits reach `main` as written.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
