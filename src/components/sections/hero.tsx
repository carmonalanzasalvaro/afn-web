"use client";

import { useRef } from "react";
import { m, useMotionValue, useScroll, useTransform } from "motion/react";
import { HeroModel } from "./hero-model";
import { GreenFieldMorphCanvas } from "../ui/green-field-morph-canvas";
import Image from "next/image";

interface HeroSectionProps {
  locale: "es" | "en";
}

const COPY = {
  es: {
    kicker: "AFN · Madrid",
    line1: "Arquitectura y desarrollo",
    line2: "a medida",
    subtitle: "Somos seis en Madrid. Dos programadores, tres comerciales y una diseñadora. Cada proyecto empieza desde cero, con tu equipo dedicado: SaaS, dashboards, ERPs, PrestaShop, ciberseguridad y lo que necesites.",
    cta: "Cuéntanos tu proyecto",
  },
  en: {
    kicker: "AFN · Madrid",
    line1: "Architecture and development",
    line2: "custom",
    subtitle: "We are six in Madrid. Two developers, three business developers and one designer. Every project starts from scratch, with your dedicated team: SaaS, dashboards, ERPs, PrestaShop, cybersecurity and whatever you need.",
    cta: "Tell us your project",
  },
};

export function HeroSection({ locale }: HeroSectionProps) {
  const t = COPY[locale];
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const progress = useMotionValue(0);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const modelY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate min-h-screen overflow-hidden bg-[var(--background)]"
    >
      <m.div className="absolute inset-0 opacity-[0.03]" style={{ opacity }}>
        <GreenFieldMorphCanvas
          progress={progress}
          morphStart={0}
          morphEnd={1}
          particleCount={400}
          className="w-full h-full"
        />
      </m.div>

      <div className="relative mx-auto flex min-h-screen max-w-(--container-max) items-center px-(--container-padding) pt-20">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-8">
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

            <h1 className="font-heading text-[clamp(3rem,8vw,7rem)] font-black uppercase leading-[0.9] tracking-[-0.05em] text-[var(--foreground)]">
              {[
                { text: t.line1, delay: 0.1 },
                { text: t.line2, delay: 0.22, accent: true },
              ].map(({ text, delay, accent }) => (
                <m.span
                  key={text}
                  className={`block ${accent ? "text-[var(--accent)]" : ""}`}
                  initial={{ opacity: 0, y: 60, rotateX: 10 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
                >
                  {text}
                </m.span>
              ))}
            </h1>

            <m.p
              className="mt-12 max-w-md text-lg leading-relaxed text-[color-mix(in_oklch,var(--foreground)_60%,transparent)]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
            >
              {t.subtitle}
            </m.p>

            <m.a
              href="#contact"
              className="group mt-12 inline-flex items-center gap-3 font-mono text-sm font-black uppercase tracking-[0.2em] text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              {t.cta}
              <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </m.a>
          </div>

          <m.div
            className="relative hidden h-[55vh] overflow-visible lg:block"
            style={{ y: modelY }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroModel />
          </m.div>
        </div>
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
