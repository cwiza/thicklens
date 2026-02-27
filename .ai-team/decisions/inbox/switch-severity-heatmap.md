### 2026-02-27: Heatmap driven by severity, not quote volume

**By:** Switch
**What:** Refactored heatmap cell colors and default sort to reflect stakeholder-curated severity levels (Critical/High/Moderate/Low) instead of quote count. Added `themeSeverityOverrides` record in `page.tsx` as a manual override layer that decouples visual severity from the auto-calculated participant-ratio algorithm. The old blocker/friction/paper-cut nomenclature is preserved in the data engine as a fallback; the override map is the source of truth for the dashboard.
**Why:** Quote count was a misleading proxy for importance — a theme with 1 devastating quote from a key participant matters more than a theme with 12 generic mentions. Severity should be a curatorial judgment, not a counting exercise. The override pattern also means analysts can reclassify themes without touching the extraction pipeline.
