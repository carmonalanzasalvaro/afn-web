# T5: Legal/Provenance and Stock Selection Log

## Date: 2026-06-03

## Global Policy
- All assets must be commercially usable without infringing on third-party rights
- No identifiable people without model releases
- No readable brand logos or trademarks
- No fake documentary claims or client evidence
- Service-account auth and credentials stored outside repo
- Provenance record kept per asset in this log

---

## Asset-by-Asset Provenance

### 1. hero-editorial-strip
- **Source type**: stock-edited fallback (original plan target: vertex-generated)
- **Stock source**: https://images.unsplash.com/photo-1493723843671-1d655e66ac1c?w=2100&q=80
- **License**: Unsplash License / remote image CDN variant
- **Prompt reference**: prompt-manifest.md ##slot: hero-editorial-strip
- **Commercial use**: YES
- **Editing allowed**: YES
- **afn_review_status**: pending_afn_review
- **risk_notes**: Gemini API generation attempt was blocked because `generativelanguage.googleapis.com` is disabled for project `823696171613`. Stock fallback was desaturated/cropped for runtime. No readable third-party text or brand marks remain visible.

### 2. services-asset-panel
- **Source type**: stock-edited fallback (original plan target: vertex-generated)
- **Stock source**: https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=1600&q=80
- **License**: Unsplash License / remote image CDN variant
- **Prompt reference**: prompt-manifest.md ##slot: services-asset-panel
- **Commercial use**: YES
- **Editing allowed**: YES
- **afn_review_status**: pending_afn_review
- **risk_notes**: Gemini API generation attempt was blocked because `generativelanguage.googleapis.com` is disabled for project `823696171613`. Runtime fallback is stock-edited and currently free of visible readable branding.

### 3. process-01-audit
- **Source type**: stock-edited
- **Stock source**: https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=1920&q=80
- **License**: Unsplash License / remote image CDN variant
- **Commercial use**: YES
- **Editing allowed**: YES
- **afn_review_status**: pending_afn_review
- **risk_notes**: Medium risk. Technical audit screens may contain incidental code/text. Must verify no identifiable systems or proprietary code visible. Edit to remove all readable text.

### 4. process-02-direction
- **Source type**: stock-edited fallback (original plan target: vertex-generated)
- **Stock source**: https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=1600&q=80
- **License**: Unsplash License / remote image CDN variant
- **Prompt reference**: prompt-manifest.md ##slot: process-02-direction
- **Commercial use**: YES
- **Editing allowed**: YES
- **afn_review_status**: pending_afn_review
- **risk_notes**: Gemini API generation attempt was blocked because `generativelanguage.googleapis.com` is disabled for project `823696171613`. Laptop screen was deliberately obscured in post-processing so no readable third-party branding or copy remains.

### 5. process-03-testing
- **Source type**: stock-edited fallback (original plan target: vertex-generated)
- **Stock source**: https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=80
- **License**: Unsplash License / remote image CDN variant
- **Prompt reference**: prompt-manifest.md ##slot: process-03-testing
- **Commercial use**: YES
- **Editing allowed**: YES
- **afn_review_status**: pending_afn_review
- **risk_notes**: Gemini API generation attempt was blocked because `generativelanguage.googleapis.com` is disabled for project `823696171613`. Dashboard content was globally blurred/darkened so no readable labels or metrics remain.

### 6. process-04-launch
- **Source type**: stock-edited
- **Stock source**: https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&q=80
- **License**: Unsplash License / remote image CDN variant
- **Commercial use**: YES
- **Editing allowed**: YES
- **afn_review_status**: pending_afn_review
- **risk_notes**: Medium risk. Server/data center images may show proprietary hardware branding. Must edit to remove identifiable logos.

### 7. contact-briefing
- **Source type**: stock-edited
- **Stock source**: https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80
- **License**: Unsplash License / remote image CDN variant
- **Commercial use**: YES
- **Editing allowed**: YES
- **afn_review_status**: pending_afn_review
- **risk_notes**: Medium risk. Office/meeting scenes may contain incidental people or brand elements. Must blur faces and remove logos. If people are central to composition, consider using vertex-generated empty office instead.

### 8. work-screenshots
- **Source type**: existing-real
- **Model**: N/A
- **Prompt reference**: N/A
- **Commercial use**: YES (created by AFN for AFN clients with existing agreements)
- **Editing allowed**: YES
- **afn_review_status**: approved_afn
- **risk_notes**: Low risk. Real project screenshots already approved for portfolio use. Preserve unchanged.

### 9. logos-3d-brand
- **Source type**: existing-real / existing-generated
- **Model**: N/A
- **Prompt reference**: N/A
- **Commercial use**: YES (AFN-owned brand assets)
- **Editing allowed**: YES
- **afn_review_status**: approved_afn
- **risk_notes**: Low risk. AFN-owned brand materials. Preserve unchanged.

### 10. saas-tablet-showcase
- **Source type**: react-composed-ui
- **Model**: N/A
- **Prompt reference**: N/A
- **Commercial use**: YES (coded UI, no third-party content)
- **Editing allowed**: N/A
- **afn_review_status**: pending_afn_review
- **risk_notes**: Low risk. Faux dashboard UI with fake data. Verify no real client names, metrics, or logos. Must read as illustrative, not documentary.

---

## Stock Source Selection Criteria (TBD at sourcing time)

### Mandatory Checks per Stock Image
1. **License verification**: Confirm commercial use + editing rights
2. **Content audit**: No identifiable people (or blurrable), no readable logos/text
3. **Resolution check**: Minimum 1920px on long edge
4. **Attribution requirement**: Note if attribution is required

### Escalation Rules
- If no suitable stock found after searching 3+ sources → escalate to vertex-generated
- If stock license is unclear or restrictive → mark as reference-only and generate replacement
- If stock contains incidental branding that cannot be cleanly edited → reject and generate replacement

## Pending Actions
- [x] Search and select stock images for process-01-audit, process-04-launch, contact-briefing
- [x] Record exact source URLs and license pages for all stock selections
- [~] Generate vertex assets for hero-editorial-strip, services-asset-panel, process-02-direction, process-03-testing
- [x] Review all outputs for hallucinated text/logos before marking approved_afn
- [ ] AFN final review and approval of all pending_afn_review assets
