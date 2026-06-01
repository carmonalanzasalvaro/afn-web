"use client";

import { useCallback, useEffect, useRef } from "react";
import type { CSSProperties, RefObject } from "react";
import type { MotionValue } from "motion/react";

interface GreenFieldParticle {
  sourceX: number;
  sourceY: number;
  targetX: number;
  targetY: number;
  galaxyAngle: number;
  galaxyRadius: number;
  galaxyDepth: number;
  galaxyTilt: number;
  size: number;
  tone: number;
  delay: number;
  convergenceDelay: number;
  spin: number;
  jitter: number;
  compactAngle: number;
  compactRadius: number;
}

interface GreenFieldMorphCanvasProps {
  progress: MotionValue<number>;
  morphStart: number;
  morphEnd: number;
  condensationStart?: number;
  condensationEnd?: number;
  centroidTargetXPercent?: number;
  centroidTargetYPercent?: number;
  particleCount?: number;
  className?: string;
  style?: CSSProperties;
}

interface CanvasSize {
  width: number;
  height: number;
  dpr: number;
}

interface FieldPalette {
  accent: string;
  lime: string;
  olive: string;
  offWhite: string;
}

const FIELD_SEED = 0xafd60d;
const DEFAULT_PARTICLE_COUNT = 960;
const SPIRAL_ARM_COUNT = 3;
const ORBITAL_TILT = -0.24;
const GALAXY_LOCK_START = 0.18;
const GALAXY_LOCK_END = 0.7;
const ORBITAL_X_DEPTH = 1.22;
const ORBITAL_Y_DEPTH = 0.28;
const CONDENSED_CORE_MIN = 0.0055;
const CONDENSED_CORE_MAX = 0.021;

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function lerp(start: number, end: number, progress: number) {
  return start + (end - start) * progress;
}

function easeInOutCubic(value: number) {
  return value < 0.5 ? 4 * value * value * value : 1 - (-2 * value + 2) ** 3 / 2;
}

function easeOutQuint(value: number) {
  return 1 - (1 - value) ** 5;
}

function createSeededRandom(seed: number) {
  let state = seed >>> 0;

  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function readProbeColor(probe: RefObject<HTMLSpanElement | null>, fallback: string) {
  if (!probe.current) return fallback;
  return getComputedStyle(probe.current).color || fallback;
}

function createParticles(count: number, width: number, height: number) {
  const random = createSeededRandom(FIELD_SEED + Math.round(width) * 17 + Math.round(height) * 31 + count);
  const centerX = width * 0.5;
  const centerY = height * 0.5;
  const radiusBase = Math.min(width, height) * 0.46;
  const particles: GreenFieldParticle[] = [];

  for (let index = 0; index < count; index += 1) {
    const sourceBand = random();
    const sourceX = width * random();
    const sourceY = height * (0.1 + 0.8 * sourceBand) + Math.sin(sourceX * 0.015) * height * 0.035;
    const arm = index % SPIRAL_ARM_COUNT;
    const armRank = Math.floor(index / SPIRAL_ARM_COUNT);
    const armCapacity = Math.ceil(count / SPIRAL_ARM_COUNT);
    const radialProgress = ((armRank + random() * 0.18) / armCapacity) ** 0.68;
    const innerCluster = random() < 0.18;
    const orbitProgress = innerCluster ? random() ** 1.8 * 0.24 : radialProgress;
    const armDominance = arm === 2 ? 0.9 : 1;
    const armPhase = (arm / SPIRAL_ARM_COUNT) * Math.PI * 2 + (arm === 2 ? 0.12 : -0.04);
    const armSpread = (random() - 0.5) * (0.018 + orbitProgress * 0.046);
    const radius = radiusBase * (0.055 + orbitProgress * 0.945) * (0.985 + random() * 0.03);
    const angle = armPhase + orbitProgress * Math.PI * 4.45 + armSpread + Math.sin(orbitProgress * Math.PI * 2.8 + arm) * 0.025;
    const galaxyDepth = (0.76 + random() * 0.34 + (1 - orbitProgress) * 0.16) * armDominance;
    const flattenedX = Math.cos(angle) * radius * (ORBITAL_X_DEPTH + galaxyDepth * 0.1);
    const flattenedY = Math.sin(angle) * radius * (ORBITAL_Y_DEPTH + galaxyDepth * 0.07);
    const galaxyTilt = ORBITAL_TILT + orbitProgress * 0.1;
    const targetX = centerX + flattenedX * Math.cos(galaxyTilt) - flattenedY * Math.sin(galaxyTilt);
    const targetY = centerY + flattenedX * Math.sin(galaxyTilt) + flattenedY * Math.cos(galaxyTilt);
    const tone = clamp01(random() * 0.7 + orbitProgress * 0.14 + (innerCluster ? 0.18 : arm === 2 ? -0.02 : 0.08));

    particles.push({
      sourceX,
      sourceY,
      targetX,
      targetY,
      galaxyAngle: angle,
      galaxyRadius: radius,
      galaxyDepth,
      galaxyTilt,
      size: 0.82 + random() * 2.35,
      tone,
      delay: random() * 0.2,
      convergenceDelay: orbitProgress * 0.16 + random() * 0.1,
      spin: (random() - 0.5) * 26,
      jitter: random() * Math.PI * 2,
      compactAngle: random() * Math.PI * 2,
      compactRadius: random() ** 1.48,
    });
  }

  return particles;
}

export function GreenFieldMorphCanvas({
  progress,
  morphStart,
  morphEnd,
  condensationStart = morphEnd,
  condensationEnd = 0.78,
  centroidTargetXPercent = 50,
  centroidTargetYPercent = 50,
  particleCount = DEFAULT_PARTICLE_COUNT,
  className,
  style,
}: GreenFieldMorphCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<GreenFieldParticle[]>([]);
  const sizeRef = useRef<CanvasSize>({ width: 0, height: 0, dpr: 1 });
  const frameRef = useRef<number | undefined>(undefined);
  const accentProbeRef = useRef<HTMLSpanElement | null>(null);
  const limeProbeRef = useRef<HTMLSpanElement | null>(null);
  const oliveProbeRef = useRef<HTMLSpanElement | null>(null);
  const offWhiteProbeRef = useRef<HTMLSpanElement | null>(null);

  const resolvePalette = useCallback(
    (): FieldPalette => ({
      accent: readProbeColor(accentProbeRef, "#afd60d"),
      lime: readProbeColor(limeProbeRef, "#d7f25a"),
      olive: readProbeColor(oliveProbeRef, "#6d7f12"),
      offWhite: readProbeColor(offWhiteProbeRef, "#f7f7f2"),
    }),
    []
  );

  const draw = useCallback(
    (latestProgress: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      const { width, height, dpr } = sizeRef.current;

      if (!canvas || !ctx || width <= 0 || height <= 0) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      if (latestProgress <= morphStart) return;

      const morphRange = Math.max(0.001, morphEnd - morphStart);
      const condensationRange = Math.max(0.001, condensationEnd - condensationStart);
      const morphProgress = clamp01((latestProgress - morphStart) / morphRange);
      const condensationProgress = clamp01((latestProgress - condensationStart) / condensationRange);
      const condensationEase = easeInOutCubic(condensationProgress);
      const condensationPull = easeOutQuint(condensationProgress);
      const galaxyLock = easeInOutCubic(clamp01((morphProgress - GALAXY_LOCK_START) / (GALAXY_LOCK_END - GALAXY_LOCK_START)));
      const visibility = clamp01((latestProgress - morphStart) / 0.028) * (1 - clamp01((latestProgress - (condensationEnd + 0.012)) / 0.05));
      if (visibility <= 0) return;

      const palette = resolvePalette();
      const fieldStrength = (1 - galaxyLock) * (1 - condensationProgress * 0.86);
      const centerX = width * 0.5;
      const centerY = height * 0.5;
      const centroidX = lerp(centerX, width * (centroidTargetXPercent / 100), condensationEase);
      const centroidY = lerp(centerY, height * (centroidTargetYPercent / 100), condensationEase);
      const shortestSide = Math.min(width, height);
      const glowRadius = shortestSide * lerp(lerp(0.48, 0.3, galaxyLock), 0.056, condensationPull);
      const glow = ctx.createRadialGradient(centroidX, centroidY, 0, centroidX, centroidY, glowRadius);

      glow.addColorStop(0, palette.lime);
      glow.addColorStop(0.42, palette.accent);
      glow.addColorStop(1, "rgba(255,255,255,0)");
      ctx.globalAlpha = visibility * (0.08 + fieldStrength * 0.13 + condensationProgress * 0.05);
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 1;

      for (const particle of particlesRef.current) {
        const localProgress = clamp01((morphProgress - particle.delay) / (1 - particle.delay * 0.72));
        const easedProgress = easeInOutCubic(localProgress);
        const localCondensation = clamp01((condensationProgress - particle.convergenceDelay * 0.18) / (1 - particle.convergenceDelay * 0.18));
        const localCondensationEase = easeOutQuint(localCondensation);
        const orbitPull =
          Math.sin(particle.jitter + morphProgress * Math.PI * 1.2) *
          particle.spin *
          (0.16 + easedProgress * 0.42) *
          lerp(1, 0.08, localCondensationEase) *
          (1 - galaxyLock * 0.66);
        const fieldX = lerp(particle.sourceX, particle.targetX, easedProgress) + Math.cos(particle.jitter) * orbitPull;
        const fieldY = lerp(particle.sourceY, particle.targetY, easedProgress) + Math.sin(particle.jitter) * orbitPull * 0.34;
        const orbitalAngle =
          particle.galaxyAngle +
          morphProgress * 0.16 +
          Math.sin(particle.jitter + morphProgress * Math.PI * 2) * 0.018;
        const orbitalRadius = particle.galaxyRadius * (1 + Math.sin(particle.jitter + morphProgress * Math.PI * 1.7) * 0.012 * (1 - condensationProgress));
        const orbitalX = Math.cos(orbitalAngle) * orbitalRadius * (ORBITAL_X_DEPTH + particle.galaxyDepth * 0.1);
        const orbitalY = Math.sin(orbitalAngle) * orbitalRadius * (ORBITAL_Y_DEPTH + particle.galaxyDepth * 0.07);
        const orbitX = centerX + orbitalX * Math.cos(particle.galaxyTilt) - orbitalY * Math.sin(particle.galaxyTilt);
        const orbitY = centerY + orbitalX * Math.sin(particle.galaxyTilt) + orbitalY * Math.cos(particle.galaxyTilt);
        const galaxyX = lerp(fieldX, orbitX, galaxyLock);
        const galaxyY = lerp(fieldY, orbitY, galaxyLock);
        const compactRadius = shortestSide * (CONDENSED_CORE_MIN + particle.compactRadius * CONDENSED_CORE_MAX);
        const compactAngle = particle.compactAngle + condensationProgress * Math.PI * (1.1 + particle.galaxyDepth * 0.28);
        const compactX = centroidX + Math.cos(compactAngle) * compactRadius * 1.1;
        const compactY = centroidY + Math.sin(compactAngle) * compactRadius * 0.78;
        const x = lerp(galaxyX, compactX, localCondensationEase);
        const y = lerp(galaxyY, compactY, localCondensationEase);
        const finalFocus = 1 - particle.compactRadius;
        const finalParticleFade = lerp(1, 0.14 + finalFocus * 0.46, localCondensationEase);
        const size = particle.size * lerp(0.72, 1.18, easedProgress) * lerp(1, 0.42 + particle.tone * 0.14, localCondensationEase);
        const alpha =
          visibility *
          (0.08 + easedProgress * 0.7 + fieldStrength * 0.12 + condensationProgress * 0.08) *
          (0.56 + particle.tone * 0.44) *
          finalParticleFade;
        const toneColor = particle.tone > 0.78 ? palette.offWhite : particle.tone > 0.48 ? palette.lime : particle.tone > 0.18 ? palette.accent : palette.olive;

        ctx.globalAlpha = Math.min(0.88, alpha);
        ctx.fillStyle = toneColor;
        ctx.shadowColor = toneColor;
        ctx.shadowBlur = lerp(4 + easedProgress * 9, 1.8 + particle.tone * 3.2, localCondensationEase);
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();

        if (easedProgress > 0.34 && particle.tone > 0.66 && condensationProgress < 0.5) {
          ctx.globalAlpha = alpha * 0.34 * (1 - condensationProgress * 1.8);
          ctx.lineWidth = Math.max(0.6, size * 0.38);
          ctx.strokeStyle = toneColor;
          ctx.beginPath();
          ctx.moveTo(x - Math.cos(orbitalAngle) * size * 3.2, y - Math.sin(orbitalAngle) * size);
          ctx.lineTo(x + Math.cos(orbitalAngle) * size * 3.2, y + Math.sin(orbitalAngle) * size);
          ctx.stroke();
        }
      }

      if (condensationProgress > 0.22) {
        const coreRadius = shortestSide * lerp(0.052, 0.022, condensationPull);
        const core = ctx.createRadialGradient(centroidX, centroidY, 0, centroidX, centroidY, coreRadius);

        core.addColorStop(0, palette.offWhite);
        core.addColorStop(0.32, palette.lime);
        core.addColorStop(0.68, palette.accent);
        core.addColorStop(1, "rgba(255,255,255,0)");
        ctx.globalAlpha = visibility * condensationProgress * 0.3;
        ctx.fillStyle = core;
        ctx.shadowColor = palette.accent;
        ctx.shadowBlur = lerp(14, 8, condensationPull);
        ctx.beginPath();
        ctx.arc(centroidX, centroidY, coreRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = visibility * condensationProgress * 0.2;
        ctx.lineWidth = Math.max(1, shortestSide * 0.0012);
        ctx.strokeStyle = palette.lime;
        ctx.beginPath();
        ctx.arc(centroidX, centroidY, shortestSide * lerp(0.032, 0.019, condensationPull), 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
    },
    [centroidTargetXPercent, centroidTargetYPercent, condensationEnd, condensationStart, morphEnd, morphStart, resolvePalette]
  );

  const scheduleDraw = useCallback(
    (latestProgress = progress.get()) => {
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }

      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = undefined;
        draw(latestProgress);
      });
    },
    [draw, progress]
  );

  const resizeCanvas = useCallback(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const rect = container.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    sizeRef.current = { width, height, dpr };
    particlesRef.current = createParticles(particleCount, width, height);
    scheduleDraw();
  }, [particleCount, scheduleDraw]);

  useEffect(() => {
    resizeCanvas();

    const unsubscribe = progress.on("change", scheduleDraw);
    let resizeObserver: ResizeObserver | undefined;

    if (containerRef.current && typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(resizeCanvas);
      resizeObserver.observe(containerRef.current);
    }

    window.addEventListener("resize", resizeCanvas);

    return () => {
      unsubscribe();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resizeCanvas);
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    };
  }, [progress, resizeCanvas, scheduleDraw]);

  return (
    <div ref={containerRef} aria-hidden="true" className={className} style={style}>
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
      <span ref={accentProbeRef} aria-hidden="true" className="pointer-events-none absolute size-0 opacity-0" style={{ color: "var(--color-accent)" }} />
      <span ref={limeProbeRef} aria-hidden="true" className="pointer-events-none absolute size-0 opacity-0" style={{ color: "color-mix(in oklch, var(--color-accent) 96%, white 4%)" }} />
      <span ref={oliveProbeRef} aria-hidden="true" className="pointer-events-none absolute size-0 opacity-0" style={{ color: "color-mix(in oklch, var(--color-accent) 68%, var(--color-accent-foreground) 32%)" }} />
      <span ref={offWhiteProbeRef} aria-hidden="true" className="pointer-events-none absolute size-0 opacity-0" style={{ color: "color-mix(in oklch, var(--color-background) 92%, white 8%)" }} />
    </div>
  );
}
