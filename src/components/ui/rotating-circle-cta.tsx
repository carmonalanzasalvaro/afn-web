"use client";

import * as React from "react";
import { m, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

type RotatingCircleCtaProps = {
  text: string;
  iconColor?: string;
  baseColor?: string;
  hoverColor?: string;
  size?: number;
  innerSize?: number;
  href: string;
  target?: React.HTMLAttributeAnchorTarget;
  rel?: string;
  className?: string;
};

const ArrowIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 14 15"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    width={14}
    height={15}
    aria-hidden="true"
  >
    <path
      d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
      fill="currentColor"
    />
  </svg>
);

export function RotatingCircleCta({
  text,
  iconColor = "#000",
  baseColor = "#000",
  hoverColor = "var(--color-accent)",
  size = 100,
  innerSize = 40,
  className,
  href,
  target,
  rel,
}: RotatingCircleCtaProps) {
  const [isHovered, setIsHovered] = React.useState(false);
  const [isPressed, setIsPressed] = React.useState(false);
  const reduceMotion = useReducedMotion() ?? false;
  const letters = React.useMemo(() => [...text], [text]);
  const step = 360 / Math.max(letters.length, 1);
  const label = text.toUpperCase();
  const spinEnabled = !reduceMotion;

  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseOut={() => setIsPressed(false)}
      onTouchStart={() => setIsPressed(true)}
      onTouchEnd={() => setIsPressed(false)}
      onTouchCancel={() => setIsPressed(false)}
      className={cn(
        "relative font-heading focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--color-ring)]",
        className,
      )}
      target={target}
      rel={rel}
      style={{
        cursor: "pointer",
        border: "none",
        background: isHovered ? hoverColor : baseColor,
        color: isHovered ? iconColor : "#fff",
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: "9999px",
        overflow: "hidden",
        display: "grid",
        placeContent: "center",
        transition: "background 300ms, transform 200ms, color 300ms",
        textDecoration: "none",
        fontWeight: 600,
        transform: `
          ${isHovered ? "scale(1.05)" : "scale(1)"}
          ${isPressed ? "scale(0.98)" : ""}
        `,
        userSelect: "none",
      }}
    >
      <m.div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ pointerEvents: "none" }}
        animate={spinEnabled ? { rotate: 360 } : { rotate: 0 }}
        transition={
          spinEnabled
            ? {
                duration: 8,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
                repeatType: "loop",
              }
            : { duration: 0 }
        }
      >
        {letters.map((char, index) => (
          <span
            key={`${char}-${index}`}
            style={{
              position: "absolute",
              inset: 0,
              transformOrigin: "50% 50%",
              transform: `rotate(${step * index}deg) translateY(-38px) rotate(${-step * index}deg)`,
              textAlign: "center",
              width: "100%",
              height: "100%",
              display: "grid",
              placeItems: "center",
              fontSize: "15px",
            }}
          >
            <span style={{ transform: "translateY(-2px)" }}>{char}</span>
          </span>
        ))}
      </m.div>

      <div
        aria-hidden="true"
        style={{
          position: "relative",
          width: `${innerSize}px`,
          height: `${innerSize}px`,
          overflow: "hidden",
          borderRadius: "9999px",
          background: "#fff",
          color: iconColor,
          display: "grid",
          placeItems: "center",
          zIndex: 1,
        }}
      >
        <m.div
          aria-hidden="true"
          style={{
            position: "absolute",
            transform: isHovered ? "translate(150%, -150%)" : undefined,
            transition: "transform 0.3s ease-in-out",
          }}
        >
          <ArrowIcon />
        </m.div>

        <m.div
          aria-hidden="true"
          style={{
            position: "absolute",
            transform: isHovered ? "translate(0, 0)" : "translate(-150%, 150%)",
            transition: `transform ${spinEnabled ? 0.3 : 0}s ease-in-out ${isHovered ? 0.1 : 0}s`,
          }}
        >
          <ArrowIcon />
        </m.div>
      </div>
    </a>
  );
}
