import Link from "next/link";

export function HeroTerminal() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="border-b border-border">
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50 rounded"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="28" height="28" rx="6" fill="var(--accent)" />
              <path
                d="M7 10h4l2 4 2-6 2 8 2-6h2"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-mono text-lg font-bold tracking-tight text-foreground">
              HookHub
            </span>
          </Link>

          {/* Search */}
          <div className="relative flex items-center">
            <span className="pointer-events-none absolute left-3 text-muted" aria-hidden="true">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
                <path
                  d="M10.5 10.5L13.5 13.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <input
              type="search"
              placeholder="Search hooks..."
              aria-label="Search hooks"
              className="w-56 rounded-md border border-border bg-card py-1.5 pl-9 pr-3 text-sm text-foreground placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50"
            />
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        {/* Left: marketing copy */}
        <div className="flex flex-col gap-6">
          {/* Eyebrow badge */}
          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-chip px-3 py-1">
            <span
              className="h-2 w-2 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span className="font-mono text-xs font-medium text-muted">
              Community-Powered Automation
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Supercharge Claude Code with{" "}
            <span className="text-accent">powerful hooks</span>
          </h1>

          {/* Supporting copy */}
          <p className="max-w-md text-base leading-relaxed text-muted">
            HookHub is the community registry for Claude Code hook configurations.
            Discover, share, and install hooks that automate your workflow — from
            desktop notifications to custom guards and transformers. One config
            snippet away from a smarter AI-assisted dev environment.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3">
            <a
              href="#hooks"
              className="inline-flex items-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50"
            >
              Browse Hooks →
            </a>
            <a
              href="#submit"
              className="inline-flex items-center rounded-md border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50"
            >
              + Submit a Hook
            </a>
          </div>
        </div>

        {/* Right: terminal window — decorative, hidden on mobile */}
        <div
          aria-hidden="true"
          className="hidden md:block"
        >
          <div className="overflow-hidden rounded-xl border border-[#27272a] bg-[#0d0d0f] shadow-2xl shadow-black/40">
            {/* Title bar */}
            <div className="flex items-center gap-2 border-b border-[#27272a] bg-[#141416] px-4 py-3">
              {/* Traffic-light dots */}
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-4 font-mono text-xs text-[#52525b]">
                ~/.claude/settings.json
              </span>
            </div>

            {/* Code body */}
            <pre className="overflow-x-auto p-6 text-sm leading-relaxed">
              <code className="font-mono">
                <span className="text-[#52525b]">{"{"}</span>
                {"\n"}
                <span className="text-[#a1a1aa]">{"  "}</span>
                <span className="text-[#f97316]">&quot;hooks&quot;</span>
                <span className="text-[#52525b]">: </span>
                <span className="text-[#52525b]">{"{"}</span>
                {"\n"}
                <span className="text-[#a1a1aa]">{"    "}</span>
                <span className="text-[#f97316]">&quot;PreToolUse&quot;</span>
                <span className="text-[#52525b]">: [</span>
                <span className="text-[#52525b]">{"{"}</span>
                {"\n"}
                <span className="text-[#a1a1aa]">{"      "}</span>
                <span className="text-[#ededed]">&quot;matcher&quot;</span>
                <span className="text-[#52525b]">: </span>
                <span className="text-[#a8cc8c]">&quot;Bash&quot;</span>
                <span className="text-[#52525b]">,</span>
                {"\n"}
                <span className="text-[#a1a1aa]">{"      "}</span>
                <span className="text-[#ededed]">&quot;hooks&quot;</span>
                <span className="text-[#52525b]">: [</span>
                <span className="text-[#52525b]">{"{"}</span>
                {"\n"}
                <span className="text-[#a1a1aa]">{"        "}</span>
                <span className="text-[#ededed]">&quot;type&quot;</span>
                <span className="text-[#52525b]">: </span>
                <span className="text-[#a8cc8c]">&quot;command&quot;</span>
                <span className="text-[#52525b]">,</span>
                {"\n"}
                <span className="text-[#a1a1aa]">{"        "}</span>
                <span className="text-[#ededed]">&quot;command&quot;</span>
                <span className="text-[#52525b]">: </span>
                {"\n"}
                <span className="text-[#a1a1aa]">{"          "}</span>
                <span className="text-[#a8cc8c]">
                  &quot;notify-send <span className="text-[#f97316]">&apos;</span>
                  Claude is running
                  <span className="text-[#f97316]">&apos;</span>&quot;
                </span>
                {"\n"}
                <span className="text-[#a1a1aa]">{"      "}</span>
                <span className="text-[#52525b]">{"}"}</span>
                <span className="text-[#52525b]">]</span>
                {"\n"}
                <span className="text-[#a1a1aa]">{"    "}</span>
                <span className="text-[#52525b]">{"}"}</span>
                <span className="text-[#52525b]">]</span>
                {"\n"}
                <span className="text-[#a1a1aa]">{"  "}</span>
                <span className="text-[#52525b]">{"}"}</span>
                {"\n"}
                <span className="text-[#52525b]">{"}"}</span>
              </code>
            </pre>

            {/* Status bar */}
            <div className="flex items-center justify-between border-t border-[#27272a] bg-[#141416] px-4 py-2">
              <span className="font-mono text-xs text-[#52525b]">JSON</span>
              <span className="flex items-center gap-1.5 font-mono text-xs text-[#28c840]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
                hook active
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
