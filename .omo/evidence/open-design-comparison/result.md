# Resultado — comparación Open Design

## Archivos tocados

- `.sisyphus/evidence/open-design-comparison/diagnosis-and-direction.md`
- `.sisyphus/evidence/open-design-comparison/result.md`
- `src/components/sections/hero-timeline.tsx`
- `src/components/sections/services.tsx`
- `src/components/sections/cta.tsx`

## Cambios realizados

- **Hero/top framing** (`hero-timeline.tsx`):
  - Añadido sistema de copy bilingüe para el framing superior.
  - Reforzada la primera pantalla con narrativa de “equipo web completo”: developers, fotografía, ciberseguridad, diseño y auditoría.
  - Añadidos chips de disciplinas, CTA secundario hacia proceso y placa editorial sobre preview revisable, riesgo técnico e iteración.
  - Mantenida la coreografía existente del hero y su transición hacia el proceso.

- **Sección intermedia / equipo** (`services.tsx`):
  - Reescrita como una “mesa de producción AFN” más premium/editorial.
  - Sustituida la lectura de grid SaaS claro por un bloque dark black/white/gray con lima como línea de decisión.
  - Reforzada la historia de equipo integrado: developers, fotografía, ciberseguridad y diseño como perfiles que reducen incertidumbre.
  - Añadido panel de señales: auditoría previa, preview temprana, iteración visible y reconstrucción si no sostiene marca.

- **CTA/cierre** (`cta.tsx`):
  - Convertido el cierre en una pieza negra de revisión editorial + técnica.
  - Copy enfocado en traer problema/contexto y salir con una ruta defendible.
  - CTA principal en lima con canales presentados como llamada, brief y contacto directo, sin fingir automatizaciones.

## Checks ejecutados

- `lsp_diagnostics` en:
  - `src/components/sections/hero-timeline.tsx` — sin diagnósticos.
  - `src/components/sections/services.tsx` — sin diagnósticos.
  - `src/components/sections/cta.tsx` — sin diagnósticos.
- `pnpm lint` — OK.
- `pnpm test` — OK, 1 archivo / 2 tests pasados.
- `pnpm build` — OK, compilación Next.js completada.

## Notas

- No se añadieron dependencias.
- No se editó `.opencode`.
- No se inventaron métricas, testimonios ni clientes.
- No se ejecutó `pnpm install` porque no hubo cambios en dependencias ni lockfile.
- `git status` / `git diff` no aplican dentro de esta copia sandbox porque `/tmp/opencode/afn-opendesign-sandbox` no es un repositorio git independiente.
