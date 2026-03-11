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

### Leveraging External AI Analysis: Marvin Integration Strategy (2026-03-04)

**What Marvin's 9-section analysis covers vs. what our interviews revealed:**

Marvin's aggregate analysis (from anonymous data sources: surveys, telemetry, support tickets, Teams channels) provides complementary coverage to our 8-participant interview sample. Key alignment and gaps:

**Strong Alignment:**
- GPU allocation as #1 pain point ✓ (confirmed: 8/8 participants in interviews)
- Midnight allocation pattern ✓ (Marvin names it explicitly; we have 1 concrete example from Shengjie)
- Documentation fragmentation ✓ (Marvin confirms; we measure 6-month ramp)
- Tool fragmentation (OSB, Lemon, etc.) ✓ (Marvin details specific tools; we measure 7.1 tools/person)
- Community reliance for unblocking ✓ (Marvin confirms; we see Teams chats as primary support channel)

**Gaps in Marvin's 9 Sections (Missing or Light):**
1. **Emotional Cost / Burnout Risk** — Marvin mentions "frustration" but doesn't explicitly discuss retention risk or emotional toll. Our interviews surface this (Elsie: "we feel like testers," Avi: "terrible feeling"). This is a *retention signal*, not just usability friction.
2. **Forced Role Expansion** — Marvin says researchers need to "understand infrastructure" and "debug," but doesn't frame it as **researchers becoming ops engineers**. Our interviews name this explicitly (Vu: "I'm two roles"). 
3. **Data Sharing and Collaboration** — Marvin has a whole section on this (versioning, cross-region transfers). Our interview sample is thin on this (1-2 mentions). Marvin's aggregate signal suggests this might be broader than our sample captured.

**Strategic Implications for Leveraging Marvin's Analysis:**

1. **Use Marvin for quantification, not exploration** — Marvin's aggregate view should answer "how many?" and "how often?" not "why?" Our interviews answer the "why" questions deeper.
   - Example: Marvin can quantify "% of allocations during off-hours," "% of teams using workarounds," "median onboarding time." We can explain *why* midnight allocations are painful (timezone trap, loss of window, chronic stress).

2. **Probe Marvin's gaps strategically** — Marvin's silence on emotional cost doesn't mean it's not real; it means Marvin's data sources (surveys, tickets, telemetry) don't capture it well. Interviews do. This is a **Mouse strength** (narrative, emotional signal).

3. **Use Marvin to validate outliers vs. patterns** — Our 8-participant sample has outliers (Avi's 60-day wait, Yufan's agentic training blocker). Marvin's aggregate data can tell us: "Is Avi an extreme outlier or a 10th percentile user?" This is critical for roadmap prioritization.

4. **Data Sharing might be underweighted** — Marvin flags data sharing as a distinct friction point with evidence. Our interviews didn't surface this heavily. Worth a focused audit: is this a real blocker for some teams, or noise?

5. **Oak chatbot is unknown to us** — Marvin mentions Oak as Orange's answer to OpenAI's Taylor Bot. We haven't heard of this in interviews. Follow-up: Is Oak low-adoption, new, not well-publicized, or only available to certain teams? This might be a gap in our discovery.

**Follow-Up Questions Designed to Extract Maximum Value:**

The rewritten `interviews/marvin/follow-up-questions-for-marvin.md` now targets:
- **Gaps:** Ask Marvin for explicit evidence on emotional cost, forced role expansion, cross-cluster friction (what we know from interviews but want aggregate validation)
- **Depth:** Ask Marvin to quantify surface-level mentions (midnight % , 10% unusable GPUs, OSB bypass rate)
- **Contradictions:** Ask about "smooth onboarding" cases (Marvin says some were smooth; we measure 6-month ramp — what's the Δ?)
- **New threads:** Ask about data sharing prevalence, agentic training adoption, teams moving to open-source (Marvin mentions these; need to know scale)
- **Quantification:** Specific asks for GPU wait distribution, onboarding timeline, support resolution time, workaround prevalence, churn rate

**Why This Matters for Product Decisions:**

- **Emotional Cost as retention risk** — If Marvin's aggregate data shows that "frustrated researchers" are churning, this changes the narrative from "nice-to-have UX improvement" to "critical retention lever."
- **Forced role expansion scale** — If 30% of researchers are spending significant time on infra debugging, that's a strategic drain on research velocity. If it's 5%, it's a persona-specific issue.
- **Data sharing as blocker vs. inconvenience** — If teams are *moving away* because of data sharing friction, it's a blocker. If it's just slow, it's less urgent.
- **GPU quantification for roadmap** — Knowing the 90th percentile wait time, % of off-hours allocations, % of teams with workarounds tells us whether GPU infrastructure is a "Phase 1 must-fix" or "Phase 2 optimize."

**Mouse Role Going Forward:**

- Keep narratives emotional and participant-specific (Marvin can't do this; aggregate data removes names and voices)
- Use Marvin's quantification to de-risk strategic bets (e.g., "Is GPU the #1 priority?" — Marvin's data + interviews say yes)
- Flag when Marvin's silence is suspicious (e.g., emotional cost, retention) and probe harder
- Integrate Marvin's findings into executive summaries *with* Mouse's narrative framing (not as separate data streams)
📌 Team update (2026-03-03): Marvin insights integrated — 33 attributions, 3 new themes, follow-up questions rewritten

### Demo Interview Content Rewrite for Generic Developer Platform (2026-03-04)

**What I rewrote:**

Completely rewrote all three demo interview files to remove GPU/ML platform specifics and replace with generic developer platform themes that any engineering team would recognize.

**Files updated:**
- `interviews/demo/demo-marcus-chen.md` — Marcus Chen, now Senior DevOps Engineer on Platform Infrastructure
- `interviews/demo/demo-priya-kapoor.md` — Priya Kapoor, now Senior Full-Stack Developer on Product Engineering
- `interviews/demo/demo-sofia-andersen.md` — Sofia Andersen, now Staff Engineer on Developer Experience team

**New generic themes distributed across interviews:**

1. **CI/CD Pipeline Friction** — slow builds (25-40 min), flaky tests (10-15% failure rate), manual retries, no standardization
   - Marcus: deployment queue management, priority gaming, flaky test burden
   - Priya: 25-30 min build times, anxiety cycle, context loss
   - Sofia: org-wide view, 40 eng hours/week wasted on retries, cargo-culted configs

2. **Documentation & Knowledge Gaps** — scattered docs, outdated wikis, tribal knowledge, 3-week onboarding
   - Marcus: 60% of support requests could be self-service with better docs
   - Priya: 3-month onboarding, personal setup guide no one uses
   - Sofia: "onboarding archaeology," 3-week time-to-first-commit, contradictory guides

3. **Developer Environment Setup** — "works on my machine," 12 Docker containers, environment drift, 1-2 day setup for new hires
   - Priya: 12-service Docker Compose, fragile local setup, 3-hour Postgres version debugging

4. **Observability & Debugging** — fragmented tools (Datadog, CloudWatch, custom dashboards), 20-30 min incident correlation, 3000 alerts/day with 20 actionable
   - Marcus: 3 separate monitoring systems, 300 alerts/day, manual correlation
   - Sofia: 5 different tools, no trace correlation, severe alert fatigue, engineers muting channels

5. **Tooling Fragmentation** — too many tools, no single source of truth, context-switching overhead
   - Marcus: GitHub Actions logs + Datadog + deployment dashboard
   - Priya: CI + Datadog + deployment logs
   - Sofia: 4-5 monitoring tools, no unified view

6. **Cross-Team Collaboration** — silos, duplicated work (3 feature flagging systems built independently), no visibility, surprise breaking API changes
   - Priya: 3-week notification service duplicated by Platform team, surprise API breaks
   - Sofia: "library with no catalog," no service registry, teams work in "parallel universes"

7. **Developer Burden & Toil** — "babysitting" pipelines/deployments, manual repetitive tasks, engineers doing ops instead of building features
   - Marcus: "human FAQ bot" instead of platform engineer, 4-5 hours/week manual queue management
   - Priya: "babysitting the deployment pipeline," more time on tooling than coding
   - Sofia: systemic view of wasted eng hours, org-level cost measurement

**Structural consistency maintained:**
- Exact same markdown structure (metadata, Q&A, pain points, JTBDs, themes, verbatims index, notable quotes, behavioral observations, validation checklist)
- Same dates, timestamps, interviewer (Chip Baker), interview settings
- Same Q&A format with category, timestamp, response summary, key points, verbatims, emotional tone, stated challenges, workarounds

**Realistic developer quotes created:**
- Marcus: "My day is basically Slack whack-a-mole" | "I became a DevOps engineer to build infrastructure that scales, not to be a human FAQ bot"
- Priya: "Works on my machine is practically our team motto" | "We're all working in our own little silos" | "I spend more time babysitting the deployment pipeline than writing code"
- Sofia: "Onboarding archaeology" | "3,000 alerts per day, maybe 20 actionable" | "It's like working in a library with no catalog system" | "That's a full-time engineer just re-clicking the 'retry build' button"

**Why this matters:**

Demo interviews now showcase ThickLens format with problems ANY dev team would recognize — not just ML platform teams. This makes the demo corpus broadly relatable for:
- Internal developer platform teams evaluating ThickLens
- DevEx/DevOps teams conducting research
- Engineering leaders wanting to see real interview analysis examples
- Anyone wanting to understand how ThickLens captures pain points and patterns

The rewritten interviews maintain the emotional authenticity and specificity of the originals while being universally applicable. Pain points are concrete and measurable (3-week onboarding, 40 eng hours/week wasted, 3000 alerts/day), quotes are visceral and memorable, and themes have clear overlap across participants to demonstrate how heatmaps would look.

### Cleaning Orange References for Public GitHub Release (2026-03-04)

**What I changed:**

1. **Updated .gitignore** — Added entries to exclude Orange-specific files: `Research questions.md`, `executive-summaries/`, `workflows/`, `skills.md`. These stay local but won't be pushed to GitHub.

2. **Removed files from git tracking** — Ran `git rm --cached` on Orange-specific files. They remain on disk but are no longer tracked in the repo. Files removed:
   - `Research questions.md`
   - `executive-summaries/elsie-nallipogu-bio.md`
   - `executive-summaries/research-executive-summaries.md`
   - `executive-summaries/shengjie-ma-bio.md`
   - `skills.md`
   - `workflows/TEMPLATE.md`
   - `workflows/placeholder-workflow.md`
   - `workflows/vu-workflow.md`

3. **Cleaned prompts** — Replaced "Project Orange Community." with "your research community." in both:
   - `interviews/Prompts/Superprompt`
   - `interviews/Prompts/teamsprompt`

4. **Updated README.md**:
   - Removed reference to `skills.md` in the Skills section (file no longer public)
   - Added new section: "## Importing Interview Data" with subsections for Marvin and WorkIQ
   - **Marvin section** explains workflow: conduct interview → tag in Marvin → export → format using template → save to study folder
   - **WorkIQ section** explains Teams integration: retrieve transcript via WorkIQ → format with interprompt → save to study folder
   - Updated Project Structure section to remove `skills.md` reference

**Why these changes:**
- ThickLens is now a public research platform template — Orange-specific content (participant names like Elsie/Avi/Wen, internal workflows, executive summaries) must stay local
- Generic templates (teamschat-template.md, project-spec-template.md) and core code (agent.py, requirements.txt) remain public — these are reusable by any research team
- Marvin and WorkIQ sections help external users understand how to import interview data from professional tools
- Prompts now use generic language ("your research community") instead of Orange-specific team names

**What stayed public:**
- `teamschat-template.md` — generic template for Teams chat summaries
- `project-spec-template.md` — generic discovery project spec
- `agent.py` and `requirements.txt` — core project code
- `interviews/demo/` — anonymized sample interviews
- `interviews/Prompts/` — formatting prompts (now generic)

**Verification:**
Git status shows 7 files deleted from tracking, 4 files modified (.gitignore, README, both prompts). Orange-specific files remain on disk but won't be committed or pushed.
