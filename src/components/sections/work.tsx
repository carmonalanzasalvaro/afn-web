"use client";

import { m } from "motion/react";
import Image from "next/image";

interface WorkSectionProps {
  locale: "es" | "en";
}

const COPY = {
  es: {
    label: "Trabajo",
    title: "Proyectos reales",
    subtitle: "Esto es lo que pasa cuando un equipo dedicado se pone manos a la obra. Sin plantillas, sin atajos.",
    projects: [
      {
        title: "AeroTF",
        category: "Distribuidor aeroespacial",
        year: "2024",
        description: "Web corporativa con gestión de inventario de miles de referencias de piezas aeroespaciales. Desarrollo a medida con panel de administración.",
        image: "/images/screenshots/aerotf-home.png",
      },
      {
        title: "TrialWorld",
        category: "E-commerce · PrestaShop",
        year: "2023",
        description: "Tienda online de motos trial con catálogo masivo, módulos custom y dashboard de rentabilidad. Conexión directa a sistemas de stock.",
        image: "/images/screenshots/trialworld-hero.png",
      },
      {
        title: "SaaS Interno",
        category: "Dashboard · Métricas",
        year: "2025",
        description: "Panel de control privado para gestión de rentabilidad, inventario y KPIs en tiempo real. Visualización de datos y alertas automáticas.",
        image: "/images/screenshots/trialworld-tienda.png",
      },
    ],
    cta: "¿Tienes un proyecto en mente?",
  },
  en: {
    label: "Work",
    title: "Real projects",
    subtitle: "This is what happens when a dedicated team gets to work. No templates, no shortcuts.",
    projects: [
      {
        title: "AeroTF",
        category: "Aerospace distributor",
        year: "2024",
        description: "Corporate website with inventory management of thousands of aerospace parts references. Custom development with admin panel.",
        image: "/images/screenshots/aerotf-home.png",
      },
      {
        title: "TrialWorld",
        category: "E-commerce · PrestaShop",
        year: "2023",
        description: "Online trial motorcycle store with massive catalog, custom modules and profitability dashboard. Direct connection to stock systems.",
        image: "/images/screenshots/trialworld-hero.png",
      },
      {
        title: "Internal SaaS",
        category: "Dashboard · Metrics",
        year: "2025",
        description: "Private control panel for profitability, inventory and real-time KPI management. Data visualization and automatic alerts.",
        image: "/images/screenshots/aerotf-home.png",
      },
    ],
    cta: "Have a project in mind?",
  },
};

export function WorkSection({ locale }: WorkSectionProps) {
  const t = COPY[locale];

  return (
    <section id="work" data-section="work" className="relative bg-black py-32 md:py-40">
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
          <h2 className="font-heading text-[clamp(2rem,5vw,4rem)] font-black uppercase tracking-[-0.04em] text-[var(--background)]">
            {t.title}
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-[color-mix(in_oklch,var(--background)_60%,transparent)]">
            {t.subtitle}
          </p>
        </m.div>

        <div className="grid gap-6 md:grid-cols-3 mb-12">
          {t.projects.map((project, i) => (
            <m.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group overflow-hidden border border-[color-mix(in_oklch,var(--background)_10%,transparent)] bg-[color-mix(in_oklch,var(--background)_5%,transparent)] backdrop-blur-md transition-all duration-500 hover:border-[var(--accent)]/50 hover:bg-[color-mix(in_oklch,var(--background)_8%,transparent)]"
              style={{ borderRadius: '4px' }}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  quality={100}
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="border border-[var(--accent)] px-2 py-0.5 font-mono text-[0.6rem] font-black uppercase tracking-[0.1em] text-[var(--accent)]"
                    >
                      {project.category}
                    </span>
                    <span className="font-mono text-xs text-white/50">{project.year}</span>
                  </div>
                  <h3 className="font-heading text-xl font-black uppercase tracking-[-0.02em] text-white">
                    {project.title}
                  </h3>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm leading-relaxed text-[color-mix(in_oklch,var(--background)_70%,transparent)]">
                  {project.description}
                </p>
                <div className="mt-4 flex items-center gap-2 font-mono text-xs font-black uppercase tracking-[0.15em] text-[color-mix(in_oklch,var(--background)_90%,transparent)] transition-all group-hover:gap-4 group-hover:text-[var(--accent)]"
                >
                  <span>{locale === "es" ? "Ver detalles" : "View details"}</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </div>
            </m.div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 font-mono text-xs font-black uppercase tracking-[0.2em] text-[color-mix(in_oklch,var(--background)_60%,transparent)] transition-all hover:gap-4 hover:text-[var(--accent)]"
          >
            {t.cta}
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
