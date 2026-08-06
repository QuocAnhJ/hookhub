import Link from "next/link";

export function HeroEditorial() {
  return (
    <div className="min-h-screen bg-[--background] text-[--foreground] overflow-hidden">
      {/* Nav — accent color band */}
      <header className="bg-[--accent] text-[--accent-foreground]">
        <nav
          className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--accent-foreground]/50 rounded"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="28" height="28" rx="6" fill="white" fillOpacity="0.2" />
              <text
                x="14"
                y="20"
                textAnchor="middle"
                fontSize="16"
                fontWeight="700"
                fill="white"
                fontFamily="monospace"
              >
                {"{"}
              </text>
              <rect x="2" y="2" width="24" height="24" rx="4" stroke="white" strokeWidth="1.5" strokeOpacity="0.4" fill="none" />
            </svg>
            <span className="text-xl font-black tracking-tight text-white">
              HookHub
            </span>
          </Link>

          {/* Search */}
          <div className="relative flex items-center">
            <svg
              className="absolute left-3 w-4 h-4 text-white/70 pointer-events-none"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="search"
              placeholder="Search hooks..."
              aria-label="Search hooks"
              className="pl-9 pr-4 py-2 bg-white/20 border border-white/30 text-white placeholder:text-white/60 rounded text-sm w-48 sm:w-64 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            />
          </div>
        </nav>
      </header>

      {/* Hero */}
      <main className="relative max-w-7xl mx-auto px-6 pt-16 pb-24 sm:pt-20 sm:pb-32">
        {/* Decorative oversized symbol — partially cropped, bottom-right */}
        <span
          aria-hidden="true"
          className="absolute -bottom-8 -right-6 sm:-right-4 select-none pointer-events-none text-[18rem] sm:text-[26rem] font-black leading-none text-[--foreground]/[0.04] dark:text-[--foreground]/[0.06]"
          style={{ fontFamily: "monospace", letterSpacing: "-0.05em" }}
        >
          {"{}"}
        </span>

        {/* Secondary decorative "#" — top corner accent outline */}
        <span
          aria-hidden="true"
          className="absolute -top-12 -left-10 select-none pointer-events-none text-[12rem] sm:text-[18rem] font-black leading-none text-[--accent]/10"
          style={{ fontFamily: "monospace" }}
        >
          #
        </span>

        {/* Asymmetric layout: content skewed left */}
        <div className="relative z-10 max-w-2xl xl:max-w-3xl">
          {/* Accent color band strip above eyebrow */}
          <div className="w-10 h-1.5 bg-[--accent] mb-6" />

          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 bg-[--chip] border border-[--border] text-[--foreground] text-xs font-semibold px-3 py-1.5 rounded-full mb-8 uppercase tracking-widest">
            <span
              className="w-2 h-2 rounded-full bg-[--accent] animate-pulse"
              aria-hidden="true"
            />
            Community-Powered Automation
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black leading-[0.95] tracking-tight mb-8">
            Supercharge
            <br />
            <span className="text-[--muted] font-light italic">Claude Code</span>
            <br />
            with{" "}
            <span className="text-[--accent]">
              powerful
              <br className="hidden sm:block" /> hooks
            </span>
          </h1>

          {/* Divider line — editorial touch */}
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px flex-1 bg-[--border]" />
            <span className="text-[--muted] text-xs font-mono uppercase tracking-widest">
              Vol. 1 — 2026
            </span>
          </div>

          {/* Supporting copy */}
          <p className="text-base sm:text-lg text-[--muted] leading-relaxed max-w-xl mb-10">
            HookHub is the definitive registry for Claude Code hooks — battle-tested
            automations that extend your AI coding workflow. Browse community
            contributions, submit your own, and ship faster with hooks that just work.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#hooks"
              className="inline-flex items-center gap-2 bg-[--accent] text-[--accent-foreground] font-bold px-6 py-3 rounded text-sm hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--foreground]/50"
            >
              Browse Hooks →
            </a>
            <a
              href="#submit"
              className="inline-flex items-center gap-2 border-2 border-[--foreground] text-[--foreground] font-bold px-6 py-3 rounded text-sm hover:bg-[--foreground] hover:text-[--background] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--foreground]/50"
            >
              + Submit a Hook
            </a>
          </div>

          {/* Bottom stat strip — editorial magazine feel */}
          <div className="flex flex-wrap gap-8 mt-14 pt-8 border-t border-[--border]">
            {[
              { label: "Hooks Published", value: "248" },
              { label: "Contributors", value: "1.2K" },
              { label: "Weekly Downloads", value: "18K" },
            ].map(({ label, value }) => (
              <div key={label} className="flex flex-col gap-0.5">
                <span className="text-2xl sm:text-3xl font-black text-[--foreground]">
                  {value}
                </span>
                <span className="text-xs text-[--muted] font-medium uppercase tracking-wider">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
