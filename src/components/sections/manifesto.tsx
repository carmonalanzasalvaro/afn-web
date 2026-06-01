"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "motion/react";

interface ManifestoSectionProps {
  locale: "es" | "en";
}

const COPY = {
  es: {
    label: "Manifiesto",
    text: "Te prestamos un equipo de seis personas que trabaja para ti. Arquitectos, forjadores y una red que conecta tu negocio con la tecnología que necesita. Proyectos diseñados desde cero, con procesos claros y todas las revisiones que hagan falta.",
    highlight: "Tu proyecto, nuestro equipo.",
  },
  en: {
    label: "Manifesto",
    text: "We lend you a team of six people working for you. Architects, forgers and a network that connects your business with the technology it needs. Projects designed from scratch, with clear processes and all the revisions you need.",
    highlight: "Your project, our team.",
  },
};

export function ManifestoSection({ locale }: ManifestoSectionProps) {
  const t = COPY[locale];
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.8", "start 0.3"],
  });

  const lineWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={sectionRef} className="relative bg-[var(--background)] py-32 md:py-40">
      <div className="mx-auto max-w-(--container-max) px-(--container-padding)">
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-10 font-mono text-xs font-black uppercase tracking-[0.3em] text-[var(--accent)]">
            {t.label}
          </p>

          <p className="max-w-4xl font-heading text-[clamp(1.75rem,4vw,3.5rem)] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--foreground)]">
            {t.text}{" "}
            <span className="relative inline-block font-black">
              {t.highlight}
              <m.span
                className="absolute -bottom-2 left-0 h-1 bg-[var(--accent)]"
                style={{ width: lineWidth }}
              />
            </span>
          </p>
        </m.div>
      </div>
    </section>
  );
}
