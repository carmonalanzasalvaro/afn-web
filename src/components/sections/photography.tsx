"use client";

import { m } from "motion/react";
import Image from "next/image";
import { useState } from "react";

interface PhotographySectionProps {
  locale: "es" | "en";
}

const COPY = {
  es: {
    label: "Fotografía",
    title: "Fotos de producto propias",
    subtitle: "Si tu catálogo visual es pobre, antiguo o simplemente no existe, nuestro fotógrafo se encarga. Fotos adaptadas al estilo de tu web, de altísima calidad. Sin bancos de imágenes genéricos.",
    images: [
      { src: "/images/photography/FullSizeRender.jpeg", alt: "Sesión de producto en estudio", span: "col-span-2 row-span-2" },
      { src: "/images/photography/FullSizeRender (1).jpeg", alt: "Fotografía industrial", span: "col-span-1 row-span-1" },
      { src: "/images/photography/FullSizeRender (2).jpeg", alt: "Setup de iluminación", span: "col-span-1 row-span-1" },
      { src: "/images/photography/FullSizeRender (3).jpeg", alt: "Detalle de producto", span: "col-span-1 row-span-2" },
      { src: "/images/photography/IMG_7930.jpeg", alt: "Equipo fotográfico", span: "col-span-1 row-span-1" },
    ],
  },
  en: {
    label: "Photography",
    title: "Own product photography",
    subtitle: "If your visual catalog is poor, outdated or simply doesn't exist, our photographer takes care of it. Photos adapted to your web style, highest quality. No generic stock images.",
    images: [
      { src: "/images/photography/FullSizeRender.jpeg", alt: "Product photography session", span: "col-span-2 row-span-2" },
      { src: "/images/photography/FullSizeRender (1).jpeg", alt: "Industrial photography", span: "col-span-1 row-span-1" },
      { src: "/images/photography/FullSizeRender (2).jpeg", alt: "Lighting setup", span: "col-span-1 row-span-1" },
      { src: "/images/photography/FullSizeRender (3).jpeg", alt: "Product detail", span: "col-span-1 row-span-2" },
      { src: "/images/photography/IMG_7930.jpeg", alt: "Photography equipment", span: "col-span-1 row-span-1" },
    ],
  },
};

function PhotoCard({ image, index }: { image: typeof COPY["es"]["images"][0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const isEven = index % 2 === 0;

  return (
    <m.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-2xl ${image.span}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-full min-h-[250px] w-full overflow-hidden md:min-h-[300px]">
        <m.div
          className="absolute inset-0"
          animate={{ y: isHovered ? (isEven ? -8 : 8) : 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover transition-all duration-700"
            style={{
              transform: isHovered ? "scale(1.08)" : "scale(1)",
              filter: isHovered ? "brightness(1.05)" : "brightness(1)",
            }}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </m.div>
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent transition-opacity duration-500"
          style={{ opacity: isHovered ? 1 : 0.2 }}
        />
        <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
          <m.p
            className="font-mono text-xs font-black uppercase tracking-[0.2em] text-white/90"
            animate={{ y: isHovered ? 0 : 10, opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {image.alt}
          </m.p>
        </div>

        <m.div
          className="absolute inset-0 border-2 border-[var(--accent)]"
          style={{ borderRadius: "1rem" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </m.div>
  );
}

export function PhotographySection({ locale }: PhotographySectionProps) {
  const t = COPY[locale];

  return (
    <section id="photography" className="relative bg-[var(--secondary)] py-32 md:py-40">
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
          <h2 className="max-w-2xl font-heading text-[clamp(2rem,5vw,4rem)] font-black uppercase tracking-[-0.04em] text-[var(--foreground)]">
            {t.title}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[color-mix(in_oklch,var(--foreground)_60%,transparent)]">
            {t.subtitle}
          </p>
        </m.div>

        <div className="grid auto-rows-[250px] grid-cols-2 gap-4 md:auto-rows-[300px] md:grid-cols-3 md:gap-6">
          {t.images.map((img, i) => (
            <PhotoCard key={img.src} image={img} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
