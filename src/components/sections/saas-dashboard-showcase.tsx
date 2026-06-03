"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { SaasDashboardShell } from "@/components/ui/saas-dashboard-shell";

interface SaasDashboardShowcaseProps {
  locale: "es" | "en";
}

const COPY = {
  es: {
    label: "Producto",
    title: "También construimos SaaS",
    subtitle:
      "Dashboards, paneles de control y herramientas internas pensadas como producto. Diseño de interfaz, arquitectura de datos y despliegue en una sola operación.",
    cta: "Ver capacidades técnicas →",
  },
  en: {
    label: "Product",
    title: "We also build SaaS",
    subtitle:
      "Dashboards, control panels, and internal tools designed as product. Interface design, data architecture, and deployment in a single operation.",
    cta: "See technical capabilities →",
  },
};

export function SaasDashboardShowcase({ locale }: SaasDashboardShowcaseProps) {
  const t = COPY[locale];
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section
      ref={sectionRef}
      data-section="saas-showcase"
      className="relative isolate overflow-hidden bg-[var(--background)] py-24 md:py-32"
    >
      {/* Subtle dot-grid texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, color-mix(in oklch, var(--accent) 40%, transparent) 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative mx-auto max-w-(--container-max) px-(--container-padding)">
        {/* Text block */}
        <motion.div
          className="mb-10 max-w-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="mb-4 inline-block font-mono text-xs font-black uppercase tracking-[0.3em] text-[var(--accent)]">
            {t.label}
          </span>
          <h2 className="font-heading text-[clamp(2rem,5vw,4rem)] font-black uppercase leading-[0.9] tracking-[-0.03em] text-[var(--foreground)]">
            {t.title}
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[color-mix(in_oklch,var(--foreground)_60%,transparent)]">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Tablet showcase */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <ContainerScroll className="h-[600px] md:h-[700px]">
            <SaasDashboardShell />
          </ContainerScroll>
        </motion.div>
      </div>
    </section>
  );
}
