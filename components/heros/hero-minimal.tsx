import Link from "next/link";

export function HeroMinimal() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Nav */}
      <header className="border-b border-border">
        <nav
          className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50 rounded"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
              aria-hidden="true"
              className="text-accent"
            >
              <rect
                x="1"
                y="1"
                width="20"
                height="20"
                rx="4"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M7 11h8M11 7v8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-sm font-semibold tracking-tight">HookHub</span>
          </Link>

          {/* Search */}
          <div className="relative flex items-center">
            <label htmlFor="nav-search" className="sr-only">
              Search hooks
            </label>
            <svg
              width="15"
              height="15"
              viewBox="0 0 15 15"
              fill="none"
              aria-hidden="true"
              className="absolute left-2.5 text-muted pointer-events-none"
            >
              <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.2" />
              <path d="M10 10l3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            <input
              id="nav-search"
              type="search"
              placeholder="Search hooks..."
              aria-label="Search hooks"
              className="pl-8 pr-3 py-1.5 text-sm bg-card border border-border rounded text-foreground placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50 w-36 sm:w-52 transition-all"
            />
          </div>
        </nav>
      </header>

      {/* Hero */}
      <main className="flex-1 flex items-center justify-center">
        <div className="relative max-w-3xl mx-auto px-6 py-24 sm:py-32 flex flex-col items-center text-center overflow-hidden">
          {/* Decorative ghost text */}
          <span
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-[clamp(5rem,20vw,14rem)] font-black tracking-tighter leading-none text-foreground/[0.04] whitespace-nowrap overflow-hidden"
          >
            HOOKS
          </span>

          {/* Thin left-rule accent — rendered as a top border on mobile for centered layout */}
          <div className="w-8 h-px bg-accent mb-8" aria-hidden="true" />

          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 bg-chip text-muted text-xs font-medium px-3 py-1 rounded-full mb-8 tracking-wide uppercase">
            <span
              className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"
              aria-hidden="true"
            />
            Community-Powered Automation
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
            Supercharge Claude Code with{" "}
            <span className="text-accent">powerful hooks</span>
          </h1>

          {/* Supporting copy */}
          <p className="text-muted text-base sm:text-lg leading-relaxed max-w-xl mb-10">
            HookHub is a curated, community-driven registry of Claude Code hooks. Discover
            automations built by developers like you, plug them in with a single copy-paste, and
            share your own to help others move faster.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href="#hooks"
              className="inline-flex items-center gap-1.5 bg-accent text-accent-foreground text-sm font-semibold px-5 py-2.5 rounded hover:opacity-90 active:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50"
            >
              Browse Hooks →
            </a>
            <a
              href="#submit"
              className="inline-flex items-center gap-1.5 border border-border text-foreground text-sm font-semibold px-5 py-2.5 rounded hover:bg-card active:bg-chip transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50"
            >
              + Submit a Hook
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
