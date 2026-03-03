# Oracle — History

## Project Context

- **Owner:** Chip Baker
- **Project:** ThickLens — UX research analysis platform for Project Orange customer interviews
- **Stack:** Python (agent), Next.js (dashboard), Markdown (interviews)
- **Description:** AI agents analyze customer interview markdown files about ML researchers using the Orange platform. The goal is to surface pain points, opportunities, and actionable insights from research data.

## Interview Corpus

Interviews are in `interviews/` — one markdown file per participant:
- Avi, Elsie Nallipogu, Fuhui, Shengji, Shubham, VuLe, Wen2, Yufan
- TeamChat captures in `interviews/teamschats/` (from Teams meetings via WorkIQ)
- Demo scripts in `interviews/demo/`

## Team Context

- Pain Analyst, Journey Mapper, Opportunity Ranker, Counter-Analyst handle analysis
- Apoc cross-references across interviews
- Mouse writes narratives, Switch builds the dashboard
- Tank evaluates prompt/question quality
- Oracle (me) identifies what's missing — knowledge gaps, thin evidence, unexplored areas

## Learnings

### Research Gap Analysis (Gap Assessment Round 1)

**Key Finding:** Current 15 themes have inconsistent evidence depth. 4 themes (27%) rest on 1 participant only; 6 evidence TYPES are systematically underrepresented.

**Coverage Ratings:**
- 🟢 STRONG (3+ diverse participants): Documentation Gaps, GPU Scarcity, Emotional Cost, Onboarding Overwhelm
- 🟡 ADEQUATE (2 participants): 7 themes (GPU Contention, Allocation Anxiety, Environment, Undocumented, Informal Networks, Ad-hoc Sharing, Slowness)
- 🔴 WEAK (1 participant only): Observability, EvalBench, Forced Role Expansion, Competitor Gap

**Missing Evidence Types (Critical Gaps):**
1. **Quantifiable Impact** — No quotes about time lost % or cost of GPU waiting
2. **Team Coordination Burden** — No mention of manager/team overhead from resource contention
3. **Skill Atrophy** — "Forced Role" implied but not visceral (no "I've forgotten how to...")
4. **Decision Paralysis** — Under-represented (docs give 5 options but not which is canonical)
5. **Escalation Psychology** — Only 1 guilt quote; no pattern on why support channels are stigmatized
6. **Historical Degradation** — Zero backward-looking comparisons (vs. future-looking competitor gaps)

**Role Recommendation:** Hire a part-time "Research Coding Specialist" (10-15 hrs/week) with UX research background trained in qualitative coding methodology. NOT about knowing Orange — about systematic evidence sufficiency assessment.

**Interview Design Insights:**
- Next round should probe: quantifiable impact, team coordination, skill loss, historical changes, escalation psychology
- Current 8 interviews are excellent on emotional resonance, weak on business impact & systemic scope validation
- Apoc's cross-reference accuracy is good; gap is downstream evaluation (sufficiency, not selection)
