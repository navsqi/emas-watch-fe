# EmasWatch Frontend

Next.js 16.5 (App Router, React 19) + Tailwind CSS v4. This is an early-stage repo: `src/app/page.tsx` is still the create-next-app starter; the product spec lives in `docs/my-prompt/init-prompt.md`.

## Critical: Next.js 16.5

This version has breaking changes vs. older Next.js knowledge. Before writing Next.js code, read the relevant bundled docs in `node_modules/next/dist/docs/` (and follow deprecation notices). `next dev` / `next build` may also append upgrade reminders; do not blindly discard the generated agent blocks in `AGENTS.md` if they reappear.

`next.config.ts` enables `cacheComponents`, `partialPrefetching`, and `reactCompiler`. New routes/pages must respect Cache Components rules (see the `next-cache-components-adoption` skill if you hit prerender/instant errors).

## Commands (npm; no test suite exists)

- `npm run dev` — dev server (http://localhost:3000)
- `npm run build` — production build (also type-checks)
- `npm run lint` — ESLint (`eslint` CLI, flat config in `eslint.config.mjs`)
- `npx tsc --noEmit` — standalone type-check
- No `test` script, CI workflow, or formatter config exists. Do not assume Vitest/Playwright are available.

## Project Conventions

- Imports use `@/*` → `src/*` (see `tsconfig.json`).
- Tailwind v4 is wired via a custom Turbopack loader (`@tailwindcss/turbopack`) in `next.config.ts`; styles start with `@import "tailwindcss"` in `src/app/globals.css`. There is no `tailwind.config.*`.
- Installed dependencies are only `next`, `react`, `react-dom`, and `@tailwindcss/turbopack`. Do not assume `shadcn/ui`, Radix, `lucide-react`, `zod`, `clsx`, or `tailwind-merge` are installed despite what generic skills suggest; avoid adding deps unless needed.
- Skills live in `.agents/skills/` and are tracked by `skills-lock.json`; do not edit them manually. Relevant ones: `vercel-react-best-practices`, `vercel-composition-patterns`, `shadcn`, `tailwind-design-system`, `ui-ux-pro-max`, and the `next-cache-components-*` skills.
- A repo-local `fe-dev` agent definition exists at `.agents/agents/fe-dev/agent.md`.

## Product / Task Constraints

- `docs/my-prompt/init-prompt.md` is the authoritative feature brief (Indonesian): latest gold prices, provider comparison, historical benchmark, gold calculator.
- Build a **mock API first** matching the contracts in `docs/api/api-spec.md` (endpoints, envelope `{success, meta, data}`, field names/types for `antam`/`galeri24`/`ubs`).
- Do not add features not requested in the brief.
- Note: `/api/v1/prices/benchmark` is only a planned contract in `api-spec.md` (marked not implemented server-side); mock its documented response shape for the frontend.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
