import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/education", label: "Education" },
  { href: "/contact", label: "Contact" },
];

const capabilityHighlights = [
  "Design systems & component libraries",
  "Front-of-stack engineering",
  "Brand-led product storytelling",
  "Inclusive, accessible experiences",
];

const socialLinks = [
  {
    href: "https://github.com/cmanfredi",
    label: "GitHub",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden
      >
        <path d="M12 2C6.48 2 2 6.58 2 12.2c0 4.5 2.87 8.32 6.84 9.67.5.1.68-.22.68-.5 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.58 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.37-2.22-.26-4.55-1.14-4.55-5.08 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.32.1-2.76 0 0 .85-.28 2.8 1.05a9.41 9.41 0 0 1 2.55-.35c.87 0 1.75.12 2.55.35 1.95-1.33 2.8-1.05 2.8-1.05.55 1.44.2 2.5.1 2.76.64.72 1.03 1.63 1.03 2.75 0 3.95-2.34 4.81-4.57 5.07.36.32.68.94.68 1.9 0 1.38-.01 2.49-.01 2.83 0 .28.18.6.69.5A10.04 10.04 0 0 0 22 12.2C22 6.58 17.52 2 12 2Z" />
      </svg>
    ),
  },
  {
    href: "https://www.linkedin.com/in/cmanfredi",
    label: "LinkedIn",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden
      >
        <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18.06H6.16V9.75h2.18v8.31ZM7.26 8.76a1.26 1.26 0 1 1 1.26-1.26 1.26 1.26 0 0 1-1.26 1.26Zm11.72 9.3h-2.18v-4.11c0-.98-.02-2.25-1.37-2.25-1.37 0-1.58 1.07-1.58 2.18v4.18h-2.18V9.75h2.09v1.14h.03a2.29 2.29 0 0 1 2.05-1.13c2.19 0 2.6 1.44 2.6 3.31v4.99Z" />
      </svg>
    ),
  },
  {
    href: "mailto:hello@cmanfredi.dev",
    label: "Email",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden
      >
        <path d="M20 4H4a2 2 0 0 0-2 2v.4l10 6.25 10-6.25V6a2 2 0 0 0-2-2Zm2 5-10 6.25L2 9v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9Z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-[var(--color-primary)]/80">
      <div className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="rounded-3xl border border-white/10 bg-[var(--color-primary)]/60 p-8 sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-highlight)]">
                Let&apos;s collaborate
              </p>
              <h2 className="text-2xl font-semibold text-[var(--color-text-primary)] sm:text-3xl">
                Shaping digital products through design, storytelling, and code.
              </h2>
              <p className="max-w-2xl text-sm leading-6 text-[var(--color-text-secondary)]">
                Share your roadmap, pitch, or product idea. I partner with teams
                from discovery through launch to deliver memorable, measurable
                experiences.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:items-end">
              <a
                href="mailto:hello@cmanfredi.dev"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-text-primary)] transition-all duration-300 hover:bg-[var(--color-highlight)] hover:text-[var(--color-primary)]"
              >
                Email Chris
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-highlight)] transition-colors duration-300 hover:text-[var(--color-text-primary)]"
              >
                View collaboration guide
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M4 12L12 4" />
                  <path d="M5.5 4H12V10.5" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center text-xl font-semibold tracking-wide text-[var(--color-highlight)]"
            >
              cmanfredi
            </Link>
            <p className="text-sm leading-6 text-[var(--color-text-secondary)]">
              Design-led developer shaping resilient, future-friendly web
              experiences for growing teams and thoughtful brands.
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-secondary)]">
              Navigate
            </p>
            <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors duration-300 hover:text-[var(--color-highlight)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-secondary)]">
              Expertise
            </p>
            <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
              {capabilityHighlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[var(--color-highlight)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-secondary)]">
              Connect
            </p>
            <div className="flex flex-col gap-3 text-sm text-[var(--color-text-secondary)]">
              <a
                href="mailto:hello@cmanfredi.dev"
                className="transition-colors duration-300 hover:text-[var(--color-highlight)]"
              >
                hello@cmanfredi.dev
              </a>
              <p>Remote-first | Eastern Time (ET)</p>
              <p>Open to fractional, contract, and select full-time roles.</p>
              <div className="flex items-center gap-3 pt-2">
                {socialLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="flex items-center justify-center rounded-full border border-transparent bg-white/5 p-2 text-[var(--color-text-secondary)] transition-all duration-300 hover:border-[var(--color-highlight)] hover:text-[var(--color-highlight)]"
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http")
                        ? "noreferrer noopener"
                        : undefined
                    }
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.22em] text-[var(--color-text-secondary)] sm:flex-row">
          <p>
            Copyright {new Date().getFullYear()} cmanfredi. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span>Crafted with purpose.</span>
            <Link
              href="/contact"
              className="transition-colors duration-300 hover:text-[var(--color-highlight)]"
            >
              Start a project
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
