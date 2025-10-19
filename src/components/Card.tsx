import type { ReactNode } from "react";

type CardProps = {
  title: string;
  subtitle?: string;
  caption?: string;
  description?: string;
  href?: string;
  children?: ReactNode;
};

export function Card({
  title,
  subtitle,
  caption,
  description,
  href,
  children,
}: CardProps) {
  const content = (
    <article className="flex h-full flex-col gap-3 rounded-2xl border border-transparent bg-[var(--color-secondary)]/40 p-6 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-highlight)] hover:shadow-black/30">
      <header className="space-y-1">
        {caption ? (
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-secondary)]">
            {caption}
          </p>
        ) : null}
        <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
          {title}
        </h3>
        {subtitle ? (
          <p className="text-sm text-[var(--color-text-secondary)]">
            {subtitle}
          </p>
        ) : null}
      </header>
      {description ? (
        <p className="text-sm leading-6 text-[var(--color-text-secondary)]">
          {description}
        </p>
      ) : null}
      {children}
    </article>
  );

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
        className="block h-full"
      >
        {content}
      </a>
    );
  }

  return content;
}
