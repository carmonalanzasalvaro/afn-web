"use client";

import { m } from "motion/react";

interface FooterProps {
  locale: "es" | "en";
}

const COPY = {
  es: {
    copyright: "AFN Studio. Madrid, operando internacionalmente.",
    backToTop: "Volver arriba",
  },
  en: {
    copyright: "AFN Studio. Madrid, operating internationally.",
    backToTop: "Back to top",
  },
};

export function Footer({ locale }: FooterProps) {
  const t = COPY[locale];

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)] py-8">
      <div className="mx-auto flex max-w-(--container-max) items-center justify-between px-(--container-padding)">
        <p className="font-mono text-xs font-black uppercase tracking-[0.2em] text-[color-mix(in_oklch,var(--foreground)_40%,transparent)]">
          {t.copyright}
        </p>
        <m.button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group inline-flex items-center gap-2 font-mono text-xs font-black uppercase tracking-[0.15em] text-[color-mix(in_oklch,var(--foreground)_40%,transparent)] transition-colors hover:text-[var(--accent)]"
          whileHover={{ y: -2 }}
        >
          {t.backToTop}
          <span className="inline-block transition-transform group-hover:-translate-y-1">↑</span>
        </m.button>
      </div>
    </footer>
  );
}
