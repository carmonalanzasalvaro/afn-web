"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { m, useInView, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

interface CapabilitiesSectionProps {
  locale: "es" | "en";
}

const EASE = [0.22, 1, 0.36, 1] as const;

const COPY = {
  es: {
    label: "Mesa de producción",
    thesis:
      "No contratamos disciplinas sueltas. Montamos un sistema de trabajo que une desarrollo, dirección visual, fotografía y revisión técnica.",
    disciplines: ["Desarrollo", "Diseño", "Foto", "Seguridad"],
    panels: [
      {
        title: "Auditoría",
        desc: "Vemos estructura, riesgo y puntos débiles antes de prometer nada.",
      },
      {
        title: "Preview",
        desc: "Bajamos el criterio a una dirección visible pronto, no al final.",
      },
      {
        title: "Iteración",
        desc: "Corregimos con material real y decisiones claras, no con capas de ruido.",
      },
      {
        title: "Reconstrucción si hace falta",
        desc: "Si la primera dirección no sostiene marca ni negocio, rehacemos.",
      },
    ],
  },
  en: {
    label: "Production board",
    thesis:
      "We do not sell isolated disciplines. We build a working system that joins development, visual direction, photography, and technical review.",
    disciplines: ["Development", "Design", "Photo", "Security"],
    panels: [
      {
        title: "Audit",
        desc: "We inspect structure, risk, and weak points before promising anything.",
      },
      {
        title: "Preview",
        desc: "We turn direction into something visible early, not at the end.",
      },
      {
        title: "Iteration",
        desc: "We refine with real material and clear decisions, not decorative noise.",
      },
      {
        title: "Rebuild if needed",
        desc: "If the first direction does not hold the brand or the business, we rebuild.",
      },
    ],
  },
};

function PanelImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="mt-6 overflow-hidden border border-[var(--border)] bg-[var(--secondary)]"
      style={{ borderRadius: "2px" }}
    >
      <div className="relative aspect-[16/9] w-full">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 600px"
        />
      </div>
    </div>
  );
}

const PANEL_IMAGES = [
  { src: "/generated/landing-assets/afn-capabilities-audit-v1.webp", alt: "Auditoría técnica" },
  { src: "/generated/landing-assets/afn-capabilities-preview-v1.webp", alt: "Preview y dirección" },
  { src: "/generated/landing-assets/afn-services-asset-review-v2.webp", alt: "Revisión de assets" },
  { src: "/generated/landing-assets/afn-capabilities-rebuild-v1.webp", alt: "Reconstrucción" },
];

function ProductionPanel({
  panel,
  index,
  isActive,
  onActivate,
  locale,
}: {
  panel: (typeof COPY)["es"]["panels"][0];
  index: number;
  isActive: boolean;
  onActivate: () => void;
  locale: "es" | "en";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [isHovered, setIsHovered] = useState(false);
  const reducedMotion = useReducedMotion() ?? false;

  const panelImage = PANEL_IMAGES[index];

  return (
    <m.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: EASE }}
      className="group relative"
      onMouseEnter={() => {
        setIsHovered(true);
        onActivate();
      }}
      onMouseLeave={() => setIsHovered(false)}
    >
      <m.div
        className="relative overflow-hidden border border-[var(--border)] bg-[var(--card)] p-6 transition-colors duration-300 md:p-10"
        style={{ borderRadius: "4px" }}
        animate={{
          borderColor: isHovered || isActive ? "var(--accent)" : "var(--border)",
        }}
        whileHover={reducedMotion ? undefined : { y: -6 }}
        transition={{ duration: 0.3, ease: EASE }}
      >
        {/* Accent corner on hover/active */}
        <div
          className={`absolute right-0 top-0 transition-opacity duration-300 ${
            isHovered || isActive ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute right-[6px] top-0 h-5 w-px bg-[var(--accent)]" />
          <div className="absolute right-0 top-[6px] h-px w-5 bg-[var(--accent)]" />
        </div>

        {/* Panel number */}
        <span className="font-mono text-xs font-black uppercase tracking-[0.2em] text-[var(--accent)]">
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Title */}
        <h3 className="mt-5 font-heading text-2xl font-black uppercase tracking-[-0.02em] text-[var(--foreground)] md:text-3xl">
          {panel.title}
        </h3>

        {/* Supporting line */}
        <p className="mt-3 max-w-lg text-base leading-relaxed text-[color-mix(in_oklch,var(--foreground)_55%,transparent)]">
          {panel.desc}
        </p>

        {/* Panel image */}
        <PanelImage src={panelImage.src} alt={panelImage.alt} />

        {/* Arrow icon */}
        <div className="mt-6 flex items-center gap-2">
          <m.div
            animate={{
              rotate: isHovered ? 45 : 0,
              scale: isHovered ? 1.1 : 1,
            }}
            transition={{ duration: 0.3 }}
            className="flex size-8 items-center justify-center border border-[var(--border)] text-[var(--foreground)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]"
          >
            <ArrowUpRight className="size-4" />
          </m.div>
        </div>
      </m.div>
    </m.div>
  );
}

function DisciplineRail({
  disciplines,
  activeIndex,
  onSelect,
  locale,
}: {
  disciplines: string[];
  activeIndex: number;
  onSelect: (index: number) => void;
  locale: "es" | "en";
}) {
  return (
    <nav
      className="flex gap-2 overflow-x-auto md:flex-col md:gap-3 md:overflow-visible"
      aria-label={locale === "es" ? "Disciplinas" : "Disciplines"}
    >
      {disciplines.map((label, i) => (
        <button
          key={label}
          onClick={() => onSelect(i)}
          aria-pressed={activeIndex === i}
          className={`group relative whitespace-nowrap px-4 py-2.5 text-left font-mono text-xs font-black uppercase tracking-[0.15em] transition-all duration-300 md:px-5 md:py-3 ${
            activeIndex === i
              ? "text-[var(--accent-foreground)]"
              : "text-[color-mix(in_oklch,var(--foreground)_45%,transparent)] hover:text-[var(--foreground)]"
          }`}
          style={{ borderRadius: "2px" }}
        >
          {/* Active background */}
          <m.div
            className="absolute inset-0 bg-[var(--accent)]"
            style={{ borderRadius: "2px" }}
            initial={false}
            animate={{
              opacity: activeIndex === i ? 1 : 0,
            }}
            transition={{ duration: 0.25, ease: EASE }}
          />
          {/* Left accent bar */}
          <m.div
            className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--accent)]"
            style={{ borderRadius: "1px" }}
            initial={false}
            animate={{
              opacity: activeIndex === i ? 1 : 0,
            }}
            transition={{ duration: 0.2 }}
          />
          <span className="relative z-10">{label}</span>
        </button>
      ))}
    </nav>
  );
}

export function CapabilitiesSection({ locale }: CapabilitiesSectionProps) {
  const t = COPY[locale];
  const [activeDiscipline, setActiveDiscipline] = useState(0);

  return (
    <section
      id="capabilities"
      data-section="capabilities"
      className="relative bg-[var(--background)] py-32 md:py-40"
    >
      <div className="mx-auto max-w-(--container-max) px-(--container-padding)">
        {/* Header */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-16 md:mb-20"
        >
          <p className="mb-4 font-mono text-xs font-black uppercase tracking-[0.3em] text-[var(--accent)]">
            {t.label}
          </p>
        </m.div>

        {/* Thesis line */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          className="mb-16 md:mb-24"
        >
          <p className="max-w-3xl text-lg leading-relaxed text-[color-mix(in_oklch,var(--foreground)_70%,transparent)] md:text-xl">
            {t.thesis}
          </p>
        </m.div>

        {/* Production board */}
        <div className="flex flex-col gap-8 md:flex-row md:gap-12 lg:gap-16">
          {/* Left sticky discipline rail */}
          <div className="md:sticky md:top-32 md:self-start">
            <DisciplineRail
              disciplines={t.disciplines}
              activeIndex={activeDiscipline}
              onSelect={setActiveDiscipline}
              locale={locale}
            />
          </div>

          {/* Right stacked production board */}
          <div className="flex-1 space-y-4 md:space-y-6">
            {t.panels.map((panel, i) => (
              <ProductionPanel
                key={panel.title}
                panel={panel}
                index={i}
                isActive={activeDiscipline === i}
                onActivate={() => setActiveDiscipline(i)}
                locale={locale}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
