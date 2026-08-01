# Test

Generate and run tests for the files changed on this branch (or the files/paths given in $arguments).

1. Check whether a test runner is already configured (test script in `package.json`, existing `*.test.*`/`*.spec.*` files, or a Vitest/Jest/Playwright config). This repo has none as of the current CLAUDE.md — verify that's still true before assuming.
2. If no runner exists, bootstrap one before writing tests:
   - Prefer Vitest with React Testing Library for component/unit tests, since it's the lightest fit for a Next.js + TypeScript + Tailwind app with no existing test infra.
   - Wire up a `test` script in `package.json` and the minimal config needed (`vitest.config.ts`, jsdom environment, etc).
   - Note the addition of test infra in the eventual commit — this is a real dependency/config change, not incidental.
3. Identify changed files via `git diff --name-only` against the base branch (or the paths in $arguments), and write focused tests covering the actual logic/behavior changed — not incidental coverage of untouched code.
4. Run the test suite and fix any failures in the new tests (not by weakening assertions to force a pass).
5. Report a short summary: what was tested, pass/fail counts, and anything left uncovered and why.
