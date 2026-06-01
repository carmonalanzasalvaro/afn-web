"use client";

import { m, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

interface ProcessSectionProps {
  locale: "es" | "en";
}

const COPY = {
  es: {
    label: "Proceso",
    title: "Cómo trabajamos de verdad",
    subtitle: "No tenemos un proceso rígido. Dependemos de lo que tengas y de lo que necesites.",
    steps: [
      { num: "01", title: "Auditoría", desc: "Primero miramos lo que tienes. Si ya hay web, buscamos vulnerabilidades, cuellos de botella y lo que se cae. Si no hay nada, empezamos de cero." },
      { num: "02", title: "Equipo a tu disposición", desc: "No te vendemos un paquete. Te asignamos programadores, diseñadora y comerciales que trabajan como si fueran de tu empresa." },
      { num: "03", title: "Iteraciones sin límite", desc: "Acordamos un MVP y nos ponemos manos a la obra. Las revisiones son ilimitadas porque el proyecto no termina hasta que tú digas que termina." },
      { num: "04", title: "Lanzamiento + mantenimiento", desc: "Desplegamos cuando estás contento. Luego ofrecemos mantenimiento con coste aparte, porque una web viva necesita cuidados." },
    ],
  },
  en: {
    label: "Process",
    title: "How we really work",
    subtitle: "We don't have a rigid process. It depends on what you have and what you need.",
    steps: [
      { num: "01", title: "Audit", desc: "First we look at what you have. If there's already a website, we look for vulnerabilities, bottlenecks and what's broken. If there's nothing, we start from scratch." },
      { num: "02", title: "Team at your disposal", desc: "We don't sell you a package. We assign developers, designers and business developers who work as if they were from your company." },
      { num: "03", title: "Unlimited iterations", desc: "We agree on an MVP and get to work. Revisions are unlimited because the project doesn't end until you say it ends." },
      { num: "04", title: "Launch + maintenance", desc: "We deploy when you're happy. Then we offer maintenance at an extra cost, because a live website needs care." },
    ],
  },
};

export function ProcessSection({ locale }: ProcessSectionProps) {
  const t = COPY[locale];
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lineWidth = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="relative bg-[var(--secondary)] py-32 md:py-40">
      <div className="mx-auto max-w-(--container-max) px-(--container-padding)">
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-20"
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

        <div className="relative">
          <div
            className="absolute left-[1.35rem] top-0 hidden h-full w-px md:block"
            style={{
              backgroundImage: `linear-gradient(to bottom, var(--border) 50%, transparent 50%)`,
              backgroundSize: '1px 12px',
            }}
          />
          <m.div
            className="absolute left-[1.35rem] top-0 hidden h-px bg-[var(--accent)] md:block"
            style={{ width: '1.5px', height: lineWidth }}
          />

          <div className="space-y-16">
            {t.steps.map((step, i) => (
              <m.div
                key={step.num}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative flex gap-8 md:gap-16"
              >
                <div className="hidden shrink-0 md:block">
                  <div className="flex size-11 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--secondary)] transition-all duration-300 hover:scale-110 hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)] group/step">
                    <span className="font-mono text-sm font-black text-[var(--accent)] transition-colors group-hover/step:text-[var(--accent-foreground)]">{step.num}</span>
                  </div>
                </div>

                <div>
                  <h3 className="font-heading text-2xl font-black uppercase tracking-[-0.02em] text-[var(--foreground)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-[color-mix(in_oklch,var(--foreground)_55%,transparent)]">
                    {step.desc}
                  </p>
                </div>
              </m.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
