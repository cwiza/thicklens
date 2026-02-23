# UX Opportunity Board

> **Agent:** Opportunity Ranker — UX Opportunity Strategist
> **Corpus:** 3 interviews (Avi, Elsie Nallipogu, Wen)
> **Date:** 2026-02-13
> **Method:** Cross-referenced all three transcripts. Scored on Evidence (how many participants, quote specificity), Impact (time/frustration saved), and Frequency (how often users hit this). Opportunities where multiple participants independently described the same friction are ranked highest.

---

## 🟢 Quick Wins (high evidence, lower effort)

### 1. GPU Availability Notifications & Proactive Alerts
- **Evidence:** 3/3 participants, HIGH severity
  - Avi: "You wake up in the morning and they are already gone."
  - Elsie: "GPUs get allocated at midnight and by 6 AM we missed the window."
  - Wen: "No notifications when GPUs become available."
- **Impact:** Eliminates the single most-cited daily frustration — missed GPU windows. Users currently poll manually or miss allocations entirely, losing hours to days of potential compute time.
- **Frequency:** Daily. Avi says it happens "all the time." Elsie and Wen confirm the same pattern.
- **Why this is a Quick Win:** The Teams bot infrastructure already exists (Avi receives inactivity warnings). Extending it to send "GPU ready — start now" alerts is incremental, not greenfield.

### 2. Centralized "How Job Management Works" Documentation
- **Evidence:** 3/3 participants, MEDIUM-HIGH severity
  - Elsie: "How does job management even work?"
  - Elsie: "People understand parts but not how it all fits together."
  - Avi: "I only got the solution by posting in the support channel."
  - Wen: Created a personal checklist because the real workflow is "a mess."
- **Impact:** Reduces the ~6-month ramp time Elsie cited. Gives users a mental model instead of trial-and-error discovery. Cuts support channel volume.
- **Frequency:** Every new user (onboarding) + every time behavior is unexpected (ongoing).
- **Why this is a Quick Win:** This is a content problem, not an engineering problem. A single well-structured page covering the job lifecycle — queue → allocate → run → timeout → deallocate — would address the gap all three users described.

### 3. Clear "Destructive Action" Warnings on Dev Box State
- **Evidence:** 2/3 participants (Avi, Wen), HIGH severity
  - Avi: "Any work that I had done here is lost unless I had saved it somewhere else." System shows "paused" but behavior is destructive.
  - Wen: No indication when jobs are killed by higher-priority users.
- **Impact:** Prevents data loss and wasted work. The mismatch between UI state ("paused") and actual behavior ("destroyed") is a trust-breaking UX failure.
- **Frequency:** Every GPU deallocation event — multiple times per week per user.
- **Why this is a Quick Win:** UI label change + confirmation dialog before destructive transitions. Minimal engineering, maximum trust recovery.

---

## 🔵 High-Impact Investments (high evidence, higher effort)

### 1. Auto-Start / Job Queuing System with UI
- **Evidence:** 3/3 participants, HIGH severity — Avi named this as his #1 fix
  - Avi: "You provision the dev box, you wait a bunch of time for it, and then it happens to get provisioned while you're asleep… that's just like a terrible feeling."
  - Elsie: "There is no clear or reliable queueing system."
  - Wen: Each step is "manually configured" with no automation.
- **Impact:** Transforms the core workflow loop. Instead of humans racing to catch GPU windows, the system runs jobs when resources appear. Avi's team already built homegrown scripts proving the value — this productizes what power users have already validated.
- **Frequency:** Every training run. This is the critical path.
- **Dependencies:** Requires defining queue semantics (FIFO? priority-weighted?), handling preemption gracefully, and building a minimal UI for "submit job → auto-run when GPUs available." The auto-start library Avi referenced is the foundation.
- **Risk if delayed:** Teams will continue building divergent custom automation, increasing platform fragmentation.

### 2. Monitoring Consolidation (Unified Observability)
- **Evidence:** 2/3 participants (Wen, Avi), HIGH severity
  - Wen: Researchers switch between "5–8 separate tools" — Lemon, Grafana, Humil, Go, WandB, OneDB.
  - Wen: Lemon is "always down."
  - Avi: Uses Grafana dashboards + Teams bot + Weights & Biases separately.
- **Impact:** Context-switching across 5+ monitoring tools is the second-largest time sink after GPU waiting. A single pane showing job status + GPU metrics + logs + training curves would recover significant cognitive overhead.
- **Frequency:** Continuous during every active training run.
- **Dependencies:** Requires API integration across existing tools. Lemon reliability must be addressed first (or bypassed). Could start with a lightweight dashboard aggregating existing data sources.

### 3. Dev Box Branch Switching Without Destruction
- **Evidence:** 1/3 participants explicitly (Avi), but systemic
  - Avi: "Anytime you want to change branches you have to delete the dev box and make a new one."
  - Avi: Branch switching is "pretty common" — described as "annoying workflow."
- **Impact:** Eliminates forced reprovisioning (minutes to hours) for a common developer action. Dependencies are locked to commit hash at provision time — decoupling them would be a significant workflow improvement.
- **Frequency:** Multiple times per week for active researchers.
- **Dependencies:** Requires rethinking how dependencies are packaged — moving from provision-time binding to runtime resolution. This is an infrastructure change.

---

## 🟣 Long-Term Bets (emerging signal, strategic value)

### 1. OpenAI ↔ Microsoft Workflow Parity Investigation
- **Evidence:** 1/3 participants (Elsie), but strategically critical
  - Elsie: "Microsoft is one month behind and infrastructure differences cause platform drift."
  - Elsie questions whether OpenAI researchers face the same friction.
- **Why now:** The OE program window is closing. A side-by-side workflow comparison while access exists would reveal whether Orange's pain points are platform-specific or inherited. If OpenAI has solved problems Microsoft hasn't, those solutions may be portable. If not done now, the opportunity is lost.

### 2. Onboarding-to-First-Job Guided Experience
- **Evidence:** 3/3 participants describe onboarding friction, but each experienced it differently
  - Avi: "Most of my onboarding was this getting started wiki… the only real point of contact."
  - Elsie: "It takes up to six months to feel comfortable in Orange."
  - Wen: Weeks of delay (security groups, YubiKey, approvals) before any real work.
- **Why now:** With new interviews planned and more researchers onboarding, the cost of not fixing this compounds. An interactive "first successful job" guided path would reduce the 6-month ramp Elsie described. However, this requires stabilizing the underlying platform first (auto-start, docs, monitoring) — otherwise you're just guiding people into a mess faster.

### 3. Training Orchestration Agent (Config Generation + Launch)
- **Evidence:** 1/3 participants (Wen) provided deep detail; pattern is implicit in others
  - Wen: Dozens of config parameters, model-specific renderer logic, manual architecture modifications that "took a week for QL3 renderer alone."
- **Why now:** The cognitive load of configuring advanced training jobs is a barrier to velocity, but the problem space is large and under-constrained. This is a bet on AI-assisted workflow — an agent that takes intent ("train QN3 for Q-star") and generates configs. High value if feasible, but requires deep domain modeling and validation before investment.

---

## Prioritization Rationale

| Rank | Opportunity | Evidence | Impact | Frequency | Category |
|------|------------|----------|--------|-----------|----------|
| 1 | GPU Availability Notifications | 3/3 | HIGH | Daily | 🟢 Quick Win |
| 2 | Auto-Start / Job Queuing UI | 3/3 | CRITICAL | Every run | 🔵 Investment |
| 3 | Job Management Documentation | 3/3 | HIGH | Ongoing | 🟢 Quick Win |
| 4 | Monitoring Consolidation | 2/3 | HIGH | Continuous | 🔵 Investment |
| 5 | Destructive Action Warnings | 2/3 | HIGH | Weekly+ | 🟢 Quick Win |
| 6 | Dev Box Branch Switching | 1/3 | MEDIUM | Weekly | 🔵 Investment |
| 7 | Onboarding Guided Experience | 3/3 | MEDIUM | Per user | 🟣 Long-Term |
| 8 | OpenAI Parity Investigation | 1/3 | STRATEGIC | One-time | 🟣 Long-Term |
| 9 | Training Orchestration Agent | 1/3 | HIGH (if feasible) | Per job | 🟣 Long-Term |

**The pattern that demands attention:** GPU timing is not a GPU problem — it's a workflow design problem. All three participants independently described the same loop: wait → miss window → lose work → repeat. The top four opportunities (notifications, auto-start, docs, monitoring) all attack different facets of this single systemic failure. Fix them together and you transform the daily experience. Fix them in isolation and you get incremental relief at best.

---

*Analysis based on interview corpus as of 2026-02-13. Will require re-evaluation as new interviews are added.*
