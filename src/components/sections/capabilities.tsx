"use client";

import { m } from "motion/react";
import { Code2, Palette, Zap, Globe, Gauge, Layers } from "lucide-react";

interface CapabilitiesSectionProps {
  locale: "es" | "en";
}

const COPY = {
  es: {
    label: "Servicios",
    title: "Lo que hacemos",
    items: [
      { icon: Code2, title: "SaaS y Dashboards", desc: "Aplicaciones a medida con métricas de negocio en tiempo real. Código propio, escalable y mantenible." },
      { icon: Globe, title: "Ecommerce", desc: "PrestaShop custom, módulos propios, conexión directa a base de datos. Para catálogos de cualquier tamaño." },
      { icon: Gauge, title: "Auditoría y Performance", desc: "Revisamos lo que tienes, encontramos los cuellos de botella y te decimos qué merece la pena arreglar." },
      { icon: Layers, title: "ERP y Conectividad", desc: "Sistemas que hablan entre sí. Inventario, ventas, logística. Todo integrado." },
      { icon: Zap, title: "Ciberseguridad", desc: "Bastionado de servidores, análisis de vulnerabilidades y hardening. Porque una web caída no vende." },
      { icon: Palette, title: "Diseño y Fotografía", desc: "Diseño web, identidad visual y fotografía de producto propia. Imágenes únicas para tu marca." },
    ],
  },
  en: {
    label: "Services",
    title: "What we do",
    items: [
      { icon: Code2, title: "SaaS and Dashboards", desc: "Custom applications with real-time business metrics. Own code, scalable and maintainable." },
      { icon: Globe, title: "Ecommerce", desc: "Custom PrestaShop, own modules, direct database connection. For catalogs of any size." },
      { icon: Gauge, title: "Audit and Performance", desc: "We review what you have, find bottlenecks and tell you what's worth fixing." },
      { icon: Layers, title: "ERP and Connectivity", desc: "Systems that talk to each other. Inventory, sales, logistics. All integrated." },
      { icon: Zap, title: "Cybersecurity", desc: "Server hardening, vulnerability analysis and hardening. Because a down website doesn't sell." },
      { icon: Palette, title: "Design and Photography", desc: "Web design, visual identity and own product photography. Unique images for your brand." },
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
