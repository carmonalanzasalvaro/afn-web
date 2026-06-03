"use client";

import { m, useScroll, useTransform, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import Image from "next/image";

interface ProcessSectionProps {
  locale: "es" | "en";
}

interface Step {
  num: string;
  title: string;
  desc: string;
  image: string;
  imageAlt: string;
}

const COPY: Record<string, { label: string; title: string; subtitle: string; steps: Step[] }> = {
  es: {
    label: "Proceso",
    title: "Cómo lo hacemos",
    subtitle: "Cuatro fases claras. Sin sorpresas, sin compromisos a ciegas. Empiezas con una auditoría y decides tú si seguir.",
    steps: [
      { num: "01", title: "Auditoría gratuita", desc: "Analizamos lo que tienes: web actual, infraestructura, código y oportunidades. Te entregamos un informe con recomendaciones concretas. Sin coste, sin compromiso.", image: "/generated/landing-assets/afn-process-audit-v1.webp", imageAlt: "Auditoría técnica" },
      { num: "02", title: "Propuesta a tu medida", desc: "No vendemos paquetes. Diseñamos una propuesta específica para tu proyecto, con alcance, tiempos y equipo asignado. Tú decides si encaja.", image: "/generated/landing-assets/afn-process-direction-v1.webp", imageAlt: "Dirección y revisión" },
      { num: "03", title: "Desarrollo iterativo", desc: "Trabajamos en sprints con entregas parciales. Ves el avance en tiempo real y das feedback continuo. No hay sorpresas en la entrega final.", image: "/generated/landing-assets/afn-process-testing-v1.webp", imageAlt: "Pruebas de interfaz" },
      { num: "04", title: "Lanzamiento y mantenimiento", desc: "Desplegamos cuando todo está perfecto. Luego ofrecemos mantenimiento proactivo: actualizaciones, monitorización y mejoras continuas.", image: "/generated/landing-assets/afn-process-launch-v1.webp", imageAlt: "Lanzamiento y seguimiento" },
    ],
  },
  en: {
    label: "Process",
    title: "How we do it",
    subtitle: "Four clear phases. No surprises, no blind commitments. You start with an audit and decide whether to continue.",
    steps: [
      { num: "01", title: "Free audit", desc: "We analyze what you have: current website, infrastructure, code and opportunities. We deliver a report with concrete recommendations. No cost, no commitment.", image: "/generated/landing-assets/afn-process-audit-v1.webp", imageAlt: "Technical audit" },
      { num: "02", title: "Tailored proposal", desc: "We don't sell packages. We design a specific proposal for your project, with scope, timelines and assigned team. You decide if it fits.", image: "/generated/landing-assets/afn-process-direction-v1.webp", imageAlt: "Direction and review" },
      { num: "03", title: "Iterative development", desc: "We work in sprints with partial deliveries. You see progress in real time and give continuous feedback. There are no surprises in the final delivery.", image: "/generated/landing-assets/afn-process-testing-v1.webp", imageAlt: "Interface testing" },
      { num: "04", title: "Launch and maintenance", desc: "We deploy when everything is perfect. Then we offer proactive maintenance: updates, monitoring and continuous improvements.", image: "/generated/landing-assets/afn-process-launch-v1.webp", imageAlt: "Launch and follow-up" },
    ],
  },
};

const easeSmooth = [0.22, 1, 0.36, 1];

function StepImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div
      className="relative w-full shrink-0 overflow-hidden border border-[var(--border)] md:w-64 lg:w-80"
      style={{ aspectRatio: "16/9", borderRadius: "2px" }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 320px"
      />
    </div>
  );
}

function ProcessStep({
  step,
  index,
  totalSteps,
  scrollYProgress,
}: {
  step: Step;
  index: number;
  totalSteps: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const stepRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(stepRef, { once: true, amount: 0.3 });
  const reducedMotion = useReducedMotion();

  // Scroll-driven node activation mapped to timeline position
  const segmentSize = 1 / totalSteps;
  const activationStart = Math.max(0, index * segmentSize - 0.02);
  const activationEnd = Math.min(1, (index + 0.6) * segmentSize);

  const nodeProgress = useTransform(
    scrollYProgress,
    [activationStart, activationEnd],
    [0, 1]
  );

  // Strong activation: scale 0.92 → 1.0, background neutral → accent
  const nodeScale = useTransform(
    nodeProgress,
    [0, 1],
    reducedMotion ? [1, 1] : [0.92, 1]
  );
  const nodeBg = useTransform(
    nodeProgress,
    [0, 1],
    ["var(--muted)", "var(--accent)"]
  );
  const nodeTextColor = useTransform(
    nodeProgress,
    [0, 1],
    ["var(--accent)", "var(--accent-foreground)"]
  );

  // Visible activation ring
  const ringOpacity = useTransform(nodeProgress, [0.6, 1], [0, 1]);
  const ringScale = useTransform(
    nodeProgress,
    [0.6, 1],
    reducedMotion ? [1, 1] : [0.9, 1.18]
  );

  // Pulse ring that expands and fades as node activates
  const pulseOpacity = useTransform(
    nodeProgress,
    [0.2, 0.45, 0.75],
    [0, 0.6, 0]
  );
  const pulseScale = useTransform(
    nodeProgress,
    [0.2, 0.75],
    reducedMotion ? [1, 1] : [1, 2]
  );

  return (
    <m.div
      ref={stepRef}
      className="relative flex gap-6 md:gap-10 lg:gap-14"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.05, ease: easeSmooth }}
    >
      {/* Desktop: Node column */}
      <div
        className="relative hidden shrink-0 flex-col items-center md:flex"
        style={{ width: "3.5rem" }}
      >
        <m.div
          className="relative flex size-14 items-center justify-center border-2 overflow-hidden"
          style={{
            borderRadius: "2px",
            scale: nodeScale,
            backgroundColor: nodeBg,
            borderColor: "var(--accent)",
          }}
          whileHover={{ scale: reducedMotion ? 1 : 1.1 }}
          transition={{ type: "spring", stiffness: 450, damping: 18 }}
        >
          <m.span
            className="font-mono text-base font-black relative z-10"
            style={{ color: nodeTextColor }}
          >
            {step.num}
          </m.span>

          {/* Activation ring — visible glow on active */}
          <m.div
            className="absolute inset-0 pointer-events-none"
            style={{
              borderRadius: "2px",
              opacity: ringOpacity,
              scale: ringScale,
              boxShadow: "0 0 0 3px var(--accent)",
            }}
          />

          {/* Pulse ring on activation */}
          <m.div
            className="absolute inset-0 border-2 border-[var(--accent)] pointer-events-none"
            style={{
              borderRadius: "2px",
              opacity: pulseOpacity,
              scale: pulseScale,
            }}
          />
        </m.div>
      </div>

      {/* Content + Media wrapper */}
      <div className="flex flex-1 flex-col gap-5 md:flex-row md:gap-8">
        {/* Content Card */}
        <m.div
          className="group relative flex-1 border border-[var(--border)] bg-[var(--card)] p-6 md:p-8"
          style={{ borderRadius: "2px" }}
          whileHover={
            reducedMotion
              ? {}
              : {
                  y: -5,
                  borderColor: "var(--accent)",
                  boxShadow: "0 0 0 1px var(--accent)",
                }
          }
          transition={{ duration: 0.3, ease: easeSmooth }}
        >
          {/* Mobile timeline line */}
          <div className="absolute -left-5 top-0 bottom-0 w-[3px] bg-[var(--border)] md:hidden" />

          {/* Mobile node */}
          <m.div
            className="absolute -left-[1.85rem] top-6 flex size-8 items-center justify-center border-2 border-[var(--accent)] bg-[var(--muted)] md:hidden"
            style={{ borderRadius: "2px" }}
            initial={{ scale: reducedMotion ? 1 : 0.85 }}
            animate={isInView ? { scale: 1 } : { scale: reducedMotion ? 1 : 0.85 }}
            transition={{ duration: 0.4, ease: easeSmooth }}
          >
            <span className="font-mono text-[11px] font-black text-[var(--accent)]">
              {step.num}
            </span>
          </m.div>

          {/* Hover accent corner — desktop only */}
          <div className="absolute right-0 top-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 hidden md:block">
            <div className="absolute right-0 top-0 h-5 w-5">
              <div className="absolute right-[5px] top-0 h-full w-px bg-[var(--accent)]" />
              <div className="absolute right-0 top-[5px] h-px w-full bg-[var(--accent)]" />
            </div>
          </div>

          {/* Title with stagger */}
          <m.div
            initial={{ opacity: 0, x: -12 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.12, ease: easeSmooth }}
          >
            <h3 className="font-heading text-xl md:text-2xl font-black uppercase tracking-[-0.02em] text-[var(--foreground)]">
              {step.title}
            </h3>
          </m.div>

          {/* Description with stagger */}
          <m.p
            className="mt-3 max-w-xl text-base leading-relaxed text-[color-mix(in_oklch,var(--foreground)_55%,transparent)]"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.22, ease: easeSmooth }}
          >
            {step.desc}
          </m.p>
        </m.div>

        {/* Media Placeholder — mobile first, then desktop side */}
        <StepImage src={step.image} alt={step.imageAlt} />
      </div>
    </m.div>
  );
}

export function ProcessSection({ locale }: ProcessSectionProps) {
  const t = COPY[locale];
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={containerRef}
      data-section="process"
      className="relative bg-[var(--background)] py-32 md:py-40 overflow-hidden"
    >
      {/* Subtle dot-grid texture — material, not radial glow */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, color-mix(in oklch, var(--accent) 30%, transparent) 1px, transparent 0)`,
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative mx-auto max-w-(--container-max) px-(--container-padding)">
        {/* Header */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: easeSmooth }}
          className="mb-20 md:mb-28"
        >
          <p className="mb-4 font-mono text-xs font-black uppercase tracking-[0.3em] text-[var(--accent)]">
            {t.label}
          </p>
          <h2 className="font-heading text-[clamp(2rem,5vw,4rem)] font-black uppercase tracking-[-0.04em] text-[var(--foreground)]">
            {t.title}
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-[color-mix(in_oklch,var(--foreground)_60%,transparent)]">
            {t.subtitle}
          </p>
        </m.div>

        {/* Timeline */}
        <div className="relative">
          {/* Track line — desktop only, always visible */}
          <div
            className="absolute left-[1.7rem] top-0 hidden h-full w-[3px] md:block"
            style={{
              backgroundColor: "var(--border)",
            }}
          />

          {/* Animated fill line — desktop only, solid accent */}
          <m.div
            className="absolute left-[1.7rem] top-0 hidden w-[4px] origin-top bg-[var(--accent)] md:block"
            style={{ height: lineHeight }}
          />

          {/* Steps */}
          <div className="space-y-16 md:space-y-24">
            {t.steps.map((step, i) => (
              <ProcessStep
                key={step.num}
                step={step}
                index={i}
                totalSteps={t.steps.length}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
