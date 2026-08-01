# Open PR

Create a pull request from the current branch into `master`, filled in from `.github/PULL_REQUEST_TEMPLATE.md`. Title hint (optional): $arguments

1. Refuse to proceed if the current branch is `master` itself, or if there are uncommitted changes (`git status`) — tell the user to commit or switch branches first instead of working around it.
2. Run `npm run lint` (and `npm run build` if the diff touches `app/`, `components/`, or `globals.css`) so the PR isn't opened on a broken branch. If either fails, stop and report the failure instead of opening the PR anyway.
3. Read `.github/PULL_REQUEST_TEMPLATE.md` and fill in each section from the actual diff against `master` (`git diff master...HEAD`) and the branch's commit log — don't leave placeholder comments in the final body, and don't invent a test plan that wasn't actually run.
4. Push the branch: `git push -u origin HEAD` if it has no upstream yet, otherwise a plain `git push`.
5. Open the PR with `gh pr create --base master --title "<title>" --body "<filled template>"`, using $arguments as the title if given, otherwise a concise title derived from the commits.
6. Report the PR URL that `gh pr create` returns.
