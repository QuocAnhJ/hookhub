# HookHub — MVP Specification

**Status:** Draft · **Scope:** MVP · **Stack:** Next.js 16.2.12 (App Router), React 19.2.4, TypeScript (strict), Tailwind CSS v4

---

## 1. Overview

HookHub is a browsable directory of open-source **Claude Code hooks**.

A Claude Code hook is a user-defined script that runs automatically at a specific point in Claude Code's lifecycle — before a tool runs, after a file is written, when a session starts, when Claude finishes responding. Hooks give deterministic control over an otherwise probabilistic agent: formatting always runs, dangerous commands are always blocked, notifications always fire.

### The problem

Hooks are unusually shareable. A hook is typically one small script plus a snippet of `settings.json` — no packaging, no publishing step, no registry. And yet **there is no central catalog of them.** The aggregation points that exist today are:

- `anthropics/claude-code/examples/hooks` — a handful of official reference implementations
- Individual GitHub repos and gists, discoverable only by word of mouth

There is no "awesome-claude-hooks" list, no npm-equivalent, no search. Someone who wants a hook that blocks `rm -rf` has to already know it exists.

HookHub fills that gap: a curated, browsable grid of hooks with a link straight to the source repo.

### Audience

| Who | What they want |
|---|---|
| Claude Code users | Discover hooks worth installing, sorted by what the hook *does for them* |
| Hook authors | A place their hook is findable from |

### Design principle

**Discovery, not distribution.** HookHub does not host code, install anything, or execute anything. Every entry ends at a link to a GitHub repo the user evaluates themselves. This keeps the MVP static, safe, and cheap.

---

## 2. Scope

### In scope

A single page that renders every hook in a responsive card grid, filterable by category.

That's it. One route, one data file, four components.

### Explicitly out of scope

Named here so they don't creep in:

- Hook submission flow, accounts, or authentication
- Per-hook detail pages
- GitHub API enrichment (star counts, last-commit dates, avatars)
- Text search
- Sorting or pagination
- Ratings, comments, or install counts
- Copy-to-clipboard install snippets
- A manual dark-mode toggle (the OS preference is respected — see §5)

Deferred items are recorded in §8 rather than discarded.

---

## 3. Data model

### Source of truth

A single typed seed file at `data/hooks.ts` exporting `export const hooks: Hook[]`.

**TypeScript, not JSON** — deliberately. A `.ts` file means every entry is validated at build time: a typo in a category name or a missing `repoUrl` fails `npm run build` rather than rendering a broken card. Contributions arrive as pull requests against this file.

### Types

```ts
// data/hooks.ts

/**
 * What the hook does for you. This is the primary browsing axis.
 * Seven curated buckets — deliberately coarse, so the filter row stays scannable.
 */
export type HookCategory =
  | "formatting"     // prettier / eslint / gofmt on write
  | "security"       // block rm -rf, protect .env, secret scanning
  | "notifications"  // desktop alerts, TTS, Slack pings
  | "observability"  // logging, audit trails, usage metrics
  | "testing"        // run tests before Stop, verify builds
  | "context"        // inject project state on SessionStart / after compact
  | "workflow";      // git automation, branch guards, task tracking

/**
 * Claude Code lifecycle events. ~28 exist in total; these are the ones
 * community hooks actually use. Extend as needed — this is display
 * metadata, not the browsing axis (see note below).
 */
export type HookEvent =
  | "PreToolUse"
  | "PostToolUse"
  | "UserPromptSubmit"
  | "SessionStart"
  | "SessionEnd"
  | "Stop"
  | "SubagentStop"
  | "Notification"
  | "PreCompact"
  | "PostCompact"
  | "FileChanged"
  | "PermissionRequest";

export type Hook = {
  /** Stable identifier. Used as the React key and as a future URL segment. */
  slug: string;
  name: string;
  /** One or two sentences. What it does and when it fires. */
  description: string;
  category: HookCategory;
  /** Link to the GitHub repo (or a permalink to the file within one). */
  repoUrl: string;

  // ---- optional metadata; rendered only when present ----
  /** Which lifecycle event(s) the hook binds to. */
  events?: HookEvent[];
  language?: "bash" | "python" | "node" | "other";
  author?: string;
};
```

### Why `category` is a use case, not an event

The obvious move is to make the Claude Code event (`PreToolUse`, `PostToolUse`, …) the category. Rejected, for two reasons:

1. **There are ~28 events.** A filter row with 28 pills is not a filter row.
2. **It's the wrong mental model for the visitor.** Someone arriving at HookHub is thinking *"I want my code auto-formatted"*, not *"I want something bound to PostToolUse with an `Edit|Write` matcher."* The event is an implementation detail they'll learn from the repo.

So: **category = use case** (7 values, drives the filter). **Events = optional metadata** shown as small chips on the card, and a candidate second filter axis post-MVP.

### Seed content

Ship with **8–12 entries** so the grid looks populated and the responsive breakpoints are actually exercised. Draw from documented real-world hook patterns:

| slug | category | events | gist |
|---|---|---|---|
| `block-destructive-bash` | security | `PreToolUse` | Rejects `rm -rf`, `DROP TABLE`, and friends before they run |
| `env-file-guard` | security | `PreToolUse` | Blocks reads and writes to `.env` and credential files |
| `prettier-on-write` | formatting | `PostToolUse` | Runs Prettier on every file Claude edits |
| `ruff-format-python` | formatting | `PostToolUse` | Formats and lints Python files after each write |
| `desktop-notify` | notifications | `Notification` | Native desktop alert when Claude needs input |
| `tts-announce` | notifications | `Stop`, `Notification` | Speaks a summary aloud when the turn ends |
| `bash-command-audit-log` | observability | `PreToolUse` | Appends every shell command to a JSONL audit log |
| `session-metrics` | observability | `SessionEnd` | Records duration, tool counts, and token usage |
| `test-before-stop` | testing | `Stop` | Blocks the turn from ending while the test suite is red |
| `session-context-injector` | context | `SessionStart` | Injects branch, recent commits, and open tasks into context |
| `restore-after-compact` | context | `PreCompact`, `PostCompact` | Re-injects critical project state after compaction |
| `branch-guard` | workflow | `PreToolUse` | Refuses commits made directly to `main` |

> **Author note:** use real repo URLs where a real implementation exists (the official examples live under `anthropics/claude-code/examples/hooks`). Where one doesn't, use a clearly-fake placeholder like `https://github.com/example/PLACEHOLDER` — never a plausible-looking URL to a repo that doesn't exist. A directory that links to nothing is worse than a shorter directory.

---

## 4. Pages and components

Everything is a Server Component except **one** client island.

```
app/page.tsx                    Server Component — page shell + data import
components/hook-grid.tsx        "use client" — the only client component
components/category-filter.tsx  presentational — filter pills
components/hook-card.tsx        presentational — a single card
lib/categories.ts               category display metadata
data/hooks.ts                   the seed data
```

### `app/page.tsx` — Server Component

Imports `hooks` from `data/hooks.ts`, renders the page header (title, one-line tagline) and passes the array to `<HookGrid hooks={hooks} />`. No `"use client"`, no data fetching, no async. Statically rendered at build time.

Also update `app/layout.tsx` metadata, which is still the `create-next-app` placeholder:

```ts
export const metadata: Metadata = {
  title: "HookHub — Open-source Claude Code hooks",
  description: "Browse and discover open-source hooks for Claude Code.",
};
```

### `components/hook-grid.tsx` — the client island

The **only** file with `"use client"`. Owns a single piece of state:

```ts
const [active, setActive] = useState<HookCategory | "all">("all");
```

Renders `<CategoryFilter />` above the grid, and the filtered cards inside it. Filtering is a plain `.filter()` — no memoization needed at this data volume.

```tsx
<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
  {visible.map((hook) => <HookCard key={hook.slug} hook={hook} />)}
</div>
```

Keeping state here rather than in `page.tsx` is what lets everything else stay on the server.

### `components/category-filter.tsx`

A row of pill buttons: `All`, then one per category. Fully controlled — takes `active` and `onChange` as props, holds no state of its own.

Requirements:
- Real `<button>` elements (keyboard accessible for free)
- `aria-pressed={category === active}` on each
- Wrap in `flex flex-wrap gap-2` so it degrades gracefully on narrow screens
- Visible `focus-visible` ring

### `components/hook-card.tsx`

Presentational. Given one `Hook`, renders:

- **Name** — heading
- **Category badge** — label and colours pulled from `lib/categories.ts`
- **Description**
- **Event / language chips** — only when the optional fields are present
- **"View on GitHub" link** — `target="_blank" rel="noopener noreferrer"`

Equal-height cards: `flex flex-col h-full` on the card, `mt-auto` on the link footer, so cards in a row line up regardless of description length.

### `lib/categories.ts`

One exported record mapping each `HookCategory` to its display label and badge classes:

```ts
export const CATEGORY_META: Record<HookCategory, { label: string; badge: string }> = {
  formatting: { label: "Formatting", badge: "bg-blue-500/10 text-blue-600 dark:text-blue-400" },
  // ...
};
```

Single source of truth. Because `Record<HookCategory, …>` is exhaustive, adding a category to the union without adding its metadata is a **type error**, not a silently unstyled badge. The filter row iterates `Object.keys(CATEGORY_META)` so it can never drift from the cards.

---

## 5. Styling constraints

These are specific to how this repo is currently set up. Verify against the files before assuming defaults.

### Tailwind v4 is CSS-first — there is no config file

There is no `tailwind.config.*` and there should not be one. Every design token lives in the `@theme inline` block in `app/globals.css`, which currently defines exactly four:

```css
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}
```

HookHub needs a few more semantic tokens — card surface, border, muted text. **Add them to this block**, paired with light/dark values in the `:root` and `prefers-color-scheme` rules below it. Don't hardcode hex values in components.

### Dark mode is media-query driven

`app/globals.css` switches theme via `@media (prefers-color-scheme: dark)`, which matches Tailwind v4's default `dark:` variant strategy. So `dark:` utilities work correctly today, following the OS setting.

A **manual** toggle would require restructuring to a class strategy (`@custom-variant dark (&:where(.dark, .dark *));` plus a theme provider). Out of scope for the MVP — respect the OS preference and move on.

### The Geist font is currently overridden — fix it

`app/layout.tsx` correctly loads Geist Sans and Geist Mono into `--font-geist-sans` / `--font-geist-mono`. But `app/globals.css` ends with:

```css
body {
  font-family: Arial, Helvetica, sans-serif;  /* ← overrides Geist */
}
```

The stock `app/page.tsx` works around this by applying `font-sans` on a wrapper. **Fix it at the source instead** — change the `body` rule to use `var(--font-geist-sans)` — rather than propagating the workaround into every new component.

### No UI library

Nothing is installed beyond `next`, `react`, `react-dom`, and Tailwind. The MVP adds nothing: four components of hand-written Tailwind is less work than adopting a design system.

⚠️ If shadcn/ui is ever adopted, note that `npx shadcn init` **rewrites `app/globals.css`** with its own much larger oklch-based token set, clobbering the block described above. That's a deliberate decision to make later, with the current tokens migrated by hand — not a casual MVP step.

---

## 6. Next.js 16 constraints

This repo pins **Next.js 16.2.12**, which is newer than most model training data and has real breaking changes versus 14/15. `CLAUDE.md` documents the full list; these are the ones this MVP can actually trip over.

- **The page is fully static.** No `params`, no `searchParams`, no `cookies()`. The "async request APIs" breaking change doesn't bite here. It *will* matter if per-hook detail pages get added later — `params` is a `Promise` and must be awaited:
  ```ts
  export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
  }
  ```
- **Turbopack is the default** for both `next dev` and `next build`. No `--turbopack` flag needed (and the scripts correctly omit it). Do not add a custom webpack config — it fails the build unless `--webpack` is passed.
- **`next lint` has been removed.** `npm run lint` is already the bare `eslint` CLI against the flat config in `eslint.config.mjs`. Correct as-is.
- **No `next.config.ts` changes are needed.** It's currently empty and should stay that way. (`images.remotePatterns` would only become relevant if remote GitHub avatars are added — see §8.)

Before writing App Router code, consult the bundled docs at `node_modules/next/dist/docs/01-app/`.

---

## 7. Acceptance criteria

- [ ] The grid renders every entry in `data/hooks.ts`
- [ ] Clicking a category pill narrows the grid to that category; `All` restores the full set
- [ ] The active pill is visually distinct and carries `aria-pressed="true"`
- [ ] Layout reflows 1 → 2 → 3 columns across the `sm` and `lg` breakpoints
- [ ] Cards in the same row are equal height regardless of description length
- [ ] Every card links to its `repoUrl`, opening in a new tab with `rel="noopener noreferrer"`
- [ ] Optional chips (events, language) appear only for entries that define them
- [ ] Readable in both light and dark mode, following the OS setting
- [ ] Filter pills are reachable and operable by keyboard, with a visible focus ring
- [ ] Page title and description are HookHub's, not `create-next-app`'s
- [ ] Text renders in Geist, not Arial
- [ ] `npm run build` succeeds with no errors or warnings
- [ ] `npm run lint` is clean
- [ ] `hook-grid.tsx` is the only file containing `"use client"`

---

## 8. Post-MVP backlog

Recorded so they aren't lost, deferred so the MVP ships:

- **Hook detail pages** — `app/hooks/[slug]/page.tsx` with the full description, a `settings.json` snippet, and install instructions
- **GitHub enrichment** — build-time fetch for stars, last-commit date, and license; needs a token and a revalidation strategy (note: `revalidateTag` now requires a cacheLife argument, e.g. `revalidateTag('hooks', 'max')`)
- **Text search** — client-side filter over name and description
- **Filter by event** — the second axis the `events` field already anticipates
- **Submission flow** — issue-form template first (zero infrastructure), a real form later
- **Copy-paste install snippet** — the `settings.json` block, one click
- **Sorting** — by stars or recency, once GitHub enrichment lands
- **`opengraph-image`** — a generated social card for link previews
