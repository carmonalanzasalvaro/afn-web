"use client";

import { useState, useEffect } from "react";
import { m } from "motion/react";
import Image from "next/image";

interface NavbarProps {
  locale: "es" | "en";
}

const COPY = {
  es: {
    links: [
      { label: "Servicios", href: "#capabilities" },
      { label: "Trabajo", href: "#work" },
      { label: "Proceso", href: "#process" },
      { label: "Fotografía", href: "#photography" },
      { label: "Contacto", href: "#contact" },
    ],
    cta: "Hablemos",
  },
  en: {
    links: [
      { label: "Services", href: "#capabilities" },
      { label: "Work", href: "#work" },
      { label: "Process", href: "#process" },
      { label: "Photography", href: "#photography" },
      { label: "Contact", href: "#contact" },
    ],
    cta: "Let's talk",
  },
};

export function Navbar({ locale }: NavbarProps) {
  const t = COPY[locale];
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <m.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[var(--background)]/90 backdrop-blur-md border-b border-[var(--border)]"
            : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mx-auto flex h-16 max-w-(--container-max) items-center justify-between px-(--container-padding)">
          <a href="#" className="relative h-8 w-24">
            <Image
              src={scrolled ? "/images/logos/Logotipo_negro.svg" : "/images/logos/Logotipo_negro.svg"}
              alt="AFN"
              fill
              className="object-contain"
              priority
            />
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {t.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative font-mono text-xs font-black uppercase tracking-[0.2em] text-[color-mix(in_oklch,var(--foreground)_70%,transparent)] transition-colors hover:text-[var(--foreground)]"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[var(--accent)] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--foreground)] px-5 py-2.5 font-mono text-xs font-black uppercase tracking-[0.15em] text-[var(--background)] transition-transform hover:scale-105"
            >
              {t.cta}
            </a>
          </div>

          <button
            className="flex flex-col gap-1.5 md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <span className={`h-px w-6 bg-[var(--foreground)] transition-transform ${mobileOpen ? "translate-y-[5px] rotate-45" : ""}`} />
            <span className={`h-px w-6 bg-[var(--foreground)] transition-opacity ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`h-px w-6 bg-[var(--foreground)] transition-transform ${mobileOpen ? "-translate-y-[5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </m.header>

      {mobileOpen && (
        <m.div
          className="fixed inset-0 top-16 z-40 bg-[var(--background)] px-(--container-padding) py-8 md:hidden"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
        >
          <nav className="flex flex-col gap-6">
            {t.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-heading text-2xl font-black uppercase tracking-[-0.02em] text-[var(--foreground)]"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-[var(--foreground)] px-6 py-3 font-mono text-sm font-black uppercase tracking-[0.15em] text-[var(--background)]"
              onClick={() => setMobileOpen(false)}
            >
              {t.cta}
            </a>
          </nav>
        </m.div>
      )}
    </>
  );
}
