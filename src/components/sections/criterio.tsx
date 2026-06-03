"use client";

import { useRef } from "react";
import { m, useScroll, useTransform, useInView } from "motion/react";

interface CriterioSectionProps {
  locale: "es" | "en";
}

const COPY = {
  es: {
    label: "Criterio",
    claim: "Antes de diseñar una landing, reducimos incertidumbre.",
    support:
      "Definimos dirección, revisamos riesgo técnico y bajamos a preview lo que otras agencias dejan en promesa.",
    proof: [
      "preview temprano",
      "auditoría técnica",
      "assets propios",
      "reconstrucción si hace falta",
    ],
  },
  en: {
    label: "Criteria",
    claim: "Before we design a landing page, we reduce uncertainty.",
    support:
      "We define direction, review technical risk, and turn into preview what other agencies leave as a promise.",
    proof: [
      "early preview",
      "technical audit",
      "own assets",
      "rebuild if needed",
    ],
  },
};

export function CriterioSection({ locale }: CriterioSectionProps) {
  const t = COPY[locale];
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.8", "start 0.3"],
  });

  const lineWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={sectionRef}
      data-section="criterio"
      className="relative bg-[var(--secondary)] py-32 md:py-40 overflow-hidden"
    >
      {/* Subtle diagonal lines */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            var(--foreground),
            var(--foreground) 1px,
            transparent 1px,
            transparent 100px
          )`,
        }}
      />

      <div className="relative mx-auto max-w-(--container-max) px-(--container-padding)">
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-10 font-mono text-xs font-black uppercase tracking-[0.3em] text-[var(--accent)]">
            {t.label}
          </p>

          <div className="max-w-4xl">
            {/* Claim */}
            <m.h2
              className="font-heading text-[clamp(1.75rem,4vw,3.5rem)] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--foreground)]"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              {t.claim}
            </m.h2>

            {/* Support */}
            <m.p
              className="mt-6 max-w-2xl text-lg leading-relaxed text-[color-mix(in_oklch,var(--foreground)_55%,transparent)]"
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {t.support}
            </m.p>

            {/* Scroll-driven underline */}
            <div className="mt-6">
              <m.span
                className="inline-block h-1 bg-[var(--accent)]"
                style={{ width: lineWidth }}
              />
            </div>
          </div>

          {/* Proof strip */}
          <m.div
            className="mt-16 flex flex-wrap gap-3 border-t border-[var(--border)] pt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {t.proof.map((tag, i) => (
              <m.span
                key={tag}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{
                  duration: 0.4,
                  delay: 0.65 + i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-flex items-center border border-[var(--border)] bg-[var(--card)] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[color-mix(in_oklch,var(--foreground)_60%,transparent)]"
                style={{ borderRadius: "2px" }}
              >
                {tag}
              </m.span>
            ))}
          </m.div>
        </m.div>
      </div>
    </section>
  );
}
