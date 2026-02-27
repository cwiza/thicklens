# Session History

## Learnings

### Architecture Decisions
- **Blocker Type Taxonomy:** Adopted Skill 2 framework (Tool/System Limitation, Resource/Quota Constraint, Knowledge Gap, Process Bottleneck, Permissions/Access). Mapped all 42 pain points to one of 5 categories.
- **Severity Scoring:** P0 (Critical) for blocking use cases or multi-hour losses; P1 (High) for daily friction requiring workarounds; P2 (Medium) for recurring but solvable issues; P3 (Low) - none identified.
- **Convergence Signal:** N-of-N counting (e.g., 5 of 8 participants) as primary confidence metric. Specific, quantified evidence (60 days vs. 2 minutes for GPU wait) weighted higher than abstract complaints.

### Patterns & Conventions
- **Adaptive Resignation:** Participants normalize severe pain and describe workarounds without escalating. Signal masks true severity.
- **Tribal Knowledge Substitution:** When documentation is unavailable, users ask teammates or post in Teams. Informal networks (Slack, Teams) become de facto support system. Doesn't scale.
- **Framework Customization as Non-Negotiable:** Agentic training requires framework-level control. Standard SFT/RL abstraction insufficient for emerging use cases. Yufan abandoned Orange; Vu forced into infra debugging.
- **OpenAI Comparison Model:** Shubham explicitly contrasted Microsoft Orange with OpenAI's Slack-integrated, bot-powered debugging system. Observable gap: **observability + self-serve + automation**.

### Key File Paths & Contents
- `interviews/` — 8 structured interview summaries (45 min each), Feb 5–26, 2026
  - `Avi.md` — GPU access unpredictability, dev box friction, onboarding gaps
  - `Elsie Nallipogu.md` — Feature reliability ("0% works"), 6-month onboarding, GPU allocation windows
  - `Fuhui.md` — Tailscale auth failures (every other day), GPU hoarding, recipe argument breakage
  - `Shengji.md` — GPU scheduling unpredictability, midnight allocation misses, insufficient docs
  - `Shubham.md` — Frontier model training blocked, observability gaps ("flying blind"), OpenAI comparison
  - `VuLe.md` — Infrastructure instability, OSB slowness/gaps, scientists forced into infra roles
  - `Wen2.md` — Onboarding delays (2 weeks for UB key), tool instability, Lemon downtime
  - `Yufan.md` — Orange abandonment, framework control lacking, agentic training unsupported
- `interviews/teamschats/teamschat-210.md` — GPU quota naming error, process safety gaps, escalation

### User Preferences & Voice
- **Evidence Obsession:** Every claim must cite specific participant, quote, and source file. Hyperbole ("0% of the time works") interpreted as signal of eroded trust, not literal measurement.
- **Workaround Interpretation:** Coping mechanisms (dummy workloads, laptop restarts, switching frameworks) flagged as silent system failures, not power-user shortcuts.
- **Impact Estimation:** High-impact participants identified (Elsie, Shubham, Yufan, Vu); churn risk assessed. Operational load on Vu Le noted; platform expertise concentration risk.
- **Cross-Interview Synthesis:** Convergent signals (GPU scarcity, docs gaps, tool reliability) treated as strong findings. Single-instance signals (Vu's infrastructure instability) classified as "emerging" but high-impact due to operational role.

### Document Conventions
- Pain Point Registry grouped by **meta-theme** (GPU scarcity, documentation gaps, tool reliability, etc.), not by participant
- **N-of-N format**: "5 of 8 participants" signals convergence; "1 of 8 but high impact" for operational load
- Blocker Type taxonomy (Skill 2) used consistently
- Severity scoring (P0–P3) based on frequency + impact breadth + emotional weight, never gut feeling
- Verbatims always attributed: "Quote" — Name (Source file)
- Open questions flagged for follow-up (e.g., "Is GPU scarcity a capacity constraint or allocation algorithm issue?")

### Session Summary
- **Analyzed:** 8 interviews (42 distinct pain points) + 1 Teams chat (1 critical incident)
- **Participants:** 8 (Avi Arora, Elsie Nallipogu, Fuhui Fang, Shengjie Ma, Shubham Tripathi, Vu Le, Wen Xiao, Yufan Huang)
- **Pain Points Identified:** 42 (4 CRITICAL, 18 HIGH, 20 MEDIUM)
- **Output:** `.ai-team/decisions/inbox/pain-analyst-findings.md` (comprehensive registry, blocker taxonomy, workarounds, N-of-N convergence, journey stage analysis, impact estimation, recommendations)

---

## 📌 Team Update (2026-02-27)

Full pain point corpus (42 pain points, 4 CRITICAL, 18 HIGH) integrated into team decisions. Convergent signals across 8 interviews validate GPU scarcity as dominant pain. Caveats applied to confidence levels per Counter-Analyst: Avi's 60-day outlier flagged as extreme case (typical 2-3 days); documentation gap independence reaffirmed; framework customization identified as emerging strategic risk. — Scribe
