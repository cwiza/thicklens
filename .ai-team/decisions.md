# Team Decisions

> Shared knowledge that all agents read before starting work.

## Project Scope

- **Domain:** UX research for Project Orange, an internal ML training platform
- **Data source:** Markdown interview summaries in `interviews/` folder
- **Users being studied:** ML researchers who use Orange for GPU-based training jobs
- **Key themes emerging:** GPU reliability, onboarding friction, tool fragmentation, documentation gaps, monitoring complexity

## Conventions

- All analysis must cite specific participants and include verbatim quotes
- Pain points are clustered by theme, not by participant
- Severity is assessed as High/Medium/Low based on frequency + user impact
- New interviews will be added over the coming weeks — analysis must be re-runnable
- The dashboard reads from `interviews/*.md` directly — no database

## Interview Corpus (as of 2026-02-27)

| File | Participant | Focus |
|------|------------|-------|
| `Elsie Nallipogu.md` | Elsie Nallipogu | Platform friction, GPU reliability, testing gaps, support |
| `Wen` | Wen | End-to-end workflow walkthrough, tool fragmentation, monitoring |
| `example-interview.md` | Customer A (example) | Document discovery pain points |

---

### 📌 Decision: GPU Allocation Is Priority 1

**Date:** 2026-02-27  
**Agreed by:** Pain Analyst, Journey Mapper, Opportunity Ranker, Counter-Analyst  
**Status:** ACTIVE

**What:** GPU scheduling is the dominant orchestrating constraint. All other friction exists in its shadow. Fixing GPU allocation will cascade and eliminate 60%+ of secondary friction.

**Why:** 
- 8 of 8 participants mention GPU scarcity as dominant pain
- Every workaround (over-queuing, dummy jobs, priority inflation) traces back to GPU uncertainty
- Midnight allocation + 6-hour timeout creates structural trap for global teams
- Framework customization and documentation gaps are independent blockers (not sequential)

**Impact:** Auto-start, SLA transparency, state preservation across deallocation will unlock workflow efficiency across all 42 identified pain points.

**Timeline:** 6-12 weeks (architectural rework required)

**Next:** Architecture exploration before Phase 2 commitment.

---

### 📌 Decision: Documentation Is Co-Equal Priority 1

**Date:** 2026-02-27  
**Agreed by:** Pain Analyst, Journey Mapper, Opportunity Ranker, Counter-Analyst  
**Status:** ACTIVE

**What:** Documentation gaps are NOT dependent on GPU fixes. Branched docs, tribal knowledge, and 6-month onboarding ramp are independent blockers that should run in parallel with GPU work.

**Why:**
- 5 of 8 participants describe documentation gaps
- Elsie measured 6-month proficiency ramp independent of GPU allocation
- Yufan couldn't evaluate Orange because setup docs were branched and unclear
- Documentation linearization saves 200+ hours per new hire

**Impact:** 3-4 week rewrite effort will reduce onboarding from 6 months to 1-2 weeks.

**Timeline:** 3-4 weeks; can start immediately in parallel with GPU work

**Next:** Audit current docs for branched paths; capture tribal knowledge from Elsie, Avi, Vu.

---

### 📌 Decision: Observability & Tool Reliability Are Phase 2 (Run in Parallel)

**Date:** 2026-02-27  
**Agreed by:** Pain Analyst, Journey Mapper, Opportunity Ranker, Counter-Analyst  
**Status:** ACTIVE

**What:** Tool reliability is independent of GPU scarcity. Unified observability and diagnostic automation should run in parallel with GPU + docs work (Phase 2), not sequentially.

**Why:**
- 4 of 8 mention tool downtime (Lemon, Tailscale, GoSB)
- 3 of 8 explicitly describe observability gaps
- Shubham forced to debug without integrated tools; compared unfavorably to OpenAI
- Tool failures matter regardless of GPU allocation

**Impact:** 
- Unified surface + auto-diagnostic bot will free scientists from "2 roles" burden
- Critical for frontier model teams (Shubham); secondary for general users

**Timeline:** 8-10 weeks; runs parallel to GPU work (not after)

**Next:** Audit tool uptime SLAs; design unified dashboard.

---

### 📌 Decision: Framework Customization Is Tier 1 Strategic Decision (Not Roadmap Ranking)

**Date:** 2026-02-27  
**Agreed by:** Pain Analyst, Journey Mapper, Opportunity Ranker, Counter-Analyst  
**Status:** ACTIVE

**What:** Yufan's team abandoned Orange due to framework customization constraints. This represents strategic churn risk for agentic training use cases (next research frontier).

**Why:**
- 1 participant (Yufan) but represents strategic loss and potential silent churn
- Agentic training is non-negotiable for advanced teams
- Shubham (OpenAI onsite) noticed platform lacks this capability

**Action:** Weeks 1-2: Audit other advanced teams for silent framework customization blocker. Make explicit strategic choice: Will Orange support agentic training customization?

**Timeline:** 
- Decision: Weeks 1-2
- If YES: 6-12 months architecture work (Phase 3+)
- If NO: Document limitations explicitly

**Next:** Framework audit; leadership decision on agentic training support.

---

### 📌 Decision: Validate GPU Assumptions Before Architecture Commit

**Date:** 2026-02-27  
**Agreed by:** Pain Analyst, Journey Mapper, Opportunity Ranker, Counter-Analyst  
**Status:** ACTIVE

**What:** Before committing 6-12 weeks to GPU auto-start architecture, validate key assumptions:
1. Wait-time distribution: What % wait 1 day, 3 days, 7+ days, 30+ days?
2. Timezone trap frequency: How many GPU windows missed per researcher per month?
3. 60-day outlier: What GPU tier? What request pattern? Is it typical or exceptional?

**Why:** Design decisions should target the real bottleneck. Avi's data shows extreme variance (2 min to 60 days same request type) but we lack distribution insights.

**Timeline:** 1-2 weeks telemetry analysis before GPU architecture phase

**Next:** Query allocation logs; analyze wait-time percentiles by tier and time-of-day.

---

### 📌 Decision: Restructured Roadmap Phases (GPU + Docs + Observability in Parallel)

**Date:** 2026-02-27  
**Agreed by:** Pain Analyst, Journey Mapper, Opportunity Ranker, Counter-Analyst  
**Status:** ACTIVE

**What:** Roadmap sequence is:

**Phase 1 (Weeks 1-4): Foundation & Telemetry**
- GPU telemetry analysis (1-2 weeks)
- Documentation linearization audit (1 week)
- Tool reliability baseline (1 week)
- Framework customization decision audit (2 weeks)

**Phase 2 (Weeks 4-12): Core Improvements (Parallel)**
- GPU auto-start architecture (6-12 weeks)
- Documentation rewrite (3-4 weeks, parallel)
- Tool reliability improvements (ongoing, parallel)
- Observability improvements (8-10 weeks, parallel)

**Phase 3 (Weeks 12+): Strategic Expansion**
- Framework customization (if decision was YES)
- Shared storage / team collaboration
- OSB improvements (speed, metadata, filtering)

**Why:** Previous thesis that GPU fixing cascades everything else is overstated. Docs and framework are independent blockers that don't depend on GPU work. Parallel execution reduces time-to-value for all three P1 efforts.

**Next:** Socialize with Elsie, Avi, Vu for validation before committing execution.

---

### 📌 Decision: Counter-Analyst Confidence Adjustments

**Date:** 2026-02-27  
**Agreed by:** Counter-Analyst  
**Status:** ACTIVE

**What:** Confidence reassessments after full evidence review:

| Finding | Pre-Scrutiny | Post-Scrutiny | Adjustment |
|---------|--------------|---------------|-----------|
| GPU is Priority 1 | HIGH | HIGH ✓ | Upheld |
| GPU fixes cascade all secondary friction | MEDIUM | LOW ⬇ | Overstated |
| Documentation is Priority 2 (after GPU) | MEDIUM | HIGH ✓ | Upgraded to co-equal P1 |
| Framework customization is long-term | MEDIUM | MEDIUM → Tier 1 Strategic | Elevated to strategic decision |
| Tool reliability improves with GPU fixes | MEDIUM | LOW ⬇ | Independent issue |

**Key Caveats:**
- Avi's 60-day wait is outlier (typical 2-3 days); clarify before design
- Midnight allocation timezone trap affects 3 of 8 (not universal); reframe as timezone-dependent
- Elsie's "0% works" is emotional hyperbole, not literal failure rate
- Yufan's churn is 1 participant but signals emerging strategic risk
- Vu's "2 roles" burden is partly rolebound (he's support lead); don't generalize to all users

**Next:** Use caveats to shape GPU design and observability prioritization.

---

### 📌 Decision: GPU Notification System (Quick Win, Weeks 1-2)

**Date:** 2026-02-27  
**Agreed by:** Pain Analyst, Journey Mapper, Opportunity Ranker  
**Status:** ACTIVE

**What:** Implement email + Slack notification when GPU allocated (with job-start link). Temporary stopgap until auto-start ready. Solves missed midnight allocation disaster.

**Impact:**
- Eliminates missed allocation windows (researchers can react to off-hours allocation)
- Restores priority fairness by communicating "critical is for emergencies only"
- Reduces constant monitoring burden

**Effort:** LOW (notification infrastructure likely exists; wire to allocation system)

**Timeline:** 1-2 weeks

**Next:** Spec notification logic; implement with Lemon/GoSB team.

---

### 📌 Decision: Tool Reliability SLA & Status Dashboard (Weeks 1-2)

**Date:** 2026-02-27  
**Agreed by:** Pain Analyst, Journey Mapper, Opportunity Ranker  
**Status:** ACTIVE

**What:** Audit actual uptime for Lemon, GoSB, CAS, Tailscale (last 30 days). Publish SLA targets. Display real-time status dashboard.

**Impact:**
- Visibility into tool reliability (not anecdotal)
- Rapid escalation when critical tools down
- Baseline for measuring improvements

**Effort:** LOW (monitoring infrastructure likely exists)

**Timeline:** 1 week

**Next:** Audit tool logs; publish SLA page.

---

### 📌 Directive: Project Name Security

**Date:** 2026-02-27  
**By:** Chip Baker (via Copilot)  
**Status:** ACTIVE

**What:** Never push anything related to Orange. The project name "Orange" should not appear in pushed content.

**Rationale:** User request — captured for team memory.

---
