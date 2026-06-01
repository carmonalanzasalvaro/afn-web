'use client'

import { MeshGradient } from '@paper-design/shaders-react'

export function BackgroundPaperShaders({
  className = '',
  speed = 1,
  overlayOpacity = 0.42,
}: {
  className?: string
  speed?: number
  overlayOpacity?: number
}) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden bg-[var(--color-background)] ${className}`}>
      <MeshGradient
        className="absolute inset-0 h-full w-full"
        colors={['#fbfff7', '#dff8df', '#d8d1ed', '#AFD60D']}
        speed={speed}
      />

      {/* Lava el shader para mantener lectura clara sobre el fondo fluido. */}
      <div
        className="absolute inset-0 bg-[var(--color-background)]"
        style={{ opacity: overlayOpacity }}
      />

      <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-background)_0%,color-mix(in_oklch,var(--color-background)_82%,transparent)_44%,transparent_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(180deg,transparent_0%,var(--color-foreground)_100%)] opacity-[0.04]" />

      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[18%] left-[8%] h-56 w-56 animate-pulse rounded-full bg-[color-mix(in_oklch,var(--color-accent)_18%,transparent)] blur-3xl"
          style={{ animationDuration: `${3 / speed}s` }}
        />

        <div
          className="absolute bottom-[16%] right-[14%] h-44 w-44 animate-pulse rounded-full bg-white/55 blur-3xl"
          style={{ animationDuration: `${2 / speed}s`, animationDelay: '1s' }}
        />

        <div
          className="absolute top-[34%] right-[28%] h-32 w-32 animate-pulse rounded-full bg-[color-mix(in_oklch,var(--color-foreground)_8%,transparent)] blur-2xl"
          style={{ animationDuration: `${4 / speed}s`, animationDelay: '0.5s' }}
        />
      </div>
    </div>
  )
}
