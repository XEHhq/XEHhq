import type { ReactNode } from "react";

/**
 * Shared shell for the legal pages: terms of use, privacy, security.
 * Each page owns its metadata and body sections; this owns the frame.
 */
export function LegalDoc({
  eyebrow,
  title,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <main className="pt-20">
      <div className="container-site pb-24 pt-16">
        <div className="max-w-3xl">
          <p className="font-primary text-[0.65rem] uppercase tracking-[0.3em] text-faint">
            {eyebrow}
          </p>
          <h1 className="display-2 font-primary mt-3 text-ink">{title}</h1>
          <p className="mt-2 text-xs text-faint">Last updated {updated}</p>
          <div className="mt-10 space-y-8">{children}</div>
        </div>
      </div>
    </main>
  );
}

/** One numbered section of a legal document. */
export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="font-primary text-sm uppercase tracking-[0.15em] text-ink">
        {title}
      </h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted">
        {children}
      </div>
    </section>
  );
}