# Decision: Remove All Inference-Based Content from Heatmap

**Date:** 2025-07-15
**Author:** Switch (Data Visualizer / Dashboard Developer)
**Requested by:** Chip Baker

## Context

The heatmap previously displayed two types of cells:
1. **Direct** — backed by verbatim quotes from participants (solid colored cells)
2. **Inferred** — matched only by keyword analysis with no direct quotes (dashed-border cells with `~` indicator)

Chip determined that the inferred cells/themes add noise rather than signal. The heatmap should only surface data backed by direct quotes.

## What Changed

### `dashboard/src/app/themes/page.tsx`
- Removed the `inferenceEvidence` computation block (~35 lines) that built keyword-match evidence for inferred cells
- Removed `inferredThemes` variable — no longer classifying themes into direct vs inferred buckets
- Stopped passing `inferredThemes` and `inferenceEvidence` props to `HeatmapClient`
- Renamed `directThemes` prop to `themes` for clarity

### `dashboard/src/app/themes/heatmap-client.tsx`
- Removed `inferredThemes` and `inferenceEvidence` from `HeatmapProps` interface
- Removed `evidence` field from `SlideoutData` interface
- Removed `SEVERITY_COLORS_INFERRED` constant (dashed-border color map)
- Removed `hasInferredCells()` and `hasDirectCells()` helper functions
- Removed `"inferred-only"` and `"direct-only"` from `FilterMode` type and filter buttons
- Removed `inferredExpanded` state variable
- Removed the entire "Inferred Themes" accordion section (~95 lines of JSX)
- Removed "Inferred (dashed)" legend entry
- Updated cell rendering: cells only render when participant has direct quotes; otherwise shows gray empty cell
- Removed inferred evidence display in slideout panel (keyword-match content)
- Removed "inferred" label in theme definition panel's participant list
- Updated "How themes are discovered" explanation text

### No changes to `dashboard/src/lib/interviews.ts`
The extraction pipeline remains the same — filtering happens at the page/component level.

## What Was Preserved
- All direct theme data, quotes, and severity calculations
- Theme definitions and community signals
- Marvin toggle and attribution framework
- Signal quality badges (Strong/Moderate)
- Pain point drill-down functionality
- Community Signal accordion section
- All other heatmap features

## Rationale
Evidence-only data keeps the heatmap honest. Keyword-inferred cells were generating false positives from generic keyword overlap, adding visual noise that undermined stakeholder trust in the research findings.

## Verification
`npm run build` passes with zero TypeScript errors.
