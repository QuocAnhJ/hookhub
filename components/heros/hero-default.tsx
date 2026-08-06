import Link from "next/link";

export function HeroDefault() {
  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      {/* Dot-grid background pattern */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="dot-grid"
            x="0"
            y="0"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="1" fill="currentColor" className="text-foreground/8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dot-grid)" />
      </svg>

      {/* ── Navigation ── */}
      <header className="relative z-20">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50 rounded"
            aria-label="HookHub home"
          >
            {/* Hook / link SVG icon */}
            <svg
              aria-hidden="true"
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0"
            >
              <rect width="32" height="32" rx="8" className="fill-accent" />
              <path
                d="M10 16a6 6 0 0 1 6-6h2a4 4 0 0 1 0 8h-2"
                stroke="white"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M22 16a6 6 0 0 1-6 6h-2a4 4 0 0 1 0-8h2"
                stroke="white"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-xl font-bold tracking-tight text-foreground">
              HookHub
            </span>
          </Link>

          {/* Search affordance */}
          <div className="flex items-center gap-2">
            {/* Full search bar — visible on sm+ */}
            <div className="relative hidden sm:block">
              <label htmlFor="nav-search" className="sr-only">
                Search hooks
              </label>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-3 flex items-center"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-muted"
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
                id="nav-search"
                type="search"
                aria-label="Search hooks"
                placeholder="Search hooks..."
                className="h-9 w-56 rounded-lg border border-border bg-card pl-9 pr-3 text-sm text-foreground placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50"
              />
            </div>

            {/* Icon-only search — visible on mobile only */}
            <div className="relative sm:hidden">
              <label htmlFor="nav-search-mobile" className="sr-only">
                Search hooks
              </label>
              <button
                aria-label="Search hooks"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50"
                type="button"
                aria-haspopup="dialog"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
                  <path
                    d="M10.5 10.5L13.5 13.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
              {/* Hidden mobile search input (focusable, keyboard-operable) */}
              <input
                id="nav-search-mobile"
                type="search"
                aria-label="Search hooks"
                className="sr-only"
                tabIndex={0}
              />
            </div>
          </div>
        </nav>
      </header>

      {/* ── Hero ── */}
      <main>
        <section
          aria-labelledby="hero-headline"
          className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 pb-24 pt-16 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-16 lg:pb-32 lg:pt-24"
        >
          {/* Left column — text */}
          <div className="flex flex-col items-start gap-6">
            {/* Eyebrow badge */}
            <div className="flex items-center gap-2 rounded-full border border-border bg-chip px-4 py-1.5">
              {/* Status dot */}
              <span
                aria-hidden="true"
                className="relative flex h-2 w-2 shrink-0"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="text-xs font-medium tracking-wide text-foreground">
                Community-Powered Automation
              </span>
            </div>

            {/* Headline */}
            <h1
              id="hero-headline"
              className="text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              Supercharge Claude Code with{" "}
              <span className="relative inline-block text-accent">
                powerful hooks
                {/* Decorative underline highlight */}
                <svg
                  aria-hidden="true"
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 260 8"
                  preserveAspectRatio="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2 5.5 Q65 1.5 130 4.5 Q195 7.5 258 3"
                    stroke="currentColor"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                    className="text-accent opacity-60"
                  />
                </svg>
              </span>
            </h1>

            {/* Supporting copy */}
            <p className="max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              HookHub is the open directory of Claude Code hooks — pre-built
              automations that run before and after every Claude action. Browse
              community contributions, plug them into your workflow in seconds,
              and share your own to help fellow developers ship faster.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#hooks"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50"
              >
                Browse Hooks
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#submit"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-transparent px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-chip focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50"
              >
                + Submit a Hook
              </a>
            </div>
          </div>

          {/* Right column — decorative art */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative flex items-center justify-center lg:h-[520px]"
          >
            {/* Gradient blob */}
            <div className="absolute right-0 top-1/2 h-[420px] w-[420px] -translate-y-1/2 translate-x-1/4 rounded-full bg-gradient-to-br from-accent/40 via-accent/20 to-transparent blur-3xl sm:h-[520px] sm:w-[520px]" />

            {/* Concentric rings */}
            <svg
              className="absolute inset-0 m-auto h-full w-full max-w-md opacity-30"
              viewBox="0 0 400 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="200" cy="200" r="80" stroke="currentColor" strokeWidth="1" className="text-accent" />
              <circle cx="200" cy="200" r="130" stroke="currentColor" strokeWidth="1" className="text-accent" />
              <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="1" className="text-accent" />
              <circle cx="200" cy="200" r="195" stroke="currentColor" strokeWidth="0.5" className="text-accent" strokeDasharray="4 6" />
            </svg>

            {/* Central icon mark */}
            <div className="relative z-10 flex h-28 w-28 items-center justify-center rounded-3xl border border-border bg-card shadow-xl sm:h-36 sm:w-36">
              <svg
                width="64"
                height="64"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="sm:scale-125"
              >
                <rect width="32" height="32" rx="8" className="fill-accent" />
                <path
                  d="M10 16a6 6 0 0 1 6-6h2a4 4 0 0 1 0 8h-2"
                  stroke="white"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M22 16a6 6 0 0 1-6 6h-2a4 4 0 0 1 0-8h2"
                  stroke="white"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Floating stat chips */}
            <div className="absolute left-0 top-1/4 -translate-x-4 rounded-xl border border-border bg-card px-4 py-3 shadow-lg sm:-translate-x-8">
              <p className="text-xs text-muted">Total Hooks</p>
              <p className="text-lg font-bold text-foreground">1,200+</p>
            </div>
            <div className="absolute bottom-1/4 right-0 translate-x-4 rounded-xl border border-border bg-card px-4 py-3 shadow-lg sm:translate-x-8">
              <p className="text-xs text-muted">Contributors</p>
              <p className="text-lg font-bold text-foreground">340+</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
