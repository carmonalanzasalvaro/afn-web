# AFN Landing Wow Redesign — Research Summary

## Extracted Principles (5+)

1. **Editorial technical black-paper system**: El fondo principal debe sentirse como papel técnico de alta calidad — texturas materiales visibles (grain, dot-grid), no degradados difusos o glows radiales. La paleta se limita a negro puro, `#FAFAF8` y `#F0F0EC` como sustratos, con lima `#AFD60D` únicamente como señal/indicador.

2. **Una textura por sección, no una por elemento**: Cada sección principal debe tener UNA firma de textura clara (hero = grain + dot-grid + framing; services = rail + board asimétrico; footer = spread de cierre en negro). No saturar con múltiples efectos decorativos.

3. **Motion con propósito narrativo**: Cada animación debe comunicar jerarquía, estado o transición. Prohibido el "reveal spam" — fade-in genérico en cada elemento. Hero: secuencia de entrada única. Services: sync sticky rail. Process: timeline scroll-activada.

4. **Anti-gradient discipline**: Ninguna sección puede usar glow radial, mesh gradient, blobs borrosos orgánicos o washes de color transparente como textura primaria. La textura debe ser tangible: puntos, líneas, grano, fotografía real.

5. **Layout asimétrico obligatorio**: Services no pueden ser grid simétrico 3×2. Debe ser rail izquierdo sticky + board derecho apilado con paneles de alturas desiguales. Footer debe ser closing spread con 3 zonas, no fila legal horizontal.

6. **Continuidad negra post-video**: La sección inmediatamente después del scroll-video debe ser `rgb(0, 0, 0)` en su borde superior. No negro cercano, no gris oscuro. Negro puro para crear una "cámara oscura" de transición.

## Anti-Pattern Bans (3+)

- **Gradient-cheat hero backgrounds**: No degradados radiales, no blobs borrosos, no glows como sustituto de textura real.
- **3×2 service card grids**: Prohibido el layout de tarjetas iguales en grid simétrico. Cada servicio no debe convertirse en párrafo.
- **Manifesto/Manifiesto label**: Eliminado por completo. Reemplazado por `Criterio`/`Criteria`.
- **Standalone photography gallery section**: Las fotos deben distribuirse dentro de secciones narrativas (hero, services, process, contact), no vivir en galería aislada.
- **Decorative SVG line-webs**: No usar líneas SVG decorativas como relleno visual. Cada elemento debe tener función.
- **Default AI rounded-card SaaS layouts**: Prohibido el patrón de tarjetas redondeadas genéricas con icono + título + texto repetido.
