"use client";

import React from "react";
import Link from "next/link";

export function HeroNeon() {
  return (
    <>
      <style>{`
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.95); opacity: 0.6; }
          70% { transform: scale(1.05); opacity: 0; }
          100% { transform: scale(0.95); opacity: 0; }
        }
        @keyframes node-glow {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
        .status-dot {
          animation: pulse-dot 2s ease-in-out infinite;
        }
        .glow-node {
          animation: node-glow 3s ease-in-out infinite;
        }
        .glow-node:nth-child(2n) {
          animation-delay: 0.5s;
        }
        .glow-node:nth-child(3n) {
          animation-delay: 1s;
        }
        .glow-node:nth-child(5n) {
          animation-delay: 1.5s;
        }
        .glow-node:nth-child(7n) {
          animation-delay: 2s;
        }
        .accent-line {
          animation: pulse-dot 4s ease-in-out infinite;
        }
        .ring-pulse {
          animation: pulse-ring 3s ease-out infinite;
        }
        .ring-pulse-delay {
          animation: pulse-ring 3s ease-out infinite;
          animation-delay: 1s;
        }
      `}</style>

      {/* Nav */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/70 backdrop-blur-md">
        <nav
          className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50 rounded"
            aria-label="HookHub home"
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              style={{ filter: "drop-shadow(0 0 6px var(--accent))" }}
            >
              <rect width="32" height="32" rx="6" fill="var(--accent)" />
              <path
                d="M8 10 L8 22 M8 16 L16 16 M16 10 L16 22"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="22" cy="10" r="2.5" stroke="white" strokeWidth="2" fill="none" />
              <path
                d="M22 12.5 C22 15 20 16 20 18 C20 20 22 21.5 22 21.5"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <span
              className="text-lg font-bold tracking-tight text-[var(--foreground)]"
            >
              HookHub
            </span>
          </Link>

          {/* Search */}
          <div className="relative flex items-center">
            <span
              className="pointer-events-none absolute left-3 text-[var(--muted)]"
              aria-hidden="true"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="7"
                  cy="7"
                  r="5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M11 11L14 14"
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
              className="h-9 w-48 rounded-md border border-[var(--border)] bg-[var(--chip)] pl-9 pr-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-all sm:w-64"
            />
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section
        className="relative min-h-screen overflow-hidden bg-[var(--background)] pt-16"
        aria-labelledby="hero-headline"
      >
        {/* Decorative: SVG grid with glowing nodes + concentric rings */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="ring-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Grid lines — horizontal */}
          {Array.from({ length: 14 }).map((_, i) => (
            <line
              key={`h-${i}`}
              x1="0"
              y1={`${(i / 13) * 100}%`}
              x2="100%"
              y2={`${(i / 13) * 100}%`}
              stroke="var(--border)"
              strokeWidth="0.5"
              strokeOpacity="0.5"
            />
          ))}
          {/* Grid lines — vertical */}
          {Array.from({ length: 18 }).map((_, i) => (
            <line
              key={`v-${i}`}
              x1={`${(i / 17) * 100}%`}
              y1="0"
              x2={`${(i / 17) * 100}%`}
              y2="100%"
              stroke="var(--border)"
              strokeWidth="0.5"
              strokeOpacity="0.5"
            />
          ))}

          {/* Glowing intersection nodes */}
          {[
            [15, 20], [30, 45], [45, 15], [60, 65], [75, 30],
            [20, 70], [50, 50], [80, 55], [35, 80], [65, 10],
            [10, 40], [85, 20], [25, 55], [70, 75], [55, 35],
          ].map(([cx, cy], i) => (
            <circle
              key={`node-${i}`}
              cx={`${cx}%`}
              cy={`${cy}%`}
              r="3"
              fill="var(--accent)"
              filter="url(#neon-glow)"
              className="glow-node"
            />
          ))}

          {/* Concentric glowing rings centered in hero */}
          {[80, 140, 200, 260, 320].map((r, i) => (
            <circle
              key={`ring-${i}`}
              cx="50%"
              cy="55%"
              r={r}
              fill="none"
              stroke="var(--accent)"
              strokeWidth={i === 0 ? 1.5 : 0.75}
              strokeOpacity={0.12 - i * 0.015}
              filter="url(#ring-glow)"
            />
          ))}

          {/* Accent horizontal lines */}
          <line
            x1="0"
            y1="38%"
            x2="100%"
            y2="38%"
            stroke="var(--accent)"
            strokeWidth="1"
            strokeOpacity="0.18"
            className="accent-line"
          />
          <line
            x1="0"
            y1="72%"
            x2="100%"
            y2="72%"
            stroke="var(--accent)"
            strokeWidth="1"
            strokeOpacity="0.12"
          />
        </svg>

        {/* Dark card overlay behind content */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 45%, var(--card) 0%, transparent 100%)",
            opacity: 0.85,
          }}
        />

        {/* Content */}
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 pb-24 pt-24 text-center">
          {/* Eyebrow badge */}
          <div
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--chip)] px-4 py-1.5 text-sm font-medium text-[var(--foreground)]"
            role="status"
            aria-label="Platform status: Live"
          >
            <span
              className="status-dot inline-block h-2 w-2 rounded-full bg-[var(--accent)]"
              aria-hidden="true"
              style={{ boxShadow: "0 0 6px var(--accent)" }}
            />
            Now in public beta — hooks for every workflow
          </div>

          {/* Headline */}
          <h1
            id="hero-headline"
            className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl"
          >
            Supercharge Claude Code with{" "}
            <span
              className="text-[var(--accent)]"
              style={{
                textShadow:
                  "0 0 12px var(--accent), 0 0 30px color-mix(in srgb, var(--accent) 40%, transparent)",
              }}
            >
              powerful hooks
            </span>
          </h1>

          {/* Supporting paragraph */}
          <p className="mb-10 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            HookHub is the definitive registry for Claude Code hooks — modular scripts that
            intercept, extend, and automate your AI coding workflow. Browse community-built hooks,
            publish your own, and wire them into your project in seconds.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#hooks"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-foreground)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 hover:brightness-110"
              style={{
                boxShadow: "0 0 0 transparent",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                  "0 0 20px var(--accent), 0 0 40px color-mix(in srgb, var(--accent) 30%, transparent)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 0 0 transparent";
              }}
            >
              Browse Hooks →
            </a>
            <a
              href="#submit"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--accent)] bg-transparent px-6 py-3 text-sm font-semibold text-[var(--accent)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]"
              style={{
                boxShadow: "0 0 0 transparent",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                  "0 0 12px color-mix(in srgb, var(--accent) 40%, transparent)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 0 0 transparent";
              }}
            >
              + Submit a Hook
            </a>
          </div>

          {/* Subtle bottom accent line / pulse rings beneath the CTA block */}
          <div
            aria-hidden="true"
            className="relative mt-16 flex items-center justify-center"
          >
            <span
              className="ring-pulse absolute inline-block h-20 w-20 rounded-full border border-[var(--accent)]"
              style={{ opacity: 0.4 }}
            />
            <span
              className="ring-pulse-delay absolute inline-block h-20 w-20 rounded-full border border-[var(--accent)]"
              style={{ opacity: 0.25 }}
            />
            <div
              className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--chip)]"
              style={{ boxShadow: "0 0 10px var(--accent)" }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M9 3.75 L9 14.25 M4.5 9.75 L9 14.25 L13.5 9.75"
                  stroke="var(--accent)"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
