"use client";

import { m } from "motion/react";

interface ContactSectionProps {
  locale: "es" | "en";
}

const COPY = {
  es: {
    label: "Contacto",
    title: "¿Tienes un proyecto que se resiste?",
    subtitle: "Llámanos o escríbenos. Respondemos por teléfono y email. La primera conversación es para entender qué necesitas, sin compromiso y sin presión.",
    email: "hola@afn.studio",
    cta: "Escríbenos →",
    phone: "Llámanos",
    socials: [
      { label: "Instagram", href: "#" },
      { label: "LinkedIn", href: "#" },
      { label: "GitHub", href: "#" },
    ],
  },
  en: {
    label: "Contact",
    title: "Got a project that won't behave?",
    subtitle: "Call us or write to us. We respond by phone and email. The first conversation is to understand what you need, no commitment and no pressure.",
    email: "hello@afn.studio",
    cta: "Write to us →",
    phone: "Call us",
    socials: [
      { label: "Instagram", href: "#" },
      { label: "LinkedIn", href: "#" },
      { label: "GitHub", href: "#" },
    ],
  },
};

export function ContactSection({ locale }: ContactSectionProps) {
  const t = COPY[locale];

  return (
    <section id="contact" className="relative bg-[var(--background)] py-32 md:py-48">
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundSize: '128px 128px',
        }}
      />

      <div className="relative mx-auto max-w-(--container-max) px-(--container-padding)">
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-6 font-mono text-xs font-black uppercase tracking-[0.3em] text-[var(--accent)]">
            {t.label}
          </p>

          <h2 className="max-w-3xl font-heading text-[clamp(2.5rem,7vw,5rem)] font-black uppercase leading-[0.9] tracking-[-0.04em] text-[var(--foreground)]">
            {t.title}
          </h2>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-[color-mix(in_oklch,var(--foreground)_55%,transparent)]">
            {t.subtitle}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <m.a
              href={`mailto:${t.email}`}
              className="group inline-flex items-center gap-4 border-b-2 border-[var(--foreground)] pb-2 font-heading text-xl font-black uppercase tracking-[0.1em] text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
            >
              {t.cta}
            </m.a>
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-6">
            {t.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="group inline-flex items-center gap-2 font-mono text-sm font-black uppercase tracking-[0.15em] text-[color-mix(in_oklch,var(--foreground)_40%,transparent)] transition-colors hover:text-[var(--accent)]"
              >
                <span>{social.label}</span>
                <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </a>
            ))}
          </div>

          <p className="mt-12 font-mono text-sm text-[color-mix(in_oklch,var(--foreground)_40%,transparent)]">
            {t.email}
          </p>
        </m.div>
      </div>
    </section>
  );
}
