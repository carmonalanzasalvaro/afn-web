"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

interface ContainerScrollProps {
  children: React.ReactNode;
  className?: string;
}

/* ─── Realistic iPad Pro 12.9" frame ─── */
const IPAD_ALUMINUM = "#b8b8b8";
const IPAD_ALUMINUM_DARK = "#9a9a9a";
const IPAD_ALUMINUM_LIGHT = "#d4d4d4";
const BEZEL_WIDTH = "14px";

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
      <m.div
        style={{
          scale,
          rotateX,
          opacity,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full max-w-5xl"
      >
        {/* ─── Floating shadow beneath the device ─── */}
        <div 
          className="pointer-events-none absolute -bottom-4 left-[5%] right-[5%] h-12 rounded-[50%]"
          style={{
            background: "radial-gradient(ellipse at center, rgba(0,0,0,0.25) 0%, transparent 70%)",
            filter: "blur(20px)",
          }}
        />

        {/* ─── Device outer shell (aluminum body) ─── */}
        <div className="relative mx-auto w-full max-w-[900px]">
          {/* Power button (top-right edge) */}
          <div 
            className="absolute -top-[2px] right-[12%] z-10 h-[3px] w-8 rounded-full"
            style={{ background: IPAD_ALUMINUM_DARK }}
          />
          
          {/* Volume buttons (left edge) */}
          <div 
            className="absolute top-[18%] -left-[2px] z-10 h-10 w-[3px] rounded-full"
            style={{ background: IPAD_ALUMINUM_DARK }}
          />
          <div 
            className="absolute top-[28%] -left-[2px] z-10 h-10 w-[3px] rounded-full"
            style={{ background: IPAD_ALUMINUM_DARK }}
          />

          {/* Main aluminum frame */}
          <div
            className="relative overflow-hidden"
            style={{
              borderRadius: "2.25rem",
              padding: BEZEL_WIDTH,
              background: `linear-gradient(145deg, ${IPAD_ALUMINUM_LIGHT}, ${IPAD_ALUMINUM}, ${IPAD_ALUMINUM_DARK})`,
              boxShadow: `
                inset 0 1px 2px rgba(255,255,255,0.5),
                inset 0 -1px 2px rgba(0,0,0,0.1),
                0 32px 64px -16px rgba(0,0,0,0.4),
                0 16px 32px -8px rgba(0,0,0,0.3)
              `,
            }}
          >
            {/* Subtle edge chamfer highlight */}
            <div 
              className="pointer-events-none absolute inset-0 rounded-[2.25rem]"
              style={{
                border: "1px solid rgba(255,255,255,0.3)",
                borderBottomColor: "rgba(0,0,0,0.1)",
              }}
            />

            {/* ─── Black bezel ─── */}
            <div
              className="relative overflow-hidden"
              style={{
                borderRadius: "1.75rem",
                background: "#0a0a0a",
                padding: "2px",
                boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05)",
              }}
            >
              {/* Front camera (landscape, centered) */}
              <div className="absolute top-2 left-1/2 z-30 -translate-x-1/2">
                <div
                  className="flex items-center justify-center rounded-full"
                  style={{
                    width: "10px",
                    height: "10px",
                    background: "#1a1a1a",
                    boxShadow: "inset 0 1px 2px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.08)",
                  }}
                >
                  {/* Lens */}
                  <div 
                    className="rounded-full"
                    style={{
                      width: "4px",
                      height: "4px",
                      background: "radial-gradient(circle at 30% 30%, #2a2a4a, #0a0a1a)",
                    }}
                  />
                </div>
              </div>

              {/* Screen content */}
              <div 
                className="relative aspect-[4/3] w-full overflow-hidden"
                style={{ borderRadius: "1.6rem" }}
              >
                {children}
              </div>
            </div>
          </div>

          {/* ─── Screen reflections ─── */}
          {/* Primary diagonal glass reflection */}
          <div
            className="pointer-events-none absolute inset-0 rounded-[2.25rem]"
            style={{
              background: `
                linear-gradient(
                  135deg,
                  rgba(255,255,255,0.12) 0%,
                  rgba(255,255,255,0.04) 20%,
                  transparent 40%,
                  transparent 55%,
                  rgba(255,255,255,0.03) 75%,
                  rgba(255,255,255,0.08) 100%
                )
              `,
            }}
          />

          {/* Top edge rim light */}
          <div
            className="pointer-events-none absolute inset-x-[14px] top-[14px] h-[1px]"
            style={{
              background: "linear-gradient(90deg, transparent 5%, rgba(255,255,255,0.25) 20%, rgba(255,255,255,0.35) 50%, rgba(255,255,255,0.25) 80%, transparent 95%)",
            }}
          />

          {/* Bottom-right sheen */}
          <div
            className="pointer-events-none absolute inset-0 rounded-[2.25rem]"
            style={{
              background: "radial-gradient(ellipse 70% 35% at 80% 95%, rgba(255,255,255,0.06) 0%, transparent 60%)",
            }}
          />

          {/* Ambient occlusion at bottom */}
          <div
            className="pointer-events-none absolute -bottom-3 left-[8%] right-[8%] h-6 rounded-[50%]"
            style={{
              background: "radial-gradient(ellipse at center, rgba(0,0,0,0.2) 0%, transparent 70%)",
              filter: "blur(10px)",
            }}
          />
        </div>
      </m.div>
    </div>
  );
}
