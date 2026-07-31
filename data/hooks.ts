/**
 * What the hook does for you. This is the primary browsing axis.
 * Seven curated buckets — deliberately coarse, so the filter row stays scannable.
 */
export type HookCategory =
  | "formatting" // prettier / eslint / gofmt on write
  | "security" // block rm -rf, protect .env, secret scanning
  | "notifications" // desktop alerts, TTS, Slack pings
  | "observability" // logging, audit trails, usage metrics
  | "testing" // run tests before Stop, verify builds
  | "context" // inject project state on SessionStart / after compact
  | "workflow"; // git automation, branch guards, task tracking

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

export const hooks: Hook[] = [
  {
    slug: "block-destructive-bash",
    name: "Block Destructive Bash",
    description:
      "Rejects rm -rf, DROP TABLE, and other destructive commands before they run.",
    category: "security",
    repoUrl:
      "https://github.com/anthropics/claude-code/tree/main/examples/hooks",
    events: ["PreToolUse"],
    language: "python",
  },
  {
    slug: "env-file-guard",
    name: "Env File Guard",
    description:
      "Blocks reads and writes to .env and other credential files so secrets never end up in context.",
    category: "security",
    repoUrl: "https://github.com/example/PLACEHOLDER",
    events: ["PreToolUse"],
    language: "bash",
  },
  {
    slug: "prettier-on-write",
    name: "Prettier on Write",
    description:
      "Runs Prettier on every file Claude edits, so formatting is never left to chance.",
    category: "formatting",
    repoUrl: "https://github.com/example/PLACEHOLDER",
    events: ["PostToolUse"],
    language: "node",
  },
  {
    slug: "ruff-format-python",
    name: "Ruff Format Python",
    description: "Formats and lints Python files after each write with Ruff.",
    category: "formatting",
    repoUrl: "https://github.com/example/PLACEHOLDER",
    events: ["PostToolUse"],
    language: "python",
  },
  {
    slug: "desktop-notify",
    name: "Desktop Notify",
    description:
      "Fires a native desktop alert whenever Claude needs your input.",
    category: "notifications",
    repoUrl:
      "https://github.com/anthropics/claude-code/tree/main/examples/hooks",
    events: ["Notification"],
    language: "bash",
  },
  {
    slug: "tts-announce",
    name: "TTS Announce",
    description: "Speaks a short summary aloud when the turn ends.",
    category: "notifications",
    repoUrl: "https://github.com/example/PLACEHOLDER",
    events: ["Stop", "Notification"],
    language: "python",
  },
  {
    slug: "bash-command-audit-log",
    name: "Bash Command Audit Log",
    description:
      "Appends every shell command Claude runs to a JSONL audit log for later review.",
    category: "observability",
    repoUrl: "https://github.com/example/PLACEHOLDER",
    events: ["PreToolUse"],
    language: "bash",
  },
  {
    slug: "session-metrics",
    name: "Session Metrics",
    description:
      "Records session duration, tool call counts, and token usage on exit.",
    category: "observability",
    repoUrl: "https://github.com/example/PLACEHOLDER",
    events: ["SessionEnd"],
    language: "node",
  },
  {
    slug: "test-before-stop",
    name: "Test Before Stop",
    description:
      "Blocks the turn from ending while the test suite is red, forcing a fix first.",
    category: "testing",
    repoUrl:
      "https://github.com/anthropics/claude-code/tree/main/examples/hooks",
    events: ["Stop"],
    language: "bash",
  },
  {
    slug: "session-context-injector",
    name: "Session Context Injector",
    description:
      "Injects the current branch, recent commits, and open tasks into context at session start.",
    category: "context",
    repoUrl: "https://github.com/example/PLACEHOLDER",
    events: ["SessionStart"],
    language: "python",
  },
  {
    slug: "restore-after-compact",
    name: "Restore After Compact",
    description:
      "Re-injects critical project state immediately after a context compaction.",
    category: "context",
    repoUrl: "https://github.com/example/PLACEHOLDER",
    events: ["PreCompact", "PostCompact"],
    language: "node",
  },
  {
    slug: "branch-guard",
    name: "Branch Guard",
    description: "Refuses commits made directly to main, protecting the default branch.",
    category: "workflow",
    repoUrl: "https://github.com/example/PLACEHOLDER",
    events: ["PreToolUse"],
    language: "bash",
  },
];
