"use client";

import { m } from "motion/react";
import Image from "next/image";

interface WorkSectionProps {
  locale: "es" | "en";
}

const COPY = {
  es: {
    label: "Trabajo",
    title: "Proyectos seleccionados",
    projects: [
      {
        title: "AeroTF",
        category: "Web Corporativa · Industrial",
        year: "2024",
        description: "Diseño y desarrollo web para especialistas en componentes aeronáuticos. Identidad visual técnica y precisa.",
        image: "/images/screenshots/aerotf-home.png",
      },
      {
        title: "TrialWorld",
        category: "E-commerce · Motos Trial",
        year: "2023",
        description: "Tienda online especializada en motos, recambios y equipamiento de trial. Catálogo de miles de productos.",
        image: "/images/screenshots/trialworld-hero.png",
      },
      {
        title: "SaaS Platform",
        category: "SaaS · Dashboard",
        year: "2025",
        description: "Plataforma de gestión con interfaz compleja simplificada. Diseño de sistema y componentes reutilizables.",
        image: "/images/screenshots/aerotf-home.png",
      },
    ],
    cta: "Ver todos los proyectos",
  },
  en: {
    label: "Work",
    title: "Selected projects",
    projects: [
      {
        title: "AeroTF",
        category: "Corporate · Industrial",
        year: "2024",
        description: "Web design and development for aeronautical components specialists. Technical and precise visual identity.",
        image: "/images/screenshots/aerotf-home.png",
      },
      {
        title: "TrialWorld",
        category: "E-commerce · Trial Motorcycles",
        year: "2023",
        description: "Online store specialized in trial motorcycles, spare parts and equipment. Catalog of thousands of products.",
        image: "/images/screenshots/trialworld-hero.png",
      },
      {
        title: "SaaS Platform",
        category: "SaaS · Dashboard",
        year: "2025",
        description: "Management platform with simplified complex interface. Design system and reusable components.",
        image: "/images/screenshots/aerotf-home.png",
      },
    ],
    cta: "View all projects",
  },
};

export function WorkSection({ locale }: WorkSectionProps) {
  const t = COPY[locale];

  return (
    <section id="work" className="relative bg-black py-32 md:py-40">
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
          <h2 className="font-heading text-[clamp(2rem,5vw,4rem)] font-black uppercase tracking-[-0.04em] text-white">
            {t.title}
          </h2>
        </m.div>

        <div className="grid gap-6 md:grid-cols-3 mb-12">
          {t.projects.map((project, i) => (
            <m.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-md transition-all duration-500 hover:border-[var(--accent)]/50 hover:bg-white/10"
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
                    <span className="rounded-full bg-[var(--accent)] px-2 py-0.5 font-mono text-[0.6rem] font-black uppercase tracking-[0.1em] text-[var(--accent-foreground)]">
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
                <p className="text-sm leading-relaxed text-white/70">
                  {project.description}
                </p>
                <div className="mt-4 flex items-center gap-2 font-mono text-xs font-black uppercase tracking-[0.15em] text-white/90 transition-all group-hover:gap-4 group-hover:text-[var(--accent)]"
                >
                  <span>{locale === "es" ? "Ver proyecto" : "View project"}</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </div>
            </m.div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 font-mono text-xs font-black uppercase tracking-[0.2em] text-white/60 transition-all hover:gap-4 hover:text-[var(--accent)]"
          >
            {t.cta}
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
