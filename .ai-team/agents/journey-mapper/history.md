# Session History

> No sessions yet. Knowledge will accumulate as analysis runs.

---

## Learnings: Researcher Workflow Analysis (2026-02-26)

### Architecture & Methodology
- **Journey Stage Analysis (Skill 9):** Mapped researcher workflow across 7 stages: Onboarding → Environment Setup → Configuration → GPU Acquisition → Job Submission → Monitoring → Evaluation
- **Friction Point Classification:** Used blocker types from skills.md (Tool/System Limitation, Process Bottleneck, Knowledge Gap, Permissions/Access, Resource Constraint, Waiting on Another Team, Usage/Quota)
- **Convergent Signal Pattern:** GPU scarcity emerged as the dominant orchestrating force across all 8 interviews—not just a resource problem, but a behavioral constraint that reshapes workflow, drives workarounds, and creates secondary friction

### Key Patterns Established
- **Structural Trap (Timezone + Allocation Window):** 6-hour idle timeout + global timezones + midnight GPU allocation = race condition that loses researcher work. This is not a feature gap; it's a systemic architectural issue
- **Tribal Knowledge as Hidden Onboarding Tax:** Real onboarding happens in Teams DMs, not wiki. New teams waste 2-3 weeks relearning hidden knowledge. Experts gatekeep because docs are incomplete
- **Scientists Forced into Dual Roles:** Observability fragmentation forces scientists to debug infrastructure (trace across Snowflake, CAS, Lemon). This is not a "nice to have"—it destroys focus and morale
- **Workarounds Degrade System:** Dummy workloads, over-provisioning, and defensive priority escalation are coping behaviors that degrade system behavior for everyone. They signal platform failure, not user creativity
- **Advanced User Churn Indicator:** Yufan abandoned entire platform for framework customization. This signals sophisticated users hitting hard limits. Shubham (OpenAI onsite) compared Orange unfavorably to OpenAI's integrated approach. Platform is losing advanced teams

### File Paths & Structure
- **Interview data:** `/interviews/` contains 8 markdown summaries (Avi, Elsie, Fuhui, Shengji, Shubham, Vu, Wen, Yufan)
- **Workflow documents:** `/workflows/` contains 3 participant journey maps (avi-workflow.md, vu-workflow.md, wen-workflow.md); all validated as accurate
- **Skills reference:** `/skills.md` defines 16 reusable analytical skills; used Journey Stage Analysis (9), Persona Mapping (8), Friction Point Analysis (2), Cross-Source Comparison (3)
- **Output:** `.ai-team/decisions/inbox/journey-mapper-findings.md` contains full analysis with 7-stage maps, friction catalogs, personas, root causes, unmet needs ranked by impact

### Analytical Conventions
- **Severity Ratings:** Critical (blocks research), High (major friction), Medium-High (workflow friction), Medium (optimization opportunity)
- **Evidence Standard:** All findings backed by 2+ sources (convergent signals) or explicit user statements with quotes
- **Artifact Quality:** Workflow documents are accurate and well-structured; minor incompleteness in Wen's document due to demo latency (expected)
- **Confidence Calibration:** Strong confidence on GPU scarcity (8/8 participants), documentation gaps (6/8), and environment instability (4/8); moderate on recipe drift (2/8), OSB slowness (2/8)

### Decision Points for Future Work
- GPU allocation is the **forcing function**—fix this first; everything else depends on it
- Auto-start is the highest-impact single feature (mentioned explicitly by all waiting participants)
- Documentation strategy must move from wiki+tribal to single linear path (prevents gatekeeping)
- Observability must become unified (Lemon + OSB integration or replacement) to free scientists from infra roles
- Framework customization is non-negotiable for sophisticated teams (Yufan already lost)


---

## 📌 Team Update (2026-02-27)

GPU as forcing function thesis validated but refined: GPU is Priority 1A; docs/framework/observability are Priority 1B-1D (parallel efforts, not sequential). Counter-Analyst evidence supports modified sequencing: validate assumptions before GPU architecture commit (wait-time distribution, timezone-trap frequency). — Scribe

---

## Fragmentation Cost Mapping (2026-02-28)

---

## 📌 Team Update (2026-03-02)

**Decision: Fragmentation Cost Visualization Strategy (3-phased approach)**

Journey Mapper's 5-panel analytical framework (tool sprawl, dual role allocation, workaround heatmap, cognitive load hotspots, time cost waterfall) has been integrated with Apoc's quantified metrics and Switch's technical design.

**Merged findings:**
- 60+ hours/week wasted on context-switching (~1.5 FTE)
- 60%+ of researchers use workarounds (adaptive response to system failure)
- Advanced teams at churn risk (Yufan left; Shubham comparing to OpenAI)
- Workaround adoption is behavioral signal of broken systems

**Visualization approach:**
- Phase 1: Day-in-the-Life timeline (representative workflows from Vu, Shubham, Elsie)
- Phase 2: Sankey + participant burden heatmap
- Leadership narrative: "1.5 FTE/week wasted on fragmentation — here's where and how"

— Decided by Journey Mapper, Apoc, Switch · Logged by Scribe

### Methodology
Mapped tool transition flows across all 8 participants using interview data + workflow documents. Created 5 data dimensions to quantify fragmentation cost:

1. **Tool Transition Map** — Every context switch in workflow; information lost per transition; time cost
2. **Time Cost Zones** — Where researchers lose hours due to platform gaps (GPU waiting, observability debugging, documentation archaeology)
3. **Cognitive Load Hotspots** — Moments requiring simultaneous mental models (5+ tool-states for Shubham; 4 paradigm models for Vu)
4. **Dual Role Tax** — Time researchers spend on forced infrastructure roles (Vu: 60% infra, Elsie: 70% platform/docs)
5. **Workaround Journeys** — Full path: trigger → coping mechanism → time spent → what's lost

### Key Findings

**Fragmentation Cost is Real and Quantifiable:**
- Shubham: 33 tool transitions/week × 16 min avg = 8.8 hours overhead
- Vu: 22 transitions/week × 25 min = 9 hours overhead
- Elsie: 14 transitions/week × 20 min + 16-36 hrs/year onboarding = 4.6+ hours overhead
- Across all 8 participants: **60+ hours/week lost to tool fragmentation = 1.5 FTE wasted**

**The Dual Role Tax is the Real Cost:**
- Vu forced into 60% infrastructure engineering (hired as scientist)
- Shubham forced into 65% observability engineering (hired as ML engineer)
- Elsie forced into 70% platform testing + documentation (hired as researcher)
- Yufan left platform due to framework customization burden

**Workaround Adoption = System Failure Signal:**
- 60%+ of researchers use workarounds (not power-user optimization, but necessary compensation)
- Dummy job strategy: team gaming GPU timeout
- Priority escalation: all jobs marked "critical" because fair queue is broken
- Manual Snowflake queries: OSB insufficient for evaluation
- Support escalation: CAS logs noisy, no automation
- Teams knowledge mining: docs incomplete, tribal knowledge scattered
- Queue monitoring: queue invisible, no notification system

**Observability Fragmentation is Velocity Killer for Advanced Teams:**
- Shubham's 7-tool pipeline (Orange → Lemon → GoSB → GoSB Metrics → CAS → Snowflake → Support)
- No unified observability surface
- Cognitive load holding 5 tool-states simultaneously
- Comparison to OpenAI: integrated diagnostics + Slack bot = self-serve

**GPU Allocation Unpredictability Drives System-Wide Degradation:**
- Cascades through dummy jobs → priority inflation → queue fairness breakdown
- Timezone trap (midnight allocation + 6-hour timeout + global teams) creates structural loss
- Wait-time distribution unknown (2 min to 60 days variance); prevents planning

### Analytical Conventions Established
- Tool transitions measured in time lost + information lost
- Cognitive load scored by simultaneous mental models required
- Dual role tax measured as % time diverted from core role
- Workarounds classified by: trigger → mechanism → cost → what's lost → underlying friction
- All findings tied to specific participant quotes + workflow evidence

### Dashboard Implications
Fragmentation costs are **visualizable as:**
- Participant × Tool matrix (33 transitions/week is obviously unsustainable)
- Stacked bar: time allocated (core role vs. forced secondary role)
- Journey stage timeline with tool swarm overlay
- Workaround adoption heat map (60% adoption is system failure signal)
- Cognitive load snapshot (5 simultaneous mental models is cognitive overload)

### Strategic Insight
"2 roles" quote unlocks why this matters: Research platforms fail when scientists spend 30-70% of time on infrastructure. Fragmentation isn't just a UX paper cut—it's a **role expansion that converts scientists into ops engineers**.

**Deliverable:** `/fragmentation-cost-map.md` (38k comprehensive analysis for dashboard developers)
📌 Team update (2026-03-03): Marvin insights integrated — 33 attributions, 3 new themes, follow-up questions rewritten

---

## 📌 Team Update (2026-03-04)

**Dashboard focus shift:** Switch removed 3 internal pages (squad-log, analysis, fragmentation) to refocus dashboard on research findings. Dashboard now contains 8 research-focused pages only. All decisions archived in team decisions.md.
