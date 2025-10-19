import { HeroCarousel } from "@/components/HeroCarousel";
import { Card } from "@/components/Card";

export default function Home() {
  return (
    <>
      <HeroCarousel />

      <section className="mt-16 grid gap-6 sm:grid-cols-3">
        {[
          {
            label: "Years Crafting Interfaces",
            value: "7+",
            description:
              "Bringing ideas to life with design systems, design tokens, and resilient frontends.",
          },
          {
            label: "Products Launched",
            value: "35",
            description:
              "Partnered with startups and enterprises to ship roadmap-critical experiences.",
          },
          {
            label: "Focus Areas",
            value: "Strategy / UI / Web",
            description:
              "Leading projects from discovery to deploy across design, code, and storytelling.",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-3xl border border-transparent bg-[var(--color-secondary)]/30 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-highlight)] hover:bg-[var(--color-secondary)]/40"
          >
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-text-secondary)]">
              {item.label}
            </p>
            <p className="mt-3 text-3xl font-semibold text-[var(--color-highlight)]">
              {item.value}
            </p>
            <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
              {item.description}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-20 space-y-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold text-[var(--color-text-primary)] sm:text-4xl">
            Building thoughtful experiences across the stack.
          </h2>
          <p className="mt-4 text-base leading-7 text-[var(--color-text-secondary)]">
            From component libraries and visual identities to production-ready
            applications, I help teams move from concepts to measurable impact.
            Collaboration, speed, and craft live at the center of every
            engagement.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card
            title="Product & Experience Design"
            caption="Design Direction"
            description="I partner with founders and stakeholders to define positioning, map user journeys, and translate insights into lovable, testable experiences."
          >
            <ul className="mt-2 space-y-2 text-sm text-[var(--color-text-secondary)]">
              {[
                "UX strategy & discovery workshops",
                "Design systems and visual language",
                "Interactive prototyping & validation",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[var(--color-highlight)]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card
            title="Engineering & Delivery"
            caption="Implementation"
            description="With a React and Next.js foundation, I translate design into robust frontends that ship fast, scale smoothly, and stay maintainable."
          >
            <ul className="mt-2 space-y-2 text-sm text-[var(--color-text-secondary)]">
              {[
                "Component-driven development",
                "Accessibility & performance tuning",
                "Collaboration with product & engineering teams",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[var(--color-highlight)]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      <section className="mt-20 overflow-hidden rounded-3xl bg-[var(--color-secondary)]/40 p-10">
        <div className="space-y-6 text-center sm:text-left">
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-text-secondary)]">
            Let&apos;s build something
          </p>
          <h3 className="text-3xl font-semibold text-[var(--color-text-primary)] sm:text-4xl">
            Ready to elevate your next release?
          </h3>
          <p className="mx-auto max-w-3xl text-base leading-7 text-[var(--color-text-secondary)]">
            I&apos;m currently partnering with teams focused on SaaS products,
            marketing websites, and platform tooling. If you&apos;re looking for
            a design-led engineer who can ship and adapt quickly, let&apos;s
            start a conversation.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-start">
            <a
              href="mailto:hello@cmanfredi.dev"
              className="rounded-full bg-[var(--color-accent)] px-8 py-3 text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-text-primary)] transition-all duration-300 hover:bg-[var(--color-highlight)] hover:text-[var(--color-primary)]"
            >
              Email Me
            </a>
            <a
              href="/contact"
              className="rounded-full border border-[var(--color-highlight)] px-8 py-3 text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-highlight)] transition-all duration-300 hover:bg-[var(--color-highlight)] hover:text-[var(--color-primary)]"
            >
              Share Your Brief
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
