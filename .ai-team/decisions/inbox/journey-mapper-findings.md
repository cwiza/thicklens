# Journey Mapper Findings — Project Orange

> **Analyst:** Journey Mapper  
> **Date:** 2026-02-13  
> **Source:** Interviews with Avi Arora, Elsie Nallipogu, Wen  
> **Scope:** All identifiable user journeys across the Orange ML training platform

---

## Journey: Onboarding (First Day → First Successful Job)

### Stages
1. **Access Provisioning** — Obtain security group access, YubiKey, Green account activation
   - Tools: Security groups, YubiKey hardware, Green account portal
   - Friction: Multi-step asynchronous approvals; physical hardware dependency with shipping delays
   - Evidence: "Must obtain a YubiKey, which can take a week to arrive if remote" — Wen

2. **Environment Setup** — Install WSL, configure dev environment, follow Getting Started wiki
   - Tools: WSL (Ubuntu 24.04), Getting Started wiki, support channel
   - Friction: Wiki is only resource; merging with existing environments is undocumented and risky
   - Evidence: "Most of my onboarding was this getting started wiki. That was basically just the only real point of contact other than the support channel." — Avi

3. **GPU Cluster Access** — Request and wait for cluster entitlements
   - Tools: Cluster admin process, support channel
   - Friction: ~1 week wait with no workaround; blocks all hands-on learning
   - Evidence: "It took like a week to even get a GPU cluster." — Avi

4. **First Training Job** — Attempt to run a sample/real training job to validate setup
   - Tools: Dev box, Orange CLI, training configs
   - Friction: No single "first successful job" path; users discover issues one-by-one ("peel the onion")
   - Evidence: "People understand parts but not how it all fits together." — Elsie

5. **Building Mental Model** — Develop understanding of platform concepts (clusters, queues, priorities, job lifecycle)
   - Tools: Teams chats, tribal knowledge, community calls
   - Friction: Takes up to 6 months; no holistic documentation exists
   - Evidence: "It takes up to six months to feel comfortable in Orange." — Elsie

### Friction Map
| Stage | Friction Type | Severity | Participants Affected |
|-------|--------------|----------|----------------------|
| Access Provisioning | Wait (hardware + approvals) | H | Wen |
| Environment Setup | Confusion (no docs for non-fresh installs) | M | Avi |
| GPU Cluster Access | Wait (blocking, ~1 week) | H | Avi, Elsie |
| First Training Job | Confusion (no guided path) | H | Elsie, Wen |
| Building Mental Model | Confusion / Context loss (fragmented docs) | H | Avi, Elsie, Wen |

### Key Insight
Onboarding is a weeks-long gauntlet of sequential blockers — each resolved only through tribal knowledge — with no clear "happy path" from zero to first successful job. All three participants independently described documentation as fragmented and reliant on social channels, meaning every new researcher re-discovers the same problems.

---

## Journey: Daily Workflow (Morning → End of Day)

### Stages
1. **GPU Availability Check** — Manually poll quota and cluster status each morning
   - Tools: `orange get quota` CLI, Grafana dashboards
   - Friction: Manual polling; no proactive notifications; scheduling burden falls on the researcher
   - Evidence: Wen manually checks "how many GPUs her team has across clusters" every morning — Wen

2. **Dev Box / Compute Provisioning** — Create or resume dev boxes, choose priority/cluster/GPU count
   - Tools: Dev box CLI, Peashooter (for RL jobs)
   - Friction: Each step manually configured; no automation; branch switching requires destroying and recreating dev boxes
   - Evidence: "Anytime you want to change branches you have to delete the dev box and make a new one." — Avi

3. **GPU Wait** — Wait for GPU allocation (minutes to days)
   - Tools: Teams bot notifications, auto-start scripts (team-built)
   - Friction: Wait time exceeds coding time; GPUs often provision overnight and are lost to inactivity timeout
   - Evidence: "Usually it takes more time for the GPU to actually be ready than it does for me to write the code." — Avi

4. **Code Preparation & Sync** — Write/modify code locally, sync to remote dev box or Peashooter pods
   - Tools: Local editor, SSH, code sync tooling
   - Friction: Manual context switches between local and remote environments; environment-specific commands
   - Evidence: "Modify code locally → Sync to Dev Box or Peashooter → SSH into the pods" — Wen

5. **Job Execution** — Launch training job with configured parameters
   - Tools: Training configs, Orange CLI, Peashooter
   - Friction: Heavy cognitive load from dozens of config parameters; model-specific settings undocumented
   - Evidence: "Requires modifications to model architecture for open-source models (took a week for QL3 renderer alone)" — Wen

6. **Monitoring** — Track job progress across multiple dashboards
   - Tools: Lemon, Grafana, Humil, Go, Weights & Biases, OneDB
   - Friction: 5–8 separate tools with inconsistent uptime; Lemon frequently down; no unified view
   - Evidence: "Lemon (core monitoring UI) is 'always down.' This is the #1 productivity blocker." — Wen

7. **End-of-Day Checkpoint** — Save work, note GPU status, prepare for potential overnight loss
   - Tools: External storage, Teams bot
   - Friction: Work not saved externally is lost on deallocation; "paused" status is misleading (actually destructive)
   - Evidence: "Any work that I had done here is lost unless I had saved it somewhere else." — Avi

### Friction Map
| Stage | Friction Type | Severity | Participants Affected |
|-------|--------------|----------|----------------------|
| GPU Availability Check | Manual step (daily polling) | M | Wen, Avi |
| Dev Box Provisioning | Manual step + destructive action (branch switch) | H | Avi, Wen |
| GPU Wait | Wait (unpredictable, hours to days) | H | Avi, Elsie, Wen |
| Code Sync | Context switch (local ↔ remote) | M | Wen |
| Job Execution | Confusion (config complexity) | H | Wen, Elsie |
| Monitoring | Context switch (5–8 tools) | H | Wen, Avi |
| End-of-Day Checkpoint | Data loss risk (destructive deallocation) | H | Avi |

### Key Insight
The daily workflow is defined more by GPU logistics than by actual ML research. Researchers spend their days polling, waiting, racing to use GPUs before timeout, and switching between fragmented tools — the platform forces them to be system operators rather than scientists.

---

## Journey: Training Job Lifecycle (Submit → Complete)

### Stages
1. **Configuration** — Define task, dataset, model, hyperparameters, tool configs
   - Tools: Training config files, Orange CLI / Peashooter
   - Friction: Dozens of parameters; no templates for common setups; model-specific renderer logic is tribal knowledge
   - Evidence: "How does job management even work?" — Elsie

2. **Submission** — Launch job on allocated GPU resources
   - Tools: Dev box CLI, Peashooter, SSH
   - Friction: No reliable queueing system; users don't understand submission mechanics
   - Evidence: "There is no clear or reliable queueing system; users don't know how job management works." — Elsie

3. **Running** — Job executes on cluster
   - Tools: Lemon, Grafana, Humil (for log monitoring)
   - Friction: Jobs can be preempted by higher-priority users without notice; half of allocated GPUs can be unusable
   - Evidence: "Sometimes half the GPUs aren't usable." — Elsie

4. **Failure Handling** — Diagnose and recover from job failures
   - Tools: Humil (logs), support channel, Teams chats
   - Friction: Failures are often opaque; default fix is "just rerun it"; no systematic diagnostics
   - Evidence: "Just rerun it — things go away by rerunning." — Elsie

5. **Completion & Results** — Collect training artifacts and metrics
   - Tools: Weights & Biases, OneDB, Go
   - Friction: Results scattered across tools; no unified results view
   - Evidence: Wen uses "OneDB / WandB to track overall results" requiring manual scripting and tool-switching — Wen

### Friction Map
| Stage | Friction Type | Severity | Participants Affected |
|-------|--------------|----------|----------------------|
| Configuration | Confusion (cognitive overload, no templates) | H | Wen, Elsie |
| Submission | Confusion (opaque queue mechanics) | H | Elsie, Wen |
| Running | Wait + data loss (preemption, unusable GPUs) | H | Avi, Elsie, Wen |
| Failure Handling | Confusion (opaque errors, "rerun" culture) | H | Elsie |
| Completion | Context switch (results across multiple tools) | M | Wen |

### Key Insight
The training job lifecycle has no reliable contract between user and system — researchers cannot predict when jobs will run, why they fail, or where results land. The "just rerun it" pattern reveals a platform where failure is expected but not explainable.

---

## Journey: Overnight GPU Allocation (Queue → Wake Up)

### Stages
1. **Pre-Sleep Queuing** — Provision dev boxes across multiple clusters before end of day
   - Tools: Dev box CLI, multiple cluster endpoints
   - Friction: Must queue on multiple clusters to maximize chances; manual setup for each
   - Evidence: "Queue multiple dev boxes; write code while waiting" — Avi

2. **Overnight Provisioning** — GPU allocated by system during off-hours
   - Tools: Cluster scheduler, Teams bot
   - Friction: Allocation timing unpredictable; often happens during sleep hours due to time zone differences
   - Evidence: "GPUs get allocated at midnight and by 6 AM we missed the window." — Elsie

3. **Inactivity Timer** — System begins 6-hour countdown with no user interaction
   - Tools: Teams bot (sends warnings)
   - Friction: Warnings go unseen while user sleeps; no way to pause or extend timer remotely
   - Evidence: "Teams bot sends repeated inactivity warnings" — Avi

4. **Deallocation** — GPU resources reclaimed; dev box state destroyed
   - Tools: Cluster scheduler
   - Friction: Destructive — all local work lost; user wakes to discover resources gone
   - Evidence: "You wake up in the morning and they are already gone." — Avi

5. **Morning Discovery** — User finds GPUs gone; must restart entire process
   - Tools: Teams notification history, dev box status
   - Friction: Emotional toll; wasted overnight wait; cycle repeats
   - Evidence: "You provision the dev box, you wait a bunch of time for it, and then it happens to get provisioned while you're asleep… that's just like a terrible feeling." — Avi

### Friction Map
| Stage | Friction Type | Severity | Participants Affected |
|-------|--------------|----------|----------------------|
| Pre-Sleep Queuing | Manual step (multi-cluster setup) | M | Avi |
| Overnight Provisioning | Wait (uncontrollable timing) | H | Avi, Elsie |
| Inactivity Timer | System design mismatch (human sleep vs. 6hr timer) | H | Avi, Elsie |
| Deallocation | Data loss (destructive, no auto-save) | H | Avi |
| Morning Discovery | Repeat cycle (restart from scratch) | H | Avi, Elsie |

### Key Insight
The overnight GPU cycle is the single most emotionally charged pain point — it represents a fundamental mismatch between system design (6-hour inactivity timeout) and human reality (8-hour sleep). Auto-start was unanimously identified as the highest-impact fix, but currently requires custom scripting.

---

## Journey: Monitoring & Debugging (Anomaly → Resolution)

### Stages
1. **Anomaly Detection** — Notice something wrong (slow training, pod crash, metric anomaly)
   - Tools: Lemon, Grafana, Weights & Biases
   - Friction: Must actively monitor; no proactive alerts for most failure modes; Lemon frequently down
   - Evidence: "Lemon (core monitoring UI) is 'always down.'" — Wen

2. **Log Investigation** — Search logs across pods for error details
   - Tools: Humil (log search), SSH to pods
   - Friction: Logs split across trainer and rollout worker pods; no unified log view
   - Evidence: Wen uses Humil for "log search across trainer and rollout worker logs" — Wen

3. **Metric Cross-Reference** — Check GPU utilization, sample throughput, training curves
   - Tools: Grafana (GPU/CPU), Go (per-sample), WandB (trends)
   - Friction: Each metric lives in a different tool; mental correlation required across 3–4 dashboards
   - Evidence: Researchers "context-switch constantly across 5–8 separate tools with inconsistent uptime, UX, and integration" — Wen

4. **Root Cause Determination** — Decide if issue is code, config, GPU, or platform
   - Tools: Teams chat, support channel, tribal knowledge
   - Friction: Often impossible to diagnose; default action is to rerun
   - Evidence: "Just rerun it — things go away by rerunning." — Elsie

5. **Resolution** — Fix code/config, rerun job, or escalate to support
   - Tools: Code editor, support channel, Teams
   - Friction: Escalations can take weeks (GBD 401 mini took ~2 months)
   - Evidence: "We were told GBD 401 mini worked — it didn't work for two months." — Elsie

### Friction Map
| Stage | Friction Type | Severity | Participants Affected |
|-------|--------------|----------|----------------------|
| Anomaly Detection | Tool instability (Lemon down) | H | Wen |
| Log Investigation | Context switch (multi-pod logs) | M | Wen |
| Metric Cross-Reference | Context switch (3–4 dashboards) | H | Wen, Avi |
| Root Cause Determination | Confusion (opaque failures) | H | Elsie, Wen |
| Resolution | Wait (escalation timelines) | H | Elsie |

### Key Insight
Debugging is the most tool-fragmented journey — researchers must mentally stitch together data from 5+ tools to form a picture the platform should provide natively. When that fails, the culture defaults to "just rerun," which masks systemic issues and erodes trust.

---

## Journey: Evaluation (Post-Training → Decision)

### Stages
1. **Evaluation Job Setup** — Configure and launch eval jobs against trained model
   - Tools: Eval scripts, Orange CLI, dev box
   - Friction: Manual scripting required; no streamlined eval pipeline
   - Evidence: Wen's evaluation "still requires manual scripting, switching tools, and interpreting metrics across multiple systems" — Wen

2. **Benchmark Execution** — Run across ~12 benchmarks
   - Tools: Eval infrastructure, GPU resources
   - Friction: Competes for same scarce GPU resources as training
   - Evidence: Wen uses "aggregated evaluation results over 12 benchmarks" — Wen

3. **Results Aggregation** — Collect and compare metrics across benchmarks and runs
   - Tools: OneDB, Weights & Biases
   - Friction: Results scattered; no single view for cross-run comparison
   - Evidence: Wen uses "OneDB / WandB to track overall results" — Wen

4. **Decision Making** — Determine whether to ship, retrain, or adjust
   - Tools: Spreadsheets, Teams discussions, judgment
   - Friction: No structured framework for go/no-go; relies on researcher intuition
   - Evidence: (Inferred from absence — no participant described a structured eval-to-decision process)

### Friction Map
| Stage | Friction Type | Severity | Participants Affected |
|-------|--------------|----------|----------------------|
| Eval Job Setup | Manual step (scripting required) | M | Wen |
| Benchmark Execution | Wait (GPU contention) | M | Wen |
| Results Aggregation | Context switch (multi-tool) | M | Wen |
| Decision Making | Confusion (no framework) | M | Wen |

### Key Insight
Evaluation is a "second-class citizen" in the Orange workflow — it reuses the same scarce GPU resources and fragmented tooling as training, with no dedicated pipeline or structured decision framework, making it easy to skip or shortcut under time pressure.

---

## Cross-Journey Friction Patterns

### Pattern 1: Tool Fragmentation (All Journeys)
Researchers use **8+ distinct tools** (Dev Box CLI, Peashooter, Lemon, Grafana, Humil, Go, WandB, OneDB, Teams, SSH) with no integration layer. Every journey requires context-switching between tools that don't share state, authentication patterns, or UX conventions.

**Affected participants:** Avi, Elsie, Wen  
**Severity:** High  
**Evidence:** "Researchers context-switch constantly across 5–8 separate tools with inconsistent uptime, UX, and integration." — Wen

### Pattern 2: GPU Scarcity as Universal Bottleneck (Daily, Training, Overnight, Evaluation)
GPU availability dominates every workflow. It determines when researchers can work, forces multi-cluster queuing strategies, causes overnight work loss, and creates competition between training and evaluation.

**Affected participants:** Avi, Elsie, Wen  
**Severity:** High  
**Evidence:** "Usually it takes more time for the GPU to actually be ready than it does for me to write the code." — Avi

### Pattern 3: Tribal Knowledge Dependency (Onboarding, Daily, Debugging)
Critical platform knowledge lives in Teams chats, personal checklists, and team scripts — not in documentation. Every user independently discovers the same workarounds.

**Affected participants:** Avi, Elsie, Wen  
**Severity:** High  
**Evidence:** "I only got the solution by posting in the support channel." — Avi; Wen "created a personal checklist because the real workflow is 'a mess.'" — Wen

### Pattern 4: Destructive System Behavior Without Safeguards (Daily, Overnight)
GPU deallocation destroys local state without auto-save, and the UI labels this "paused" — a misleading term for a destructive action. Users have no remote way to extend sessions or protect work.

**Affected participants:** Avi, Elsie  
**Severity:** High  
**Evidence:** "Any work that I had done here is lost unless I had saved it somewhere else." — Avi

### Pattern 5: Opacity of System Mechanics (Training, Debugging, Onboarding)
Users cannot form mental models of how job queuing, priority, cluster allocation, or failure recovery actually work. This creates learned helplessness ("just rerun it") and erodes platform trust.

**Affected participants:** Elsie, Wen  
**Severity:** High  
**Evidence:** "How does job management even work?" — Elsie

---

## Summary: Cross-Journey Friction Heatmap

| Journey | Tool Fragmentation | GPU Scarcity | Tribal Knowledge | Destructive Behavior | System Opacity |
|---------|-------------------|-------------|-----------------|---------------------|---------------|
| Onboarding | M | H | H | — | H |
| Daily Workflow | H | H | M | H | M |
| Training Job Lifecycle | M | H | H | H | H |
| Overnight GPU | M | H | — | H | M |
| Monitoring & Debugging | H | — | H | — | H |
| Evaluation | M | M | M | — | M |

**Legend:** H = High severity / pervasive impact, M = Medium, — = Not observed in this journey

---

## Top 3 Journey-Level Recommendations (for team discussion)

1. **Auto-start + job queuing** — Eliminates the overnight GPU cycle entirely and reduces daily GPU management burden. Unanimously requested. Addresses Patterns 2 & 4.

2. **Unified monitoring surface** — Consolidating Lemon, Grafana, Humil, Go, and WandB into a single view would collapse the most tool-fragmented journey (monitoring/debugging) and reduce context-switching in daily workflow. Addresses Pattern 1.

3. **End-to-end job lifecycle documentation** — A single, maintained document showing how jobs queue, schedule, run, fail, and recover would address the opacity that drives "just rerun it" culture and accelerate onboarding. Addresses Patterns 3 & 5.
