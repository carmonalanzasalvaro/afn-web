"use client";

import { m } from "motion/react";
import { Code2, Palette, Zap, Globe, Gauge, Layers } from "lucide-react";

interface CapabilitiesSectionProps {
  locale: "es" | "en";
}

const COPY = {
  es: {
    label: "Servicios",
    title: "Capacidades",
    items: [
      { icon: Code2, title: "Desarrollo", desc: "Next.js, React, TypeScript. Código limpio." },
      { icon: Palette, title: "Diseño", desc: "Interfaces con intención comunicativa." },
      { icon: Zap, title: "Motion", desc: "Animación que guía, no que distrae." },
      { icon: Globe, title: "Estrategia", desc: "Dirección visual alineada a conversión." },
      { icon: Gauge, title: "Performance", desc: "Carga rápida, métricas reales." },
      { icon: Layers, title: "Sistemas", desc: "Design systems escalables." },
    ],
  },
  en: {
    label: "Services",
    title: "Capabilities",
    items: [
      { icon: Code2, title: "Development", desc: "Next.js, React, TypeScript. Clean code." },
      { icon: Palette, title: "Design", desc: "Interfaces with communicative intent." },
      { icon: Zap, title: "Motion", desc: "Animation that guides, not distracts." },
      { icon: Globe, title: "Strategy", desc: "Visual direction aligned to conversion." },
      { icon: Gauge, title: "Performance", desc: "Fast load, real metrics." },
      { icon: Layers, title: "Systems", desc: "Scalable design systems." },
    ],
  },
};

export function CapabilitiesSection({ locale }: CapabilitiesSectionProps) {
  const t = COPY[locale];

  return (
    <section className="relative bg-[var(--secondary)] py-32 md:py-40">
      <div className="mx-auto max-w-(--container-max) px-(--container-padding)">
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="mb-4 font-mono text-xs font-black uppercase tracking-[0.3em] text-[var(--accent)]">
            {t.label}
          </p>
          <h2 className="font-heading text-[clamp(2rem,5vw,4rem)] font-black uppercase tracking-[-0.04em] text-[var(--foreground)]">
            {t.title}
          </h2>
        </m.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item, i) => {
            const Icon = item.icon;
            return (
              <m.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative bg-[var(--background)] p-10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
              >
                <div className="absolute inset-0 rounded-lg border border-[var(--border)] transition-colors duration-300 group-hover:border-[color-mix(in_oklch,var(--accent)_30%,var(--border))]" />
                <div className="relative">
                  <div className="mb-6 inline-flex rounded-full bg-[color-mix(in_oklch,var(--accent)_10%,transparent)] p-3.5 text-[var(--accent)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[color-mix(in_oklch,var(--accent)_15%,transparent)]">
                    <Icon className="size-5" strokeWidth={1.5} />
                  </div>
                  <h3 className="mb-2 font-heading text-lg font-black uppercase tracking-[-0.01em] text-[var(--foreground)]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[color-mix(in_oklch,var(--foreground)_55%,transparent)]">
                    {item.desc}
                  </p>
                </div>
              </m.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
