# WorkBot

An enterprise workflow platform, built day by day in Plank's
[AI FDE Course](https://joinplank.com/ai-fde-course).

Built with Next.js, TypeScript, Tailwind CSS and shadcn/ui.

## Getting started

You need Node.js 24 and pnpm.

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
pnpm check
```

This runs ESLint, Prettier, the type checker and a production build. GitHub
Actions runs the same command on every pull request and every push to `main`.

Project conventions are in [AGENTS.md](AGENTS.md).
