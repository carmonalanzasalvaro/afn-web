"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

interface ContainerScrollProps {
  children: React.ReactNode;
  className?: string;
}

export function ContainerScroll({ children, className }: ContainerScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.72, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5], [18, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative flex items-center justify-center overflow-hidden",
        className
      )}
      style={{ perspective: "1200px" }}
    >
      <motion.div
        style={{
          scale,
          rotateX,
          opacity,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full max-w-5xl"
      >
        {/* Outer ambient glow / floating shadow */}
        <div className="pointer-events-none absolute -inset-8 rounded-[3rem] bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.18)_0%,transparent_70%)] blur-2xl" />

        {/* Tablet outer shell */}
        <div className="relative mx-auto w-full max-w-[900px]">
          {/* Device frame with metallic bezel effect */}
          <div
            className="relative rounded-[2rem] border-[5px] p-[10px]"
            style={{
              borderColor: "color-mix(in oklch, var(--foreground) 12%, var(--background))",
              background: "linear-gradient(145deg, color-mix(in oklch, var(--foreground) 8%, var(--background)), color-mix(in oklch, var(--foreground) 3%, var(--background)))",
              boxShadow: `
                0 48px 96px -24px rgba(0,0,0,0.35),
                0 24px 48px -16px rgba(0,0,0,0.25),
                0 8px 16px -8px rgba(0,0,0,0.2),
                inset 0 1px 0 rgba(255,255,255,0.06)
              `,
            }}
          >
            {/* Inner bezel rim */}
            <div
              className="relative overflow-hidden rounded-[calc(2rem-8px)]"
              style={{
                background: "var(--background)",
                boxShadow: "inset 0 2px 8px rgba(0,0,0,0.12), inset 0 0 0 1px rgba(0,0,0,0.08)",
              }}
            >
              {/* Landscape camera dot - centered, subtle */}
              <div className="absolute top-3 left-1/2 z-20 -translate-x-1/2">
                <div
                  className="h-[5px] w-[5px] rounded-full"
                  style={{
                    background: "color-mix(in oklch, var(--foreground) 25%, var(--border))",
                    boxShadow: "inset 0 1px 1px rgba(0,0,0,0.3), 0 0 0 1px rgba(0,0,0,0.06)",
                  }}
                />
              </div>

              {/* Screen content area */}
              <div className="aspect-[4/3] w-full">
                {children}
              </div>
            </div>
          </div>

          {/* Primary glass reflection - diagonal sweep */}
          <div
            className="pointer-events-none absolute inset-0 rounded-[2rem]"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.03) 25%, transparent 45%, transparent 60%, rgba(255,255,255,0.02) 80%, rgba(255,255,255,0.06) 100%)",
            }}
          />

          {/* Edge highlight - top rim light */}
          <div
            className="pointer-events-none absolute inset-x-[6px] top-[6px] h-[1px] rounded-full"
            style={{
              background: "linear-gradient(90deg, transparent 5%, rgba(255,255,255,0.12) 20%, rgba(255,255,255,0.18) 50%, rgba(255,255,255,0.12) 80%, transparent 95%)",
            }}
          />

          {/* Secondary reflection - subtle bottom-right sheen */}
          <div
            className="pointer-events-none absolute inset-0 rounded-[2rem]"
            style={{
              background: "radial-gradient(ellipse 80% 40% at 75% 100%, rgba(255,255,255,0.04) 0%, transparent 60%)",
            }}
          />

          {/* Ambient occlusion at bottom edge */}
          <div
            className="pointer-events-none absolute -bottom-2 left-[10%] right-[10%] h-8 rounded-[50%]"
            style={{
              background: "radial-gradient(ellipse at center, rgba(0,0,0,0.15) 0%, transparent 70%)",
              filter: "blur(12px)",
            }}
          />
        </div>
      </motion.div>
    </div>
  );
}
