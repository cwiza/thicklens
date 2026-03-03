# Apoc — History

## Project Context

- **Project:** ThickLens — UX research analysis platform
- **Owner:** Chip Baker
- **Stack:** Next.js dashboard, Python agent, Markdown interviews
- **Interview corpus:** 8 participants (Avi, Elsie, Fuhui, Shengji, Shubham, Vu, Wen, Yufan) + Teams chat

## Learnings

### Documentation & Confusion Gaps Mining (2026-03-03)

**What:** Comprehensive quote mining across all 8 interview transcripts for documentation, confusion, and help-seeking signals. Special deep-dive on Yufan per Chip's request.

**Key Findings:**

1. **Documentation Problems are Systemic**
   - Branching setup docs (Yufan) cause team churn
   - Hidden/undocumented behaviors (Fuhui, Shengji, Avi) force trial-and-error
   - Recipe changelog gaps (Fuhui, Riley) degrade model quality
   - OSB lacks basic usage documentation (Vu)
   - **Signal strength:** CRITICAL across 8 participants

2. **Onboarding Ramps Far Exceed Expectations**
   - Elsie (team lead): measured 6-month proficiency ramp
   - Wen: 2 weeks on access alone (1 week for UB key + manual steps)
   - Vu: even helpful docs can't prevent overwhelm
   - **Pattern:** Sequential manual bottlenecks + complexity combine
   - **Business impact:** 2-26 week opportunity cost per hire

3. **Support Channels Fail as Primary Help Path**
   - Elsie: official channel is "a black hole"
   - Shengji: 1-2 month response times from community
   - Yufan: unclear who owns which problems
   - Shubham: guilt over escalating (asymmetric burden on leads)
   - **Result:** Forced personal escalation or platform abandonment

4. **Knowledge Discovery Delays are Quantified**
   - Shengji: 2 months to learn evaluation script already in team
   - Avi: support channel only solution for dependency mismatches
   - Pattern of 30-60 day discovery cycles
   - **Cost:** Reinvention of wheel; team silos

5. **Yufan's Abandonment is Documentation-Driven**
   - Setup was "tedious" with branching docs and no guidance
   - Unclear if customization was supported (no policy documented)
   - Team switched to open source due to setup confusion
   - Documentation acted as **trust signal failure** — team didn't commit
   - **Signal strength:** CRITICAL (churn)

**Quote Count:** 38 total mined; 30 new to current theme-quotes.ts; 8 validating existing

**Theme Coverage Gaps (Current vs. Needed):**
- Documentation Gaps: 3 quotes → needs 7-8 (Yufan branching, Shengji, Vu OSB, etc.)
- Informal Knowledge Networks: 3 quotes (2 Morgan duplicates) → needs 5-6 with Elsie/Shengji/Shubham
- Ad-hoc Knowledge Sharing: 3 quotes → needs 5+ (Shengji 2-month delay, Avi escalation)
- Onboarding Overwhelm: 3 quotes (Morgan duplicate) → needs 6+ (Elsie measurement, Wen manual steps)

**Strongest New Quotes for Dashboard:**
1. Elsie (6-month measurement) — credible, quantified, team lead perspective
2. Yufan (branching docs) — specific, named problem, drives abandonment
3. Elsie (support black hole) — emotionally resonant ("I hate that channel")
4. Shengji (2-month discovery delay) — quantified cost of knowledge silos

**Actionable Insights for Product:**
- Documentation needs decision trees / branching guidance, not just branching docs
- Setup docs must account for environment variance (Yufan, Fuhui)
- Support ownership matrix is undocumented (Yufan, Shubham)
- 6-month onboarding ramp suggests missing abstraction layers
- Community response SLA (currently: 1-2 months) is unacceptable
- Changelog for recipe/config changes is missing (Fuhui, Riley, Shengji)

**Confidence:** HIGH — specific, multi-participant corroboration, quantified delays and measurements

---

### Fragmentation Cost Analysis (2026-03-02)

**What:** Mined interview corpus for quantifiable evidence of tool fragmentation costs — tool counts, context switch moments, cascade effects, workaround overhead, and emotional signals.

**Key Findings:**

1. **Tool Sprawl is Universal**
   - Average: 7.1 tools per participant (range: 5–10)
   - Yufan (10 tools): setup docs → abandonment
   - Vu (9 tools): debugging cascades across systems (Orange, Snowflake, OSB, Windows VM, Linux containers, Lemon, Feather, Trellis, Excel)
   - No participant uses fewer than 5 tool ecosystems

2. **Context Switch Friction is Quantifiable**
   - Shubham: 3–5 switches per job failure (Lemon → GoSB → CAS → Support)
   - Vu: Multi-system debug loops (check Snowflake → OSB → SSH VM → reproduce)
   - Shengji: Data movement workflow requires 4+ tool transitions
   - **Measurement:** Each switch has cognitive load + tool reorientation time

3. **Cascade Failures are Documented**
   - Fuhui: Tailscale reauthentication (every 2 days) → cluster access lost → GPU allocated but unusable
   - Shubham: 2-month GoSB Metrics downtime → "flying blind"
   - Avi: GPU timeout → local state destroyed → work lost → re-queue cycle

4. **Workaround Overhead is Real**
   - Fuhui: Dummy matrix multiplication scripts (hours/week of dead compute)
   - Avi: Micromanagement within 6-hour GPU buffer (4–6 hours per job cycle)
   - Elsie: Support escalation burden (team relies on her personal intervention)
   - **Measurement:** Estimate 5–15 hours/week per lead-level person

5. **Quantifiable Lost Work**
   - Elsie: 3-month delay on 4.1 mini training (feature blocked)
   - Avi: 60-day GPU wait (extreme variance)
   - Shengji: Midnight GPU allocations lost before wake-up (recurring)
   - Wen: 2-week onboarding

6. **Emotional Cost Signals Indicate Burnout Risk**
   - Elsie: "0% works" (team-level frustration)
   - Yufan: Abandonment after setup confusion (strategic churn)
   - Shubham: "Flying blind" when monitoring fails
   - Vu: "Every scientist has to serve 2 roles"

**Fragmentation Cost Metrics (10 Dimensions):**
Tool count distribution, context switch frequency, cascade failure chains, workaround overhead, lost work incidents, documentation branch points, emotional cost signals, support escalation burden, onboarding fragmentation cost (2–26 weeks), tool reliability gaps (30–70% uptime inferred).

**Total Impact:** 25–40 hours/week across 8 people (~1.2–2 FTE) spent on coping, not science.

**Non-Obvious Insights:**
- Fragmentation ≠ just "multiple tools"; it's the lack of integration points
- Support escalation is a fragmentation tax (asymmetric burden on Elsie/Vu)
- Documentation fragmentation = churn signal (Yufan abandoned after branching docs)
- Tool unreliability cascades (tool down → invisible state → misattributed to job, not tool)
- Workaround overhead is invisible (dummy scripts, micromanagement, manual queries are real productivity drag)

**Confidence:** HIGH — specific, participant-cited, quantifiable evidence; consistent across 8-person corpus; emotional tone validates systemic, not anecdotal, frustration.

---

## Prior Analysis (2026-02-27)

[Comprehensive cross-reference analysis, persona clustering, and convergent signal studies archived in `.ai-team/decisions.md`]

---

## 📌 Team Update (2026-03-02)

**Decision: Fragmentation Cost Visualization Strategy (3-phased approach)**

Apoc's fragmentation cost metrics (10 measurable dimensions, ~1.5 FTE overhead) merged with Journey Mapper's analytical dashboard framework (5 panels) and Switch's technical design (Phase 1 MVP: Day-in-the-Life timeline).

**Key decisions:**
- MVP scope: Timeline visualization only (Phase 1, 1 week)
- Phase 2: Sankey diagrams + heatmaps (optional)
- Data source: Manual extraction from interviews; future instrumentation planned
- Integration: Featured section on exec summary page (max visibility)

Next steps: validate workflows with Vu/Shubham/Elsie; build Phase 1 component.

— Decided by Apoc, Journey Mapper, Switch · Logged by Scribe
