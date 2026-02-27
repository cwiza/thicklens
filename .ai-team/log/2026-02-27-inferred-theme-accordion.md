# Session: Inferred Theme Accordion Implementation
**Date:** 2026-02-27  
**Requested by:** Chip Baker

## Summary
Apoc audited all 15 dashboard themes for evidence quality — classified 3 as DIRECT, 4 as INFERRED-USEFUL, 6 as INFERRED-HIDE, 1 as NOISY. Switch implemented accordion for inferred themes, signal quality badges, and noise detection in heatmap. Build passes clean.

## Key Decisions Documented
- **Apoc's Theme Evidence Quality Audit:** All 15 themes classified by direct quote coverage and participant frequency
- **Switch's Implementation:** Accordion section for inferred themes, signal quality badges (Strong/Moderate), noise detection heuristics

## Themes Affected
- **Always Show (3 DIRECT):** GPU Scarcity, Slowness, GPU Resource Contention
- **Show with Badge (4 INFERRED-USEFUL):** Documentation Gaps, Informal Knowledge Networks, Undocumented Complexity, Onboarding Overwhelm
- **Hide in Accordion (6 INFERRED-HIDE):** Flying Blind, Emotional Cost, Forced Role Expansion, Environment Instability, Ad-hoc Knowledge Sharing, GPU Allocation Anxiety
- **Remove (1 NOISY):** OpenAI vs Microsoft (false positive from interview metadata)

## Files Changed
- `dashboard/src/app/themes/page.tsx` — Theme classification and noise detection
- `dashboard/src/app/themes/heatmap-client.tsx` — Signal badges and accordion UI

## Build Status
✅ Clean

## Next Steps
- Consider "direct-first" model for theme discovery in future iterations
- Probe documentation and emotional cost themes more explicitly in future interviews
- Validate GPU Allocation Anxiety consolidation with Elsie and Avi
