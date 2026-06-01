"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  baseOpacity: number;
  mass: number;
  id: number;
  glowMultiplier?: number;
  glowVelocity?: number;
}

interface FloatingParticlesBackgroundProps {
  particleCount?: number;
  particleSize?: number;
  particleOpacity?: number;
  glowIntensity?: number;
  movementSpeed?: number;
  mouseInfluence?: number;
  backgroundColor?: string;
  particleColor?: string;
  mouseGravity?: "none" | "attract" | "repel";
  gravityStrength?: number;
  glowAnimation?: "instant" | "ease" | "spring";
  particleInteraction?: boolean;
  interactionType?: "bounce" | "merge";
  className?: string;
  style?: CSSProperties;
}

export function FloatingParticlesBackground({
  particleCount = 50,
  particleSize = 2,
  particleOpacity = 0.6,
  glowIntensity = 10,
  movementSpeed = 0.5,
  mouseInfluence = 100,
  backgroundColor = "#000000",
  particleColor = "#ffffff",
  mouseGravity = "none",
  gravityStrength = 50,
  glowAnimation = "ease",
  particleInteraction = false,
  interactionType = "bounce",
  className,
  style,
}: FloatingParticlesBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | undefined>(undefined);
  const mouseRef = useRef({ x: 0, y: 0 });
  const particlesRef = useRef<Particle[]>([]);
  const [canvasSize, setCanvasSize] = useState({ width: 800, height: 600 });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const colorProbeRef = useRef<HTMLSpanElement | null>(null);

  const initializeParticles = useCallback(
    (width: number, height: number) =>
      Array.from({ length: particleCount }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * movementSpeed,
        vy: (Math.random() - 0.5) * movementSpeed,
        size: Math.random() * particleSize + 1,
        opacity: particleOpacity,
        baseOpacity: particleOpacity,
        mass: Math.random() * 0.5 + 0.5,
        id: index,
      })),
    [particleCount, particleSize, particleOpacity, movementSpeed]
  );

  const redistributeParticles = useCallback((width: number, height: number) => {
    particlesRef.current.forEach((particle) => {
      particle.x = Math.random() * width;
      particle.y = Math.random() * height;
    });
  }, []);

  const updateParticles = useCallback(
    (canvas: HTMLCanvasElement) => {
      const rect = canvas.getBoundingClientRect();
      const mouse = mouseRef.current;

      particlesRef.current.forEach((particle, index) => {
        const dx = mouse.x - particle.x;
        const dy = mouse.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouseInfluence && distance > 0) {
          const force = (mouseInfluence - distance) / mouseInfluence;
          const normalizedDx = dx / distance;
          const normalizedDy = dy / distance;
          const gravityForce = force * (gravityStrength * 0.001);

          if (mouseGravity === "attract") {
            particle.vx += normalizedDx * gravityForce;
            particle.vy += normalizedDy * gravityForce;
          } else if (mouseGravity === "repel") {
            particle.vx -= normalizedDx * gravityForce;
            particle.vy -= normalizedDy * gravityForce;
          }

          particle.opacity = Math.min(1, particle.baseOpacity + force * 0.4);

          const targetGlow = 1 + force * 2;
          const currentGlow = particle.glowMultiplier || 1;

          if (glowAnimation === "instant") {
            particle.glowMultiplier = targetGlow;
          } else if (glowAnimation === "ease") {
            const easeSpeed = 0.15;
            particle.glowMultiplier = currentGlow + (targetGlow - currentGlow) * easeSpeed;
          } else if (glowAnimation === "spring") {
            const springForce = (targetGlow - currentGlow) * 0.2;
            const damping = 0.85;
            particle.glowVelocity = (particle.glowVelocity || 0) * damping + springForce;
            particle.glowMultiplier = currentGlow + particle.glowVelocity;
          }
        } else {
          particle.opacity = Math.max(particle.baseOpacity * 0.3, particle.opacity - 0.02);

          const targetGlow = 1;
          const currentGlow = particle.glowMultiplier || 1;

          if (glowAnimation === "instant") {
            particle.glowMultiplier = targetGlow;
          } else if (glowAnimation === "ease") {
            const easeSpeed = 0.08;
            particle.glowMultiplier = Math.max(1, currentGlow + (targetGlow - currentGlow) * easeSpeed);
          } else if (glowAnimation === "spring") {
            const springForce = (targetGlow - currentGlow) * 0.15;
            const damping = 0.9;
            particle.glowVelocity = (particle.glowVelocity || 0) * damping + springForce;
            particle.glowMultiplier = Math.max(1, currentGlow + particle.glowVelocity);
          }
        }

        if (particleInteraction) {
          for (let j = index + 1; j < particlesRef.current.length; j += 1) {
            const other = particlesRef.current[j];
            const otherDx = other.x - particle.x;
            const otherDy = other.y - particle.y;
            const otherDistance = Math.sqrt(otherDx * otherDx + otherDy * otherDy);
            const minDistance = particle.size + other.size + 5;

            if (otherDistance < minDistance && otherDistance > 0) {
              if (interactionType === "bounce") {
                const normalX = otherDx / otherDistance;
                const normalY = otherDy / otherDistance;
                const relativeVx = particle.vx - other.vx;
                const relativeVy = particle.vy - other.vy;
                const speed = relativeVx * normalX + relativeVy * normalY;

                if (speed >= 0) {
                  const impulse = (2 * speed) / (particle.mass + other.mass);
                  particle.vx -= impulse * other.mass * normalX;
                  particle.vy -= impulse * other.mass * normalY;
                  other.vx += impulse * particle.mass * normalX;
                  other.vy += impulse * particle.mass * normalY;

                  const overlap = minDistance - otherDistance;
                  const separationX = normalX * overlap * 0.5;
                  const separationY = normalY * overlap * 0.5;
                  particle.x -= separationX;
                  particle.y -= separationY;
                  other.x += separationX;
                  other.y += separationY;
                }
              } else if (interactionType === "merge") {
                const mergeForce = (minDistance - otherDistance) / minDistance;
                particle.glowMultiplier = (particle.glowMultiplier || 1) + mergeForce * 0.5;
                other.glowMultiplier = (other.glowMultiplier || 1) + mergeForce * 0.5;

                const attractForce = mergeForce * 0.01;
                particle.vx += otherDx * attractForce;
                particle.vy += otherDy * attractForce;
                other.vx -= otherDx * attractForce;
                other.vy -= otherDy * attractForce;
              }
            }
          }
        }

        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vx += (Math.random() - 0.5) * 0.001;
        particle.vy += (Math.random() - 0.5) * 0.001;
        particle.vx *= 0.999;
        particle.vy *= 0.999;

        if (particle.x < 0) particle.x = rect.width;
        if (particle.x > rect.width) particle.x = 0;
        if (particle.y < 0) particle.y = rect.height;
        if (particle.y > rect.height) particle.y = 0;
      });
    },
    [mouseInfluence, mouseGravity, gravityStrength, glowAnimation, particleInteraction, interactionType]
  );

  const drawParticles = useCallback(
    (ctx: CanvasRenderingContext2D) => {
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

      const resolvedParticleColor = colorProbeRef.current ? getComputedStyle(colorProbeRef.current).color : particleColor;

      particlesRef.current.forEach((particle) => {
        ctx.save();

        const currentGlowMultiplier = particle.glowMultiplier || 1;
        ctx.shadowColor = resolvedParticleColor;
        ctx.shadowBlur = glowIntensity * currentGlowMultiplier * 2;
        ctx.globalAlpha = particle.opacity;
        ctx.fillStyle = resolvedParticleColor;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    },
    [particleColor, glowIntensity]
  );

  const handleMouseMove = useCallback((event: MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    mouseRef.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }, []);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const newWidth = rect.width;
    const newHeight = rect.height;

    canvas.width = newWidth;
    canvas.height = newHeight;
    setCanvasSize({ width: newWidth, height: newHeight });

    if (particlesRef.current.length > 0) {
      redistributeParticles(newWidth, newHeight);
    }
  }, [redistributeParticles]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    particlesRef.current = initializeParticles(canvas.width || canvasSize.width, canvas.height || canvasSize.height);
  }, [particleCount, initializeParticles, canvasSize]);

  useEffect(() => {
    particlesRef.current.forEach((particle) => {
      particle.baseOpacity = particleOpacity;
      particle.opacity = particleOpacity;

      const currentSpeed = Math.sqrt(particle.vx * particle.vx + particle.vy * particle.vy);
      if (currentSpeed > 0) {
        const ratio = movementSpeed / currentSpeed;
        particle.vx *= ratio;
        particle.vy *= ratio;
      }
    });
  }, [particleOpacity, movementSpeed]);

  useEffect(() => {
    resizeCanvas();

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", resizeCanvas);

    let resizeObserver: ResizeObserver | undefined;
    if (containerRef.current && typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        resizeCanvas();
      });
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [handleMouseMove, resizeCanvas]);

  useEffect(() => {
    const animateFrame = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      updateParticles(canvas);
      drawParticles(ctx);
      animationRef.current = window.requestAnimationFrame(animateFrame);
    };

    animateFrame();

    return () => {
      if (animationRef.current) {
        window.cancelAnimationFrame(animationRef.current);
      }
    };
  }, [updateParticles, drawParticles]);

  return (
    <div ref={containerRef} className={className} style={{ width: "100%", height: "100%", backgroundColor, position: "relative", overflow: "hidden", ...style }}>
      <canvas ref={canvasRef} style={{ width: "100%", height: "100%", display: "block" }} aria-hidden="true" />
      <span ref={colorProbeRef} aria-hidden="true" style={{ position: "absolute", width: 0, height: 0, opacity: 0, pointerEvents: "none", color: particleColor }} />
    </div>
  );
}
