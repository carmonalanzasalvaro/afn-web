# T4: Prompt System, Style Guardrails, and Source Rules

## Date: 2026-06-03

## Global Style Guardrails

### Visual Identity
- **Palette**: Predominantly black, white, and gray tones. Single accent color: electric lime/chartreuse (used sparingly for emphasis, not as a dominant fill)
- **Mood**: Editorial, technical, precise. Aspirational but grounded. No startup/growth clichés.
- **Lighting**: High-contrast, directional, minimal fill. Avoid flat studio lighting or radial glows.
- **Composition**: Asymmetric, generous negative space, architectural lines. No centered symmetry unless intentional.
- **Texture**: Dense dot grids, fine grain, hard-edged framing blocks, subtle material textures. No blur blobs or gradient cheats.

### Prohibited Content (Negative Prompts)
- NO identifiable human faces or people
- NO readable brand logos, text, or trademarks
- NO real client dashboards, metrics, or data
- NO fake certifications, awards, or credentials
- NO stock-photo clichés (handshakes, whiteboard sessions, happy teams pointing at screens)
- NO radial gradients, blur blobs, or soft glows as primary lighting
- AI-slop indicators: floating geometric shapes, random decorative lines, meaningless charts

### Reference Material
- Existing photography (`public/images/photography/*`) may inspire lighting atmosphere and workspace composition, but generated assets must remove all AeroTF/AeroTE branding and create generic, unbranded equivalents.

---

## Slot: hero-editorial-strip

### Assignment
- **Model**: Imagen 4 Ultra
- **Fallback**: Gemini 3 Pro Image
- **Size**: 2100x900
- **Aspect**: 21:9
- **Format**: WebP

### Prompt
> Professional editorial photograph of a minimalist design studio worktable. Black matte desk surface with precise arrangement of technical tools: mechanical pencil, metal ruler, small material swatches in neutral grays, a single lime-green accent object. Soft directional window light from the left creating crisp shadows. Deep black background. High contrast, fine grain texture, architectural composition with generous negative space. No people, no text, no screens, no logos. Shot on medium format, shallow depth of field, editorial style.

### Negative Prompt
> people, faces, text, logos, screens, monitors, phones, radial gradients, blur blobs, soft glows, stock photo style, handshake, team meeting, whiteboard, plants, coffee cups, messy desk, colorful objects, low contrast, flat lighting

### Fallback Rule
If Imagen 4 Ultra produces artifacts or unusable outputs, switch to Gemini 3 Pro Image with the same prompt and manually review for text/logo hallucinations.

---

## Slot: services-asset-panel

### Assignment
- **Model**: Imagen 4 Ultra
- **Fallback**: Gemini 3 Pro Image
- **Size**: 1600x900
- **Aspect**: 16:9
- **Format**: WebP

### Prompt
> Overhead flat-lay photograph of a technical review session. Dark charcoal surface with organized arrays of printed wireframes, color swatches in monochrome plus one lime accent, precision cutting tools, and a closed matte-black laptop. Dramatic directional lighting from top-left. High contrast, editorial precision, architectural arrangement. No people, no readable text on documents, no brand logos, no screens visible. Professional studio photography, medium format quality.

### Negative Prompt
> people, faces, text, logos, screens, monitors, open laptops showing content, radial gradients, blur blobs, soft glows, stock photo style, messy arrangement, colorful objects, low contrast, flat lighting, plants, coffee

### Fallback Rule
If flat-lay perspective creates depth artifacts, switch to a 45-degree angle shot with the same objects and lighting.

---

## Slot: process-01-audit

### Assignment
- **Source**: Stock-edited (NOT vertex-generated per frozen matrix)
- **Search terms**: "technical audit code review dark interface", "security analysis screen terminal", "code inspection monochrome"
- **License requirement**: Commercial use + editing allowed
- **Edit intent**: Convert to black/white/lime accent palette, remove any visible text/logos

### Sourcing Rules
1. Search Unsplash, Pexels, or Pixabay for "code review", "technical audit", "security analysis"
2. Select images with dark interfaces, minimal text, no identifiable brands
3. Edit: desaturate to grayscale, add subtle lime accent highlights, crop to 16:9
4. If no suitable stock found, escalate to vertex-generated with process-03 model assignment

---

## Slot: process-02-direction

### Assignment
- **Model**: Imagen 4 Ultra
- **Fallback**: Gemini 3 Pro Image
- **Size**: 1600x900
- **Aspect**: 16:9
- **Format**: WebP

### Prompt
> Editorial photograph of a creative direction review. Large format prints pinned to a dark gray wall, technical drawings and wireframes visible but blurred/unreadable. A single lime-green sticky note or accent mark. Directional spotlight from above. No people, no faces, no readable text, no logos. Architectural composition with strong vertical lines. High contrast, fine grain, editorial precision. Professional gallery/studio atmosphere.

### Negative Prompt
> people, faces, text, logos, readable documents, screens, monitors, radial gradients, blur blobs, soft glows, stock photo style, whiteboard, colorful objects, low contrast, flat lighting, plants

### Fallback Rule
If wall/pin perspective creates unnatural geometry, switch to a tabletop arrangement of prints with the same lighting and composition rules.

---

## Slot: process-03-testing

### Assignment
- **Model**: Imagen 4 Ultra
- **Fallback**: Gemini 3 Pro Image
- **Size**: 1600x900
- **Aspect**: 16:9
- **Format**: WebP

### Prompt
> Close-up editorial photograph of interface testing equipment. Multiple devices (phone, tablet) showing blurred/generic UI layouts on dark screens, arranged on a black surface. Precision measurement tools nearby. Single lime-green cable or accent object. Dramatic side lighting, high contrast, fine grain. No readable text on screens, no real apps visible, no people, no logos. Technical precision, editorial quality.

### Negative Prompt
> people, faces, readable text on screens, real app interfaces, logos, brand marks, radial gradients, blur blobs, soft glows, stock photo style, messy cables, colorful objects, low contrast, flat lighting

### Fallback Rule
If multi-device composition is too complex, reduce to a single tablet showing a generic blurred grid layout with measurement tools beside it.

---

## Slot: process-04-launch

### Assignment
- **Source**: Stock-edited (NOT vertex-generated per frozen matrix)
- **Search terms**: "server room dark corridor", "data center atmospheric", "deployment night lighting"
- **License requirement**: Commercial use + editing allowed
- **Edit intent**: Convert to black/white/lime accent palette, add subtle atmospheric haze

### Sourcing Rules
1. Search Unsplash, Pexels, or Pixabay for "server room", "data center", "deployment"
2. Select atmospheric dark images with minimal identifiable branding
3. Edit: desaturate to grayscale with subtle lime accent lighting, crop to 16:9
4. If no suitable stock found, escalate to vertex-generated with atmospheric server room prompt

---

## Slot: contact-briefing

### Assignment
- **Source**: Stock-edited (NOT vertex-generated per frozen matrix)
- **Search terms**: "minimalist office conversation", "dark studio meeting", "professional briefing monochrome"
- **License requirement**: Commercial use + editing allowed
- **Edit intent**: Convert to black/white/lime accent palette, blur any faces if present

### Sourcing Rules
1. Search Unsplash, Pexels, or Pixabay for "office meeting", "studio conversation", "professional discussion"
2. Select images with dark/minimal interiors, no identifiable people or brands
3. Edit: desaturate to grayscale, add lime accent highlights, crop to 3:2
4. If faces are visible, apply gaussian blur or replace with silhouettes
5. If no suitable stock found, escalate to vertex-generated with "empty minimalist office interior" prompt

---

## Model Assignment Summary

| Slot | Primary Model | Fallback | Source Type |
|------|--------------|----------|-------------|
| hero-editorial-strip | Imagen 4 Ultra | Gemini 3 Pro Image | vertex-generated |
| services-asset-panel | Imagen 4 Ultra | Gemini 3 Pro Image | vertex-generated |
| process-01-audit | N/A | N/A | stock-edited |
| process-02-direction | Imagen 4 Ultra | Gemini 3 Pro Image | vertex-generated |
| process-03-testing | Imagen 4 Ultra | Gemini 3 Pro Image | vertex-generated |
| process-04-launch | N/A | N/A | stock-edited |
| contact-briefing | N/A | N/A | stock-edited |

## Stock Sourcing Guidelines

### Preferred Sources (free commercial use)
1. **Unsplash** - License: Unsplash License (free for commercial use, no attribution required)
2. **Pexels** - License: Pexels License (free for commercial use, no attribution required)
3. **Pixabay** - License: Pixabay License (free for commercial use, no attribution required)

### Selection Criteria
- Dark/moody atmosphere matching AFN palette
- No identifiable people (or faces must be blurrable)
- No readable text, logos, or brand marks
- High resolution (minimum 1920px on long edge)
- Clean composition with architectural or technical subject matter

### Editing Requirements
- Desaturate to grayscale or near-grayscale
- Add subtle lime/chartreuse accent (selective color, not dominant)
- Crop to exact target dimensions and aspect ratio
- Apply subtle grain if needed to match editorial texture
- Remove or blur any incidental text/logos
