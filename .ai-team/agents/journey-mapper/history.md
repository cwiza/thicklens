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
