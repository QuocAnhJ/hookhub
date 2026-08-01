# PR Review

Review the diff on the current branch before it gets merged, as a thorough senior reviewer would.

- Diff against the main branch (`git diff master...HEAD`, or the base branch given in $arguments) plus any uncommitted changes.
- Check for correctness bugs, edge cases, security issues (OWASP top 10), and regressions — not style nits a linter would already catch.
- Verify the change matches this repo's conventions (see CLAUDE.md / AGENTS.md), especially the Next.js 16 API differences called out there.
- Flag missing test coverage for new logic, and anything that contradicts existing behavior elsewhere in the codebase.
- Report findings ranked by severity: file, line, what's wrong, and a concrete failure scenario. If nothing survives scrutiny, say so plainly instead of inventing nits.

Do not fix anything automatically — this command only reports findings for the user to act on.
