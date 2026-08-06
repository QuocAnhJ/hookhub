# Hero Section — Spec

Reference: attached screenshot of the HookHub landing hero (nav bar + hero content + decorative art).

This spec describes intent, not implementation. It exists so multiple visual variations of the same component can be built against a shared definition of "done." A variation is free to change layout, styling, and decorative treatment as long as it satisfies the goals and guidelines below.

## What it is

The first thing a visitor sees on `/`. It combines a top nav bar and a hero content block, and has two jobs: communicate what HookHub is in under 3 seconds, and route the visitor toward one of two actions — browse hooks, or submit one.

Currently `app/page.tsx` renders a plain `<h1>HookHub</h1>` + tagline + `HookGrid`. This component replaces/precedes that with a real marketing hero. It is **not** the hook browsing UI (`HookGrid`, `HookCard`, `CategoryFilter` are out of scope here).

## Goals

1. **Identity** — establish the HookHub brand: logo mark + wordmark, consistent with the orange accent used elsewhere in the product.
2. **Value prop** — a headline + supporting copy that explain, in plain language, that HookHub is a community marketplace for Claude Code hooks.
3. **Primary action: browse** — get visitors into the hook catalog (`HookGrid`) with one click.
4. **Secondary action: contribute** — give hook authors an obvious path to submit their own hook.
5. **Search entry point** — signal that hooks are searchable from the very top of the page, even before scrolling to the catalog.
6. **Set the visual tone** — the decorative elements (grid backdrop, gradient blob, badge) establish a polished, "this is a real product" feel for the rest of the site.

## Required content / structure

Treat these as content slots. Copy can be tweaked per variation, but every slot below must be present and recognizable:

- **Nav bar**
  - Logo mark (icon) + "HookHub" wordmark, top-left.
  - Search affordance, top-right (visually a search input/button with a search icon and placeholder text like "Search hooks...").
- **Eyebrow badge** — small pill above the headline, e.g. "Community-Powered Automation", with a status-dot accent. Signals category/positioning before the visitor reads the headline.
- **Headline** — two-part statement: a neutral lead-in ("Supercharge Claude Code with") and an accent-colored payoff phrase ("powerful hooks"). The payoff phrase should be visually distinct (color and/or underline/highlight treatment), since it's the term visitors should remember.
- **Supporting paragraph** — 2–3 sentences of muted body text expanding on the headline (what you can do: discover, share, install community-driven hooks; example use cases like automated testing, notifications).
- **Primary CTA** — solid/filled button, "Browse Hooks", with a directional (→) affordance. Links to the hook catalog section/route.
- **Secondary CTA** — outlined/ghost button, "Submit a Hook", with an add (+) affordance. Links to a submission flow (can be a stub route/anchor for now if that flow doesn't exist yet).
- **Decorative visual** — non-essential art filling the hero's negative space (e.g. dot-grid backdrop, gradient blob, concentric rings, floating accent shapes). Purely aesthetic — must be marked `aria-hidden` / excluded from the accessibility tree, and must not push interactive content off-screen on small viewports.

## Guidelines

- **Design tokens only.** Use the CSS variables already defined in [globals.css](../app/globals.css) (`--background`, `--foreground`, `--card`, `--border`, `--muted`, `--chip`) and Tailwind's generated `bg-background`, `text-foreground`, etc. If a variation needs a new accent color (e.g. the orange), add it as a new token in `:root` / the dark-mode block / `@theme inline`, not as a hardcoded hex in a component. Every new token needs a dark-mode counterpart.
- **Fonts stay as-is.** Use the existing Geist Sans/Mono variables (`font-sans` / `font-mono`); don't import additional font families.
- **No new dependencies** for icons, gradients, or animation unless a variation specifically calls for it — prefer inline SVG or CSS for the decorative elements to keep the bundle lean.
- **Dark mode is mandatory.** The rest of the app supports `prefers-color-scheme: dark` (see globals.css); the hero must look intentional in both modes, including the decorative art and any gradient/blob treatment.
- **Responsive.** Nav bar and hero content must reflow sensibly down to mobile widths (~375px): CTAs stack or wrap, decorative visual shrinks/hides rather than overlapping text, search control collapses to at least an icon-only affordance.
- **Accessibility**
  - Nav is a `<nav>`/`<header>` landmark; hero headline is a single `<h1>` for the page.
  - CTAs are real links/buttons (`<a>`/`<button>`) with visible focus states, matching the `focus-visible:ring-*` pattern already used in [hook-card.tsx](../components/hook-card.tsx).
  - Decorative SVG/graphics are `aria-hidden="true"`; the search control has an accessible label even if it's icon-only on mobile.
  - Text over any gradient/decorative background must maintain readable contrast in both themes.
- **Search is UI-only for now** unless a variation wires it to real filtering — it should look and behave like an input/button (focusable, keyboard-operable) but doesn't need to hit `HookGrid`'s filtering logic yet. Don't fake functionality with a disabled-looking control.
- **Component boundaries** — build this as its own component (e.g. `components/hero.tsx` or `components/hero/<variant-name>.tsx`), not inlined into `app/page.tsx`. `app/page.tsx` should just import and render it above `HookGrid`. If you're building several variations side by side, namespace them clearly (e.g. `components/hero/hero-default.tsx`, `components/hero/hero-minimal.tsx`) rather than branching on a prop inside one file.

## Non-goals

- Real search/filter logic, auth, or a submission form — this spec covers the hero's presentation and entry points only.
- Pixel-matching the reference screenshot exactly. It's a reference for tone, content, and layout intent, not a Figma spec to clone.
- Animation/motion design — acceptable to add (e.g. subtle entrance transitions) but not required.

## Acceptance / how to verify

Per [CLAUDE.md](../CLAUDE.md): `npm run build` and `npm run lint` must pass, then run `npm run dev` and check the hero in a browser via Playwright MCP — verify layout at desktop and mobile widths, both CTAs navigate somewhere sensible, focus states are visible via keyboard tab order, and `browser_console_messages` is clean. Stop the dev server afterward.
