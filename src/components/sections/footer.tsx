"use client";

import { useRef } from "react";
import { m, useInView } from "motion/react";
import { MagneticButton } from "../ui/magnetic-button";

interface FooterProps {
  locale: "es" | "en";
}

const COPY = {
  es: {
    statement:
      "AFN diseña y desarrolla experiencias digitales con criterio visual, estructura clara y atención real al detalle.",
    actions: [
      { label: "Reservar llamada", href: "#contact" },
      { label: "Ver cómo trabajamos", href: "#process" },
      { label: "Escribirnos", href: "mailto:hola@afn.studio" },
    ],
    backToTop: "Volver arriba",
    copyright: "AFN Studio · Madrid",
  },
  en: {
    statement:
      "AFN designs and develops digital experiences with visual judgment, clear structure, and real attention to detail.",
    actions: [
      { label: "Book a call", href: "#contact" },
      { label: "See how we work", href: "#process" },
      { label: "Write to us", href: "mailto:hello@afn.studio" },
    ],
    backToTop: "Back to top",
    copyright: "AFN Studio · Madrid",
  },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function Footer({ locale }: FooterProps) {
  const t = COPY[locale];
  const footerRef = useRef<HTMLElement>(null);
  const isInView = useInView(footerRef, { once: true, amount: 0.15 });

  return (
    <footer
      ref={footerRef}
      data-section="footer"
      className="relative bg-black text-white"
    >
      {/* Subtle top border for separation */}
      <div className="absolute top-0 left-0 right-0 h-px bg-white/10" />

      <m.div
        className="mx-auto max-w-(--container-max) px-(--container-padding) py-24 md:py-32 lg:py-40"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        {/* Zone 1 — Statement */}
        <m.div variants={itemVariants} className="mb-20 md:mb-28 lg:mb-36">
          <h2 className="max-w-4xl font-heading text-[clamp(1.75rem,4.5vw,3.5rem)] font-black uppercase leading-[1.05] tracking-[-0.03em] text-white">
            {t.statement}
          </h2>
        </m.div>

        {/* Zone 2 — Action Cluster */}
        <m.div
          variants={itemVariants}
          className="mb-20 md:mb-28 lg:mb-36"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-6">
            {t.actions.map((action) => (
              <MagneticButton
                key={action.label}
                href={action.href}
                strength={0.2}
                className="group"
              >
                <span
                  className="relative inline-flex items-center gap-3 border border-white/20 px-6 py-3 font-mono text-sm font-black uppercase tracking-[0.15em] text-white transition-all duration-180 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  style={{ transitionDuration: "180ms" }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] opacity-60 transition-opacity group-hover:opacity-100" />
                  {action.label}
                  <span className="inline-block transition-transform duration-180 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </MagneticButton>
            ))}
          </div>
        </m.div>

        {/* Zone 3 — Return Control + Copyright */}
        <m.div
          variants={itemVariants}
          className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end"
        >
          {/* Bottom-left: Back to top */}
          <m.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex items-center gap-3 font-mono text-xs font-black uppercase tracking-[0.15em] text-white/40 transition-colors duration-180 hover:text-[var(--accent)]"
            whileHover={{ y: -2 }}
            transition={{ duration: 0.18 }}
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition-all duration-180 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)]/10">
              <span className="inline-block transition-transform duration-180 group-hover:-translate-y-0.5">
                ↑
              </span>
            </span>
            {t.backToTop}
          </m.button>

          {/* Bottom-right: Copyright + Deerflow */}
          <div className="flex flex-col items-start gap-3 md:items-end">
            <p className="font-mono text-xs font-black uppercase tracking-[0.2em] text-white/30">
              {t.copyright}
            </p>
          </div>
        </m.div>
      </m.div>
    </footer>
  );
}
