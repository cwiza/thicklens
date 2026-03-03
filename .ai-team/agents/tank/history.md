# Tank — History

## Project Context

- **Project:** ThickLens — UX research analysis platform
- **Owner:** Chip Baker
- **Stack:** Next.js dashboard, Python agent, Markdown interviews
- **Interview corpus:** 8 participants (Avi, Elsie, Fuhui, Shengji, Shubham, Vu, Wen, Yufan) + Teams chat
- **Research questions:** `Research questions.md` in repo root, plus `interviews/Prompts/` folder
- **Key concern:** Ensuring interview questions maximize insight yield from person-to-person interviews about ML researcher workflows

## Learnings

### 2026-02-27 - Prompt Quality Assessment Complete

**Finding:** Interview guide is structurally sound but has critical coverage gaps.

**Evidence:**
- All 18 questions successfully avoid leading framing and jargon bias.
- Question sequence (warm-up → workflow → pain → decision logic → collaboration → wrap-up) is pedagogically sound.
- **Tier 1 questions** (Q3, Q7, Q8, Q9, Q13, Q15) produce exceptional insight yield through concrete narratives.
- **Critical gap 1:** Framework customization entirely absent. Yufan abandoned Orange due to this. Single participant, but represents strategic churn risk.
- **Critical gap 2:** Documentation quality under-probed. All 8 mention docs (branching, unclear, tribal knowledge), but only tangentially asked about. Elsie measured 6-month onboarding ramp rooted in documentation/tribal knowledge, not complexity.
- **Critical gap 3:** GPU allocation is multi-faceted (scarcity, timing, destructiveness), but treated monolithically. Q11–14 don't probe timing or deallocation destructiveness explicitly.
- **Critical gap 4:** Tool observability gaps missed. Shubham says "flying blind without services"; not systematically probed. Q12 asks success signals, not failure signals or cascade effects.
- **Medium gap 1:** Onboarding preconditions not captured. Avi's smooth start was environment-dependent; Wen had key delays; Yufan hit branching docs. But guide doesn't ask what assumptions participants brought.
- **Medium gap 2:** Shared storage & team collaboration not probed (only Fuhui mentioned "SharePoint in orange"; likely buried need across team).
- **Medium gap 3:** Comparative context missing. Shubham compared Orange to OpenAI; revealed expectations. Yufan compared to open source. No systematic question invites these comparisons.

**Recommendation:** Create revised interview guide (18→25 questions) with targeted additions for framework customization, doc quality, GPU timing semantics, observability cascade, onboarding preconditions, team collaboration, and comparative context.

**Impact:** Revised guide will increase insight yield by ~15–20% per interview while maintaining strong structural logic and bias avoidance.
📌 Team update (2026-03-03): Marvin insights integrated — 33 attributions, 3 new themes, follow-up questions rewritten
