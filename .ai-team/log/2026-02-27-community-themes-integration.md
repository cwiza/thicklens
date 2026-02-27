# 2026-02-27: Community Themes Integration

**Requested by:** Chip Baker

## Team Activity

**Agents who worked:**
- **Apoc** — Cross-reference analysis: Analyzed 12 community themes from Teams channel against 8 interview participants. 10 of 12 themes overlap with interview themes; 2 are community-only signals. Identified new infrastructure signals (brix-git performance, CaaS auth failures, model onboarding semantics) not surfaced in user interviews.
- **Switch** — Dashboard community layer: Built segmented community signal section in dashboard UI using indigo color scheme to distinguish community data from interview data. Static data structure in `page.tsx`, not coupled to interview extraction pipeline.

## Data Sources

**WorkIQ Query:** Project Orange Community Teams channel (27 recent messages and meeting transcripts) — queried 2026-02-27 ~20:43 UTC.

**Result:** 12 community themes extracted and cross-referenced against interview corpus.

## Key Outcomes

- Community data validates GPU allocation as apex pain point across all 8 interviews + community signal.
- Documentation gaps, onboarding friction, and tool fragmentation have strong convergence across both sources.
- Net-new signals: brix-git performance (hours-long pushes), CaaS auth reliability (401 failures), model onboarding semantics clarity gap.
- Medium-priority signals: Cluster post-upgrade quota shifts, governance/naming conventions (growth-stage friction).
- No contradictions between interview themes and community signal; community adds operational detail and volume confirmation.

## Directive

**Never push WorkIQ/Teams data to GitHub.** Community signal layer and any data sourced from Teams channel remain local only. This extends existing "never push Orange-related data" directive.

## Session Impact

- Apoc cross-reference analysis: ~16.4 KB decision file
- Switch UI implementation: ~2.2 KB decision file
- Copilot directive added: ~0.4 KB decision file
- All three files merged into decisions.md
- Directive recorded in team memory
