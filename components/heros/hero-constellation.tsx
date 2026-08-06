import Link from "next/link";

export function HeroConstellation() {
  return (
    <div className="relative min-h-screen bg-[var(--background)] text-[var(--foreground)] overflow-hidden">
      {/* Nav */}
      <header>
        <nav
          className="relative z-20 flex items-center justify-between px-6 py-4 border-b border-[var(--border)]"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foreground)]/50 rounded"
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle cx="16" cy="16" r="14" fill="var(--accent)" opacity="0.15" />
              <circle cx="16" cy="16" r="5" fill="var(--accent)" />
              <circle cx="7" cy="10" r="2.5" fill="var(--accent)" opacity="0.7" />
              <circle cx="25" cy="10" r="2.5" fill="var(--accent)" opacity="0.7" />
              <circle cx="7" cy="22" r="2.5" fill="var(--accent)" opacity="0.7" />
              <circle cx="25" cy="22" r="2.5" fill="var(--accent)" opacity="0.7" />
              <line x1="11" y1="16" x2="7" y2="10" stroke="var(--accent)" strokeWidth="1.2" opacity="0.6" />
              <line x1="21" y1="16" x2="25" y2="10" stroke="var(--accent)" strokeWidth="1.2" opacity="0.6" />
              <line x1="11" y1="16" x2="7" y2="22" stroke="var(--accent)" strokeWidth="1.2" opacity="0.6" />
              <line x1="21" y1="16" x2="25" y2="22" stroke="var(--accent)" strokeWidth="1.2" opacity="0.6" />
            </svg>
            <span className="text-xl font-semibold tracking-tight">HookHub</span>
          </Link>

          {/* Search */}
          <div className="relative flex items-center">
            <svg
              className="absolute left-3 w-4 h-4 text-[var(--muted)] pointer-events-none"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="9" r="6" />
              <path d="M15 15l3 3" />
            </svg>
            <input
              type="search"
              placeholder="Search hooks..."
              aria-label="Search hooks"
              className="pl-9 pr-4 py-2 text-sm bg-[var(--card)] border border-[var(--border)] rounded-lg text-[var(--foreground)] placeholder:text-[var(--muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foreground)]/50 w-48 md:w-64 transition-all"
            />
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative z-10 flex items-center min-h-[calc(100vh-73px)]">
        {/* Constellation — desktop only, right side */}
        <div
          className="hidden md:block absolute inset-y-0 right-0 w-1/2 pointer-events-none"
          aria-hidden="true"
        >
          {/* Gradient mask: fade left edge to transparent */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, var(--background) 0%, transparent 30%)",
              zIndex: 1,
            }}
          />
          <svg
            viewBox="0 0 600 700"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            aria-hidden="true"
          >
            {/* Edges */}
            <g stroke="var(--border)" strokeWidth="1" opacity="0.8">
              {/* Cluster A */}
              <line x1="120" y1="80" x2="220" y2="140" />
              <line x1="220" y1="140" x2="300" y2="90" />
              <line x1="300" y1="90" x2="390" y2="150" />
              <line x1="220" y1="140" x2="180" y2="230" />
              <line x1="300" y1="90" x2="350" y2="200" />
              <line x1="390" y1="150" x2="350" y2="200" />
              {/* Cluster B */}
              <line x1="180" y1="230" x2="270" y2="300" />
              <line x1="350" y1="200" x2="270" y2="300" />
              <line x1="270" y1="300" x2="430" y2="310" />
              <line x1="270" y1="300" x2="200" y2="390" />
              <line x1="430" y1="310" x2="480" y2="240" />
              <line x1="480" y1="240" x2="540" y2="300" />
              <line x1="430" y1="310" x2="520" y2="380" />
              {/* Cluster C */}
              <line x1="200" y1="390" x2="310" y2="450" />
              <line x1="310" y1="450" x2="420" y2="420" />
              <line x1="420" y1="420" x2="520" y2="380" />
              <line x1="310" y1="450" x2="260" y2="540" />
              <line x1="420" y1="420" x2="460" y2="530" />
              <line x1="260" y1="540" x2="360" y2="600" />
              <line x1="460" y1="530" x2="360" y2="600" />
              <line x1="360" y1="600" x2="500" y2="620" />
              {/* Cross-cluster */}
              <line x1="390" y1="150" x2="480" y2="240" />
              <line x1="540" y1="300" x2="520" y2="380" />
            </g>

            {/* Small muted nodes */}
            <g fill="var(--muted)" opacity="0.45">
              <circle cx="120" cy="80" r="3.5" />
              <circle cx="300" cy="90" r="3.5" />
              <circle cx="180" cy="230" r="3.5" />
              <circle cx="480" cy="240" r="3.5" />
              <circle cx="540" cy="300" r="3.5" />
              <circle cx="200" cy="390" r="3.5" />
              <circle cx="260" cy="540" r="3.5" />
              <circle cx="500" cy="620" r="3.5" />
            </g>

            {/* Medium neutral nodes */}
            <g fill="var(--border)" stroke="var(--muted)" strokeWidth="1" opacity="0.9">
              <circle cx="220" cy="140" r="5" />
              <circle cx="350" cy="200" r="5" />
              <circle cx="420" cy="420" r="5" />
              <circle cx="460" cy="530" r="5" />
            </g>

            {/* Featured accent nodes (orange) */}
            <g fill="var(--accent)">
              <circle cx="390" cy="150" r="8" opacity="0.9" />
              <circle cx="270" cy="300" r="10" opacity="0.95" />
              <circle cx="430" cy="310" r="7" opacity="0.85" />
              <circle cx="310" cy="450" r="9" opacity="0.9" />
              <circle cx="520" cy="380" r="7" opacity="0.8" />
              <circle cx="360" cy="600" r="8" opacity="0.85" />
            </g>

            {/* Accent node halos (subtle glow effect) */}
            <g fill="var(--accent)" opacity="0.15">
              <circle cx="270" cy="300" r="22" />
              <circle cx="310" cy="450" r="20" />
              <circle cx="390" cy="150" r="18" />
            </g>
          </svg>
        </div>

        {/* Text content — left side */}
        <div className="relative z-10 px-6 md:px-16 lg:px-24 py-20 w-full md:w-1/2">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--chip)] border border-[var(--border)] text-sm text-[var(--muted)] mb-6">
            <span
              className="w-2 h-2 rounded-full bg-[var(--accent)]"
              aria-hidden="true"
            />
            Community-Powered Automation
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-6">
            Supercharge Claude Code with{" "}
            <span style={{ color: "var(--accent)" }}>powerful hooks</span>
          </h1>

          {/* Supporting paragraph */}
          <p className="text-base md:text-lg text-[var(--muted)] leading-relaxed mb-10 max-w-lg">
            HookHub is the community marketplace for Claude Code hooks — automations
            that extend, customize, and supercharge your AI development workflow.
            Discover hooks built by developers like you, or share your own to help
            others work smarter. Every hook is one click away from transforming your
            setup.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#hooks"
              className="inline-flex items-center px-6 py-3 rounded-lg text-sm font-semibold text-[var(--accent-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foreground)]/50 rounded"
              style={{ backgroundColor: "var(--accent)" }}
            >
              Browse Hooks →
            </a>
            <a
              href="#submit"
              className="inline-flex items-center px-6 py-3 rounded-lg text-sm font-semibold border border-[var(--border)] text-[var(--foreground)] bg-transparent transition-colors hover:bg-[var(--chip)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foreground)]/50 rounded"
            >
              + Submit a Hook
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
