# Fix Issue

Pull a GitHub issue and implement a fix for it. Issue number or URL: $arguments

1. Fetch the issue with `gh issue view $arguments` (add `--comments` to pick up clarifying discussion). If `gh` isn't authenticated or the repo has no `origin` remote, stop and tell the user instead of guessing at the issue content.
2. Read the issue description and comments to understand the actual bug/request — don't start coding from the title alone.
3. Locate the relevant code (Explore/Grep as needed) and check CLAUDE.md/AGENTS.md for repo-specific conventions before writing anything, especially the Next.js 16 API differences noted there.
4. Implement the minimal fix that resolves the issue — no unrelated refactors or scope creep.
5. Verify: run `npm run lint`, and for anything touching `app/`, `components/`, or `globals.css`, run `npm run build` then verify interactively with Playwright MCP per CLAUDE.md before calling it done.
6. Summarize what changed and how it addresses the issue. Do not close the issue or push/create a PR unless the user explicitly asks.
