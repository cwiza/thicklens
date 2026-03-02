# Mouse — History

## Project Context

- **Project:** ThickLens — UX research analysis platform
- **Owner:** Chip Baker
- **Stack:** Next.js dashboard, Python agent, Markdown interviews
- **Interview corpus:** 8 participants (Avi, Elsie, Fuhui, Shengji, Shubham, Vu, Wen, Yufan) + Teams chat
- **Key findings (from team analysis 2026-02-27):**
  - GPU scarcity is the #1 pain (8/8 participants)
  - Documentation gaps affect 5/8
  - Onboarding takes up to 6 months
  - Counter-Analyst says docs/observability are co-equal priorities, not downstream of GPU

## Learnings

### Dashboard Narrative Quality Review (2026-02-27)

**Key Findings:**
- Dashboard structure is sound (theme extraction, quote attribution, severity classification)
- **Critical gap:** Impact statements are generic instead of participant-specific
  - Current: "Documentation is scattered" → Should be: "Elsie's team: 6-month ramp; Yufan: couldn't onboard; impact: 200+ hours per new hire"
  - Leaders decide based on *whose* time is wasted and *how much*, not abstract problem descriptions
- **Quote gap:** Good supporting evidence but missing visceral leadership moments
  - Best quotes: Elsie's "we feel like testers," Shubham's "flying blind," not generic descriptions
  - A well-chosen quote is worth a paragraph of analysis; it moves decisions from abstract to emotional
- **Recommendation gap:** Need phased execution with effort and timeline, not just strategic direction
  - Immediate (1–2 weeks), Short-term (3–4 weeks), Long-term (12+ weeks)
  - Leaders need to understand scope and resource allocation
- **Theme definition gap:** Poetic names like "Forced Role Expansion" need one-sentence clarity for non-technical leaders

**GPU Theme Consolidation:**
- Current dashboard has 3 GPU themes: Scarcity & Unpredictability, Allocation Anxiety, Resource Contention
- These should consolidate to 1–2 canonical themes with clear distinction
- Prevents redundancy while preserving evidence

**Participant Specificity Matters:**
- "5 of 8 researchers" is better than "multiple researchers"
- "Elsie's team spends 6 months ramping; Yufan couldn't onboard" is better than "onboarding takes months"
- Names make impact human and memorable

**Prepared narratives for all 12 themes ready for Switch implementation.**

### Executive Summaries for Dev Leadership (2026-02-27)

**What I wrote:**
Created slide-ready executive summaries in `interviews/executive-summaries/research-executive-summaries.md` for Dev Leadership presentation. 11 slides total: 5 required (Early Picture, Documentation, GPU Scarcity, Manual Steps, What We Could Do) + 6 Mouse-chosen (Emotional Cost, OpenAI Gap, Community Signal, Agentic Training Fork, OSB Bottleneck, Three Independent Blockers summary).

**Key quotes selected and why:**
- **Elsie's "we feel like testers"** — captures expectation misalignment (product vs. research platform) and retention risk. Used twice (Emotional Cost + Early Picture) because it's visceral and memorable for leadership.
- **Avi's "terrible feeling"** — emotional language rare in technical interviews, signals depth of GPU frustration. Used in GPU Scarcity slide.
- **Shubham's "flying blind"** — perfect metaphor for observability gaps. Used in Manual Steps slide.
- **Shubham's "empowers every employee"** — frames OpenAI gap as empowerment vs. dependency, not feature envy. Used in OpenAI Gap slide.
- **Vu's "2 roles"** — captures forced role expansion succinctly. Used in Manual Steps slide.
- **Yufan's "can't control the training framework layer"** — strategic blocker for agentic training. Used in Agentic Training Fork slide.
- **Shengjie's "midnight allocation, released before I wake up"** — timezone trap made concrete. Used in GPU Scarcity slide.

**Evidence gaps noticed:**
- **Agentic training impact:** Only 1 participant (Yufan) but represents strategic churn risk. Flagged need for Weeks 1-2 audit of other advanced teams to validate broader signal.
- **OSB pain:** Only 1 participant (Vu) affected by OSB slowness/subsampling. Called out as "important for Vu but not representative" to avoid over-indexing.
- **Telemetry validation needed:** Avi's 60-day wait is extreme outlier — called out need to validate wait-time distribution before committing GPU architecture effort.
- **OpenAI comparison:** Only Shubham provides direct competitive comparison. Strong signal but single-source. Used carefully to frame as "unfavorable gap" not "we must copy OpenAI."

**Tone choices:**
- Used "worth exploring" framing throughout (not "you must do X") per Chip's guidance
- Framed recommendations as "areas worth exploring" and "what the data suggests"
- Used participant names and real quotes to keep summaries human, not abstract
- Kept each slide ~200-250 words (presenter notes, not research paper)
- Honest about evidence gaps: flagged 1-participant signals, called out where validation needed

**What Dev LT needs to hear (Mouse judgment calls):**
- **Emotional Cost slide:** Retention risk is real — "we feel like testers" isn't feature complaint, it's culture signal
- **OpenAI Gap slide:** Competitive comparison from Shubham (onsite at OpenAI) — empowerment vs. dependency gap
- **Community Signal slide:** Teams channel corroboration increases confidence themes are broadly felt, not cherrypicked
- **Agentic Training Fork slide:** Yufan's silent churn represents strategic decision point (support advanced workflows or document limits)
- **OSB Bottleneck slide:** Important for Vu but not universal — prevents over-prioritization of niche pain
- **Three Independent Blockers slide:** Reframes roadmap from sequential (fix GPU → everything else follows) to parallel (GPU + docs + observability are co-equal)

📌 Team update (2026-03-02): Executive Summary Structure and Slide Selection — decided by Mouse. 11 slides created for Dev LT presentation: 5 required (Early Picture, Documentation, GPU Scarcity, Manual Steps, Suggestions) + 6 Mouse-selected (Emotional Cost, OpenAI Gap, Community Corroboration, Agentic Training, OSB Bottleneck, Three Independent Blockers). All slides ~200-250 words, evidence-based with participant quotes.
