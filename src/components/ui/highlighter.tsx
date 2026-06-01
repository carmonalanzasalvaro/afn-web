"use client";

import * as React from "react";
import { annotate } from "rough-notation";

import { cn } from "@/lib/utils";

type Padding = number | [number, number] | [number, number, number, number];

function normalizePadding(padding: Padding): [number, number, number, number] {
  if (typeof padding === "number") {
    return [padding, padding, padding, padding];
  }

  if (padding.length === 2) {
    return [padding[0], padding[1], padding[0], padding[1]];
  }

  return padding;
}

interface HighlighterProps extends React.HTMLAttributes<HTMLSpanElement> {
  color?: string;
  action?: "highlight" | "underline" | "box" | "circle" | "strike-through" | "crossed-off";
  padding?: Padding;
  strokeWidth?: number;
  animationDuration?: number;
  iterations?: number;
}

export function Highlighter({
  children,
  className,
  color = "var(--color-accent)",
  action = "highlight",
  padding = 4,
  strokeWidth = 2,
  animationDuration = 400,
  iterations = 2,
  ...props
}: HighlighterProps) {
  const targetRef = React.useRef<HTMLSpanElement>(null);
  const annotationRef = React.useRef<ReturnType<typeof annotate> | null>(null);
  const [paddingTop, paddingRight, paddingBottom, paddingLeft] = normalizePadding(padding);

  React.useEffect(() => {
    const target = targetRef.current;
    if (!target) {
      return;
    }

    annotationRef.current?.remove();

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    annotationRef.current = annotate(target, {
      type: action,
      color,
      padding: [paddingTop, paddingRight, paddingBottom, paddingLeft],
      strokeWidth,
      iterations,
      animationDuration: reducedMotion ? 0 : animationDuration,
      multiline: true,
    });

    annotationRef.current.show();

    return () => {
      annotationRef.current?.remove();
      annotationRef.current = null;
    };
  }, [
    action,
    color,
    iterations,
    paddingBottom,
    paddingLeft,
    paddingRight,
    paddingTop,
    strokeWidth,
    animationDuration,
  ]);

  return (
    <span
      ref={targetRef}
      className={cn(
        "relative inline-flex items-center justify-start leading-tight text-inherit",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export default Highlighter;
