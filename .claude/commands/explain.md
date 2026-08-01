# Explain

Walk through unfamiliar code so the user can build a mental model of it. Target: $arguments (a file, folder, function, or concept — if omitted, ask what to explain rather than guessing).

- Read the actual code before explaining anything — don't rely on naming conventions or assumptions about what a typical implementation looks like.
- Start with the big picture: what this code is responsible for and where it fits in the surrounding architecture, before diving into line-by-line detail.
- Trace real control/data flow (who calls this, what it calls, what state it touches) rather than describing each line in isolation.
- Call out anything non-obvious: hidden invariants, why it's built this way instead of an apparently simpler way, and repo-specific gotchas from CLAUDE.md/AGENTS.md (e.g. the Next.js 16 API differences) that would trip up someone using their general knowledge.
- Use file_path:line references so the user can jump straight to what's being discussed.
- This command is read-only — explain, don't edit.
