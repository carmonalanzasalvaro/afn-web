"use client";

import { useRef } from "react";
import Image from "next/image";
import { m, useInView } from "motion/react";
import { SplitText } from "../ui/animated-text";
import { MagneticButton } from "../ui/magnetic-button";

interface ContactSectionProps {
  locale: "es" | "en";
}

const COPY = {
  es: {
    label: "Contacto",
    title: "Hablemos de tu proyecto",
    subtitle: "La primera conversación es gratis y sin compromiso. Cuéntanos qué necesitas y te decimos si podemos ayudarte.",
    email: "hola@afn.studio",
    cta: "Escríbenos →",
    phone: "+34 655 91 73 89",
    socials: [
      { label: "Instagram", href: "#" },
      { label: "LinkedIn", href: "#" },
      { label: "GitHub", href: "#" },
    ],
  },
  en: {
    label: "Contact",
    title: "Let's talk about your project",
    subtitle: "The first conversation is free and without commitment. Tell us what you need and we'll tell you if we can help.",
    email: "hello@afn.studio",
    cta: "Write to us →",
    phone: "+34 655 91 73 89",
    socials: [
      { label: "Instagram", href: "#" },
      { label: "LinkedIn", href: "#" },
      { label: "GitHub", href: "#" },
    ],
  },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function ContactSection({ locale }: ContactSectionProps) {
  const t = COPY[locale];
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section
      id="contact"
      ref={sectionRef}
      data-section="contact"
      className="relative overflow-hidden bg-[var(--background)] py-32 md:py-48"
    >
      {/* Subtle noise pattern background */}
      <div className="absolute inset-0 opacity-[0.06]">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <filter id="noiseFilter">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="4"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>

      {/* Dot grid overlay - more visible */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, var(--foreground) 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      <m.div
        className="relative mx-auto max-w-(--container-max) px-(--container-padding)"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        {/* Asymmetric layout: content left, photo placeholder right */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left column — main content */}
          <div className="lg:col-span-7">
            {/* Label */}
            <m.div variants={itemVariants}>
              <p className="mb-6 font-mono text-xs font-black uppercase tracking-[0.3em] text-[var(--accent)]">
                {t.label}
              </p>
            </m.div>

            {/* Title with SplitText */}
            <m.div variants={itemVariants} className="mb-6">
              <SplitText
                text={t.title}
                className="max-w-3xl font-heading text-[clamp(2.5rem,7vw,5rem)] font-black uppercase leading-[0.9] tracking-[-0.04em] text-[var(--foreground)]"
                delay={0.2}
                staggerDelay={0.04}
                tag="h2"
              />
            </m.div>

            {/* Subtitle */}
            <m.p
              variants={itemVariants}
              className="max-w-lg text-lg leading-relaxed text-[color-mix(in_oklch,var(--foreground)_55%,transparent)]"
            >
              {t.subtitle}
            </m.p>

            {/* Magnetic CTA Button */}
            <m.div variants={itemVariants} className="mt-10">
              <MagneticButton
                href={`mailto:${t.email}`}
                strength={0.25}
                className="group inline-flex items-center gap-4 border-b-2 border-[var(--foreground)] pb-2 font-heading text-xl font-black uppercase tracking-[0.1em] text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>{t.cta}</span>
              </MagneticButton>
            </m.div>
          </div>

          {/* Right column — photo placeholder (asymmetric, overlapping edge) */}
          <m.div
            variants={itemVariants}
            className="relative lg:col-span-5"
          >
            <div
              className="relative aspect-[3/2] w-full overflow-hidden border border-[var(--border)] bg-[var(--muted)] lg:absolute lg:right-[calc(-1*var(--container-padding))] lg:top-8 lg:w-[calc(100%+var(--container-padding)*2)]"
            >
              <Image
                src="/generated/landing-assets/afn-contact-briefing-v1.webp"
                alt={locale === "es" ? "Contacto" : "Contact"}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Diagonal accent line */}
              <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[var(--accent)]/40 to-transparent" />
            </div>
          </m.div>
        </div>

        {/* Contact Grid */}
        <m.div
          variants={itemVariants}
          className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 lg:mt-24"
        >
          {/* Email */}
          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.15em] text-[color-mix(in_oklch,var(--foreground)_40%,transparent)]">
              Email
            </p>
            <MagneticButton
              href={`mailto:${t.email}`}
              strength={0.2}
              className="group inline-block font-heading text-lg font-bold text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
            >
              <span className="relative inline-block">
                {t.email}
                <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-[var(--accent)] transition-all duration-300 group-hover:w-full" />
              </span>
            </MagneticButton>
          </div>

          {/* Phone */}
          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.15em] text-[color-mix(in_oklch,var(--foreground)_40%,transparent)]">
              {locale === "es" ? "Teléfono" : "Phone"}
            </p>
            <MagneticButton
              href={`tel:${t.phone.replace(/\s/g, "")}`}
              strength={0.2}
              className="group inline-block font-heading text-lg font-bold text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
            >
              <span className="relative inline-block">
                {t.phone}
                <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-[var(--accent)] transition-all duration-300 group-hover:w-full" />
              </span>
            </MagneticButton>
          </div>

          {/* Socials */}
          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.15em] text-[color-mix(in_oklch,var(--foreground)_40%,transparent)]">
              {locale === "es" ? "Redes" : "Social"}
            </p>
            <div className="flex flex-wrap gap-4">
              {t.socials.map((social) => (
                <span
                  key={social.label}
                  className="inline-flex items-center gap-2 font-mono text-sm font-black uppercase tracking-[0.15em] text-[color-mix(in_oklch,var(--foreground)_40%,transparent)]"
                >
                  <span>{social.label}</span>
                </span>
              ))}
            </div>
          </div>
        </m.div>
      </m.div>
    </section>
  );
}
