"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "motion/react";
import { HeroModel } from "./hero-model";
import { MagneticButton } from "../ui/magnetic-button";
import Image from "next/image";

interface HeroSectionProps {
  locale: "es" | "en";
}

const COPY = {
  es: {
    kicker: "AFN · Madrid",
    line1: "Tu equipo web,",
    line2: "sin montar equipo",
    subtitle:
      "Web, identidad, contenido visual y estructura técnica pensados como un mismo sistema.",
    cta: "Cuéntanos tu proyecto",
  },
  en: {
    kicker: "AFN · Madrid",
    line1: "Your web team,",
    line2: "without building a team",
    subtitle:
      "Web, identity, visual content, and technical structure treated as one system.",
    cta: "Tell us about your project",
  },
};

export function HeroSection({ locale }: HeroSectionProps) {
  const t = COPY[locale];
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const modelY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, -50]);

  return (
    <section
      ref={sectionRef}
      data-section="hero"
      className="relative isolate min-h-screen overflow-hidden bg-[var(--background)]"
    >
      {/* Dense dot-grid texture — material, not radial */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, color-mix(in oklch, var(--accent) 40%, transparent) 1px, transparent 0)`,
          backgroundSize: '32px 32px',
        }}
      />

      {/* Hard-edged framing blocks */}
      <div className="absolute top-0 left-0 w-full h-px bg-[var(--border)]" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-[var(--border)]" />
      <div className="absolute top-0 left-0 h-full w-px bg-[var(--border)] hidden lg:block" />
      <div className="absolute top-0 right-0 h-full w-px bg-[var(--border)] hidden lg:block" />

      <div className="relative mx-auto flex min-h-screen max-w-(--container-max) items-center px-(--container-padding) pt-20">
        <m.div 
          className="grid w-full items-center gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-8"
          style={{ y: textY }}
        >
          <div className="max-w-2xl">
            <m.div
              className="mb-10 flex items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative h-12 w-12">
                <Image
                  src="/images/logos/Isotipo_negro.svg"
                  alt="AFN"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <p className="font-mono text-xs font-black uppercase tracking-[0.3em] text-[var(--accent)]">
                {t.kicker}
              </p>
            </m.div>

            <h1 className="font-heading text-[clamp(2.5rem,7vw,6rem)] font-black uppercase leading-[0.9] tracking-[-0.03em] text-[var(--foreground)]">
              {[
                { text: t.line1, delay: 0.1 },
                { text: t.line2, delay: 0.22, accent: true },
              ].map(({ text, delay, accent }) => (
                <span key={text} className="block overflow-hidden">
                  <m.span
                    className={`block ${accent ? "text-[var(--accent)]" : ""}`}
                    initial={{ y: "100%", rotateX: -40 }}
                    animate={{ y: 0, rotateX: 0 }}
                    transition={{ 
                      duration: 0.8, 
                      delay, 
                      ease: [0.22, 1, 0.36, 1] 
                    }}
                  >
                    {text}
                  </m.span>
                </span>
              ))}
            </h1>

            <m.p
              className="mt-12 max-w-md text-lg leading-relaxed text-[color-mix(in_oklch,var(--foreground)_60%,transparent)]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
            >
              {t.subtitle}
            </m.p>

            {/* Editorial photo strip */}
            <m.div
              className="mt-10 w-full max-w-xl overflow-hidden border border-[var(--border)]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
            >
              <div className="relative aspect-[21/9] w-full">
                <Image
                  src="/generated/landing-assets/afn-hero-strip-v2.webp"
                  alt="AFN studio workspace"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 576px"
                />
                {/* Corner crop marks */}
                <span className="absolute top-2 left-2 h-3 w-px bg-[var(--accent)]" />
                <span className="absolute top-2 left-2 h-px w-3 bg-[var(--accent)]" />
                <span className="absolute top-2 right-2 h-3 w-px bg-[var(--accent)]" />
                <span className="absolute top-2 right-2 h-px w-3 bg-[var(--accent)]" />
                <span className="absolute bottom-2 left-2 h-3 w-px bg-[var(--accent)]" />
                <span className="absolute bottom-2 left-2 h-px w-3 bg-[var(--accent)]" />
                <span className="absolute bottom-2 right-2 h-3 w-px bg-[var(--accent)]" />
                <span className="absolute bottom-2 right-2 h-px w-3 bg-[var(--accent)]" />
              </div>
            </m.div>

            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-12"
            >
              <MagneticButton href="#contact" strength={0.2}>
                <span className="group inline-flex items-center gap-3 font-mono text-sm font-black uppercase tracking-[0.2em] text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
                >
                  {t.cta}
                  <span className="inline-block transition-transform group-hover:translate-x-2">→</span>
                </span>
              </MagneticButton>
            </m.div>
          </div>

          <m.div
            className="relative hidden h-[55vh] overflow-visible lg:block"
            style={{ y: modelY }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.0, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroModel />
          </m.div>
        </m.div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
        <m.div
          className="h-12 w-px bg-[var(--border)]"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        />
      </div>
    </section>
  );
}
