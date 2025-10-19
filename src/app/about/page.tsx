import { Card } from "@/components/Card";

const skillCategories = [
  {
    title: "Design Strategy",
    caption: "Vision & Direction",
    description:
      "Brand systems, product narrative, workshops, and roadmap collaboration rooted in user outcomes.",
    skills: [
      "Product discovery",
      "Design systems",
      "Facilitation",
      "Narrative",
    ],
  },
  {
    title: "Interface Craft",
    caption: "Visual & Interaction",
    description:
      "Responsive UI, motion studies, rapid prototyping, and layout explorations grounded in accessibility.",
    skills: ["Prototyping", "Accessibility", "Animation", "Design QA"],
  },
  {
    title: "Engineering",
    caption: "Full-Stack Fluency",
    description:
      "Modern TypeScript tooling across Next.js, React, Node, and headless platforms with robust testing.",
    skills: ["Next.js", "TypeScript", "Node", "Testing"],
  },
  {
    title: "Collaboration",
    caption: "Team Enablement",
    description:
      "Documentation, onboarding, and mentoring practices that help teams scale without losing focus.",
    skills: ["Mentorship", "Storytelling", "Documentation", "Workshops"],
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-16 pt-24">
      <section className="flex flex-col items-center gap-10 text-center sm:flex-row sm:items-start sm:text-left">
        <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-full bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-highlight)] text-4xl font-semibold text-[var(--color-primary)] shadow-2xl shadow-black/40 sm:mx-0">
          CM
        </div>
        <div className="max-w-3xl space-y-6">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-text-secondary)]">
              About
            </p>
            <h1 className="text-4xl font-semibold text-[var(--color-text-primary)]">
              Designer turned engineer - shaping end-to-end product journeys.
            </h1>
          </div>
          <p className="text-base leading-8 text-[var(--color-text-secondary)]">
            I&apos;m Chris Manfredi, a design-led front-end engineer who thrives
            at the intersection of user experience and technical execution. I
            build systems that keep teams moving quickly while protecting the
            details that make products feel considered. My collaborators
            describe me as a patient listener, rapid prototyper, and someone who
            sweats the final two percent.
          </p>
          <p className="text-base leading-8 text-[var(--color-text-secondary)]">
            Across agencies, startups, and in-house roles, I&apos;ve launched
            work for fintech, developer tooling, and wellness brands. When
            I&apos;m not iterating on a component API, you&apos;ll find me
            sketching interface ideas, studying typography, or contributing to
            open-source design systems.
          </p>
        </div>
      </section>

      <section className="space-y-8">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-text-secondary)]">
            Core Skills
          </p>
          <h2 className="text-3xl font-semibold text-[var(--color-text-primary)] sm:text-4xl">
            A blend of strategy, craft, and delivery.
          </h2>
          <p className="max-w-3xl text-base leading-7 text-[var(--color-text-secondary)]">
            These are the disciplines I lean on when partnering with founders,
            product teams, and fellow creatives. Every engagement is different,
            so I adapt the toolkit without losing vision.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category) => (
            <Card
              key={category.title}
              title={category.title}
              caption={category.caption}
              description={category.description}
            >
              <div className="mt-4 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-[var(--color-secondary)]/60 px-3 py-1 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-highlight)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid gap-10 rounded-3xl bg-[var(--color-secondary)]/40 p-10 md:grid-cols-[1.2fr_1fr]">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-text-secondary)]">
            Values
          </p>
          <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] sm:text-3xl">
            How I show up to every project.
          </h3>
          <ul className="space-y-4 text-base leading-7 text-[var(--color-text-secondary)]">
            {[
              "Lead with empathy: listen first, design second.",
              "Ship with conviction: prototypes are worth a thousand meetings.",
              "Own the details: quality and velocity are not opposites.",
              "Build partnerships: the best work is co-created with teams.",
            ].map((value) => (
              <li key={value} className="flex gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-[var(--color-highlight)]" />
                <span>{value}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-6 rounded-2xl border border-[var(--color-highlight)]/30 bg-[var(--color-primary)]/60 p-6">
          <h4 className="text-xl font-semibold text-[var(--color-highlight)]">
            Outside the studio
          </h4>
          <p className="text-sm leading-6 text-[var(--color-text-secondary)]">
            I actively mentor emerging designers and engineers, contribute to
            community meetups, and experiment with generative art. Recent
            obsessions include conversational AI tooling, kinetic typography,
            and data-driven storytelling.
          </p>
          <a
            href="/contact"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--color-accent)] px-6 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-accent)] transition-all duration-300 hover:border-[var(--color-highlight)] hover:text-[var(--color-highlight)]"
          >
            Let&apos;s work together
          </a>
        </div>
      </section>
    </div>
  );
}
