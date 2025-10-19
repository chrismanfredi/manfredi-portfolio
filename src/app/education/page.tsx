import { Card } from "@/components/Card";

const educationItems = [
  {
    title: "Savannah College of Art & Design",
    caption: "Education",
    subtitle: "B.F.A. Interactive Design & Game Development",
    description:
      "Focused on human-centered design, UI/UX, and visual storytelling with a minor in Motion Media.",
    period: "2011 - 2015",
  },
  {
    title: "Coursera & Frontend Masters",
    caption: "Continued Learning",
    subtitle: "Advanced React, Next.js, and systems thinking",
    description:
      "Ongoing coursework covering design tokens, accessibility, and performance-first engineering strategies.",
    period: "2018 - Present",
  },
];

const experienceItems = [
  {
    title: "Lead Product Designer & Engineer",
    caption: "Experience",
    subtitle: "Arcwave",
    description:
      "Guided product discovery, established the design system, and built front-of-site marketing experiences that increased qualified leads by 34%.",
    period: "2022 - Present",
  },
  {
    title: "Senior Front-End Engineer",
    caption: "Experience",
    subtitle: "Northbound",
    description:
      "Delivered headless commerce storefronts, orchestrated component libraries, and upskilled multidisciplinary teams in modern TypeScript workflows.",
    period: "2019 - 2022",
  },
  {
    title: "Product Designer",
    caption: "Experience",
    subtitle: "Studio Alloy",
    description:
      "Partnered with clients in fintech, hospitality, and wellness to reimagine digital platforms with measurable KPI improvements.",
    period: "2016 - 2019",
  },
];

const projectItems = [
  {
    title: "Waypoint Analytics",
    caption: "Projects",
    subtitle: "Data visualization platform for SaaS NRR tracking",
    description:
      "Architected and built a modular dashboard experience leveraging Next.js and D3. Introduced narrative-driven reporting that helped teams act on revenue insights faster.",
    href: "https://waypoint-analytics.example.com",
  },
  {
    title: "Brightside Wellness",
    caption: "Projects",
    subtitle: "Brand rejuvenation and responsive marketing site",
    description:
      "Defined look-and-feel, produced reusable marketing components, and delivered a CMS-powered site that boosted trial signups by 42%.",
    href: "https://brightsidewellness.example.com",
  },
  {
    title: "Command Palette UI Kit",
    caption: "Projects",
    subtitle: "Open-source toolkit for command palette experiences",
    description:
      "Created an accessible command menu built with Radix and motion primitives. Adopted by 1K+ teams and featured in developer tooling roundups.",
    href: "https://github.com/cmanfredi/command-palette-kit",
  },
];

export default function EducationPage() {
  return (
    <div className="space-y-16 pt-24">
      <section className="space-y-6 text-center sm:text-left">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-text-secondary)]">
          Education / Experience / Projects
        </p>
        <h1 className="text-4xl font-semibold text-[var(--color-text-primary)] sm:text-5xl">
          The path so far.
        </h1>
        <p className="mx-auto max-w-3xl text-base leading-7 text-[var(--color-text-secondary)]">
          A decade spent designing and engineering human-centered products,
          collaborating with multidisciplinary teams, and delivering measurable
          outcomes across growth-stage companies.
        </p>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-text-secondary)]">
              Education
            </p>
            <h2 className="text-3xl font-semibold text-[var(--color-text-primary)]">
              Formal foundations & lifelong learning.
            </h2>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {educationItems.map((item) => (
            <Card
              key={item.title}
              title={item.title}
              caption={item.caption}
              subtitle={`${item.subtitle} - ${item.period}`}
              description={item.description}
            />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-text-secondary)]">
              Experience
            </p>
            <h2 className="text-3xl font-semibold text-[var(--color-text-primary)]">
              Leading work across disciplines.
            </h2>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {experienceItems.map((item) => (
            <Card
              key={item.title}
              title={item.title}
              caption={item.caption}
              subtitle={`${item.subtitle} - ${item.period}`}
              description={item.description}
            />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-text-secondary)]">
              Projects
            </p>
            <h2 className="text-3xl font-semibold text-[var(--color-text-primary)]">
              Selected highlights.
            </h2>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {projectItems.map((item) => (
            <Card
              key={item.title}
              title={item.title}
              caption={item.caption}
              subtitle={item.subtitle}
              description={item.description}
              href={item.href}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
