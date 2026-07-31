# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project overview

A minimal `create-next-app` scaffold — Next.js 16.2.12, React 19.2.4, TypeScript, Tailwind CSS v4. No custom routes, components, or tests have been added beyond the default template (`app/layout.tsx`, `app/page.tsx`).

## Critical: Next.js version drift

This repo pins Next.js 16.2.12, newer than most training data, with real breaking changes vs Next.js 14/15. Before writing App Router code, consult the bundled docs at `node_modules/next/dist/docs/01-app/` — especially `02-guides/upgrading/version-16.md` — for changes including:

- `params`, `searchParams`, `cookies()`, `headers()`, and `draftMode()` are fully async now — no sync fallback remains.
- `middleware.ts` is deprecated in favor of `proxy.ts` (export `proxy` instead of `middleware`; no `edge` runtime support in `proxy`).
- `revalidateTag(tag)` now requires a second `cacheLife` profile argument, e.g. `revalidateTag('posts', 'max')`.
- Turbopack is the default bundler for both `next dev` and `next build` (no `--turbopack` flag needed); a custom Webpack config will fail the build unless you pass `--webpack`.
- `next lint` has been removed — lint via the ESLint CLI directly (already wired up, see Commands).
- Parallel route slots (`@slot`) require an explicit `default.js`, or the build fails.
- `experimental.dynamicIO`/`experimental.useCache` are gone — use the top-level `cacheComponents` config option instead.

## Commands

- `npm run dev` — start the dev server (Turbopack) on :3000
- `npm run build` — production build (Turbopack)
- `npm run start` — run the production build
- `npm run lint` — ESLint via flat config (`eslint.config.mjs`)

No test runner is configured in this repo yet.

## Verifying UI changes

Playwright MCP is configured for this project (`.mcp.json`). For any change touching `app/`, `components/`, or `globals.css`: after `npm run build`/`npm run lint` pass, start `npm run dev` and use Playwright MCP to interactively verify the change in the browser (navigate, exercise the actual interaction, check `browser_console_messages` for runtime errors) before reporting the task complete. Passing build/lint only proves the code compiles — it does not prove the feature works. Stop the dev server afterward so it doesn't hold a lock on `.next/` for the next build.

## Architecture

- App Router only, everything lives under `app/`. Currently just the root layout (Geist Sans/Mono fonts via `next/font/google`, global CSS) and the default template home page.
- Tailwind CSS v4 is configured entirely inside `app/globals.css` via `@import "tailwindcss"` and `@theme inline` — there is no `tailwind.config.*` file.
- Path alias `@/*` resolves to the repo root (`tsconfig.json`).
- TypeScript `strict` mode is enabled.
