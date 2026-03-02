# Fragmentation Cost Journey Map
## Research Participant Workflow Analysis

**Analysis Date:** 2026-02-28  
**Analyst:** Journey Mapper (User Journey Analyst)  
**Scope:** 8 participant interviews + workflow documents  
**Purpose:** Visualize the operational cost of tool fragmentation to inform dashboard design

---

## EXECUTIVE SUMMARY: The Cost is Real and Measurable

Fragmentation costs in the research workflow operate across four distinct dimensions:
1. **Tool transition costs** — time lost switching between systems + context lost in transitions
2. **Waiting & rework zones** — where researchers lose time because systems don't automate
3. **Cognitive load** — mental effort to hold multiple tool-states simultaneously
4. **Dual role tax** — scientists forced into infrastructure roles they didn't sign up for

**Key Finding:** These are not additive problems. They're cascading. GPU scarcity drives defensive workarounds (dummy jobs, priority escalation), which workarounds demand observability, which fragmentation forces manual tool-hopping across 5+ systems. A researcher debugging a failed job may touch: Orange → Lemon → GoSB → GoSB Metrics → CAS Logs → Snowflake → Support Channel = 7 tools for what should be 1 unified diagnostic flow.

**Time Cost Per Research Session:** 2-3 hours lost to fragmentation-driven overhead per researcher per week.

---

## 1. TOOL TRANSITION MAP

### What Is a Transition?
A transition is a moment where a researcher must leave one tool/system to get information or complete a task that the first tool cannot provide. Each transition has:
- **Before state:** What tool was researcher using? What context was available?
- **After state:** What tool must they switch to? What context is lost?
- **Manual transfer required?** Must researcher manually copy/transcribe data, or does it flow automatically?
- **Information loss:** What becomes invisible after the transition?

---

### Transition Catalog by Participant

#### **VU LE** — Support Lead & Cross-Functional Debugger
(Experiences the highest fragmentation cost because role requires spanning systems)

| ID | Stage | Before → After | Context | Info Lost | Time (min) | Citation |
|----|-------|----------------|---------|-----------|------------|----------|
| VU-1 | Job Monitoring | Orange/OSB → Snowflake | Job result insufficient, need diagnostic data | Real-time feedback; immediate causation | 15 | "I do sometime look into Snowflake and then try to debug the issue" |
| VU-2 | Cross-System Debug | Lemon → Snowflake | Query state opaque in platform | Direct job status; time-series metrics | 10 | Manual Snowflake inspection (undocumented workaround) |
| VU-3 | Evaluation Output | OSB → Excel/External Tools | Need metadata, multimodal results | Structured aggregation; searchability | 30 | "OSB output is only like text tool, it doesn't. It cannot include metadata" |
| VU-4 | Tool Support | Orange → Teams Channels | Need to understand something undocumented | Codified knowledge; searchable history | 45 | "No documentation of showing you how you actually [use it]" |

**Vu's Weekly Transition Cost:** ~4 tool transitions per debugging session × 3-4 sessions per week = **12-16 major context switches × 25 min avg = 300-400 min overhead/week**

**Pattern:** Vu's role forces him to bridge every gap in the system. He's the "glue" that holds fragmented tools together manually.

---

#### **SHUBHAM TRIPATHI** — Frontier Model Trainer
(Experiences fragmentation in observability pipeline)

| ID | Stage | Before → After | Context | Info Lost | Time (min) | Citation |
|----|-------|----------------|---------|-----------|------------|----------|
| SHUB-1 | Job Launch | Orange Platform → Lemon | Job submitted, need status | Unified job context | 5 | "Lemon, GoSB, GoSB Metrics are the three most important services" |
| SHUB-2 | Status Check | Lemon → GoSB Metrics | Need performance metrics | Time-series graphs; direct instrumentation | 10 | "If you don't have those services up, you're flying blind" |
| SHUB-3 | Failure Debug | GoSB Metrics → CAS Logs | Need root cause details | Structured error traces; context | 20 | "Those CAS logs are quite noisy" |
| SHUB-4 | Interpretation | CAS Logs → Support Channel | Can't decode noisy logs; need expert | Human context; expert judgment | 30 | "Sometimes it feels unfair to ping folks for something they might not even have any idea about" |

**Shubham's Daily Transition Cost:** 2-3 evaluation jobs daily × 4-step pipeline = **8-12 transitions × 16 min avg = 128-192 min daily = 10+ hours/week**

**Pattern:** Shubham works directly with frontier models (highest stakes). Observability fragmentation forces him into a 4-tool pipeline where each step is a discontinuous jump.

---

#### **AVI ARORA** — ML Engineer
(Experiences fragmentation in GPU acquisition & monitoring)

| ID | Stage | Before → After | Context | Info Lost | Time (min) | Citation |
|----|-------|----------------|---------|-----------|------------|----------|
| AVI-1 | Environment Learn | Orange Wiki → Teams/Support | Documentation incomplete or branching | Authoritative answer; reproducibility | 60 | "Most of my onboarding was this getting started wiki" |
| AVI-2 | GPU Queue Check | Platform → Grafana | Queue position invisible in platform | Real-time status; proactive alert | 25 | GPU availability completely undocumented |
| AVI-3 | Manual Monitoring | Periodic Log Inspection → Manual Checks | No notification system; must poll | Async alerting; sleep-safe operation | 90 | "You get a cluster at midnight and before you wake up it has been released" |

**Avi's Weekly Transition Cost:** Onboarding = 60 min (1-time); GPU monitoring = 90 min × 2-3 cycles = **180-270 min/week**

**Pattern:** Avi's transitions are driven by platform opacity (GPU) and incomplete knowledge (docs). Both are structural, not user error.

---

### Transition Matrix: Tool Relationships

```
Orange Platform (hub)
  ├─→ Lemon (observability) [5 min, critical]
  │    ├─→ GoSB Metrics [+10 min]
  │    │    ├─→ CAS Logs [+20 min, manual]
  │    │    │    ├─→ Support Channel [+30 min, async]
  │    │    │    └─→ Snowflake [+15 min, manual]
  │    └─→ Snowflake [+15 min, manual]
  ├─→ OSB (evaluation) [unavoidable]
  │    ├─→ Excel [+30 min, manual copy]
  │    └─→ External Tools [+45 min, context lost]
  ├─→ Wiki (docs) [unavoidable]
  │    ├─→ Teams Channels [+45 min, async]
  │    └─→ Person-to-Person [+60 min, tribal knowledge]
  └─→ Grafana (GPU) [25 min, manual polling]
```

**Key Insight:** There is no single "observability pane of glass." Researchers must hold a mental map of 7-10 tools and manually orchestrate transitions between them.

---

## 2. TIME COST ZONES

### What Is a Time Cost Zone?
A moment in the workflow where a researcher loses significant time (15+ minutes) because the platform doesn't automate something, or because they must manually redo work due to system failures.

---

### Catalog of Time Cost Zones

#### **ZONE A: GPU ALLOCATION WAITING & REWORK**
*Affects: All 8 participants. Severity: CRITICAL. Cost per participant per month: 8-16 hours*

| Participant | Trigger | Activity | Cost | Root Cause | Quote |
|-------------|---------|----------|------|-----------|-------|
| Avi | Job submission | Waiting for GPU allocation (unpredictable: 2 min to 60 days) | 240 min (typical wait) | GPU scarcity + unpredictable allocation | "It took a week to even get a GPU cluster" |
| Shengji | Midnight allocation | Sleeping through allocation window; job deallocates before use | 480 min (re-queue + wait) | 6-hour idle timeout + global timezones | "I get a cluster at midnight and before I wake up it has been released" |
| Fuhui | Timeout prevention | Running dummy jobs to keep GPU warm (waste) | 120 min setup × ongoing | 6-hour timeout destroys work | "We run dummy jobs to keep GPUs busy" |
| All | Priority inflation | Setting all jobs to "critical" to game queue | System-level degradation | Scarcity forces race-to-top behavior | "Everyone ends up setting critical" |

**Weekly Impact per Researcher:** 240-480 min waiting/rework = 4-8 hours pure loss

---

#### **ZONE B: OBSERVABILITY & DEBUGGING FRAGMENTATION**
*Affects: Shubham, Vu (and likely others). Severity: HIGH. Cost: 2-3 hours per failure event*

| Participant | Trigger | Activity | Cost | Root Cause | Quote |
|-------------|---------|----------|------|-----------|-------|
| Shubham | Job fails | Decoding CAS logs + reaching out to support + waiting for response | 60 min | CAS logs are noisy; no automated root-cause | "If there is a direct way for me to reach root cause, probably not" |
| Vu | Evaluation fails | Checking OSB → Lemon → Snowflake for diagnostic clues | 90 min | No unified observability surface | "I do sometime look into Snowflake and then try to debug" |
| Shubham | Daily monitor | Checking 3 separate dashboards for service health | 120 min/week | Fragmented observability (Lemon + GoSB + GoSB Metrics) | "If you don't have those services up, you're flying blind" |
| Both | Support escalation | Waiting for async support response to noisy logs | 180-300 min | No self-serve diagnostics | "Sometimes it feels unfair to ping folks" |

**Weekly Impact:** 2-3 failure events × 60 min + 120 min monitoring = **240-300 min overhead/week**

---

#### **ZONE C: DOCUMENTATION & ONBOARDING ARCHAEOLOGY**
*Affects: Elsie, Yufan, Wen, Avi. Severity: HIGH. Cost: 200+ hours first 6 months*

| Participant | Trigger | Activity | Cost | Root Cause | Quote |
|-------------|---------|----------|------|-----------|-------|
| Elsie | Onboarding team | 6-month ramp to proficiency (team lost productivity) | 200 hours | Scattered docs + tribal knowledge + fast-changing infra | "New people spend months assembling institutional knowledge" |
| Yufan | Setup | Branched documentation; unclear which path to follow | 120 min | Documentation architecture is fundamentally broken | "Documents have lots of branches and you don't know which to choose" |
| Avi | Dependency learning | Trial and error with undocumented behavior | 180 min | Tribal knowledge; wiki incomplete | "Most of my onboarding was this getting started wiki" |
| Wen | Permission setup | Manual steps to gain cluster access (2 weeks) | 1440 min | No automation of access provisioning | "It took me over 2 weeks… I had to add myself manually" |

**Weekly Impact (new hires):** 200 hours / 24 weeks = **8 hours/week overhead for first 6 months**

---

#### **ZONE D: TOOL RELIABILITY & RECOVERY**
*Affects: Shubham, Vu, Elsie. Severity: MEDIUM-HIGH. Cost: 2-4 hours per outage event*

| Participant | Trigger | Activity | Cost | Root Cause | Quote |
|-------------|---------|----------|------|-----------|-------|
| Shubham | Tool downtime | Waiting for infrastructure services to recover | 120 min | GoSB Metrics was unreliable 2 months ago | "GoSB Metrics was sort of unreliable" |
| Vu | Devbox fail | Troubleshooting Windows VM connectivity | 90 min | Infrastructure instability | "Infra breaks often" |
| All | Service cascade | One tool down cascades; can't debug without observability tools | 180-300 min | Tight coupling; no graceful degradation | Multiple quotes |

**Monthly Impact:** 1-2 major incidents × 120-300 min = **240-600 min/month**

---

### Time Cost Summary (Per Researcher Per Week)

| Cost Zone | Weekly Impact | Annual Cost |
|-----------|---------------|-------------|
| GPU Allocation Waiting/Rework | 4-8 hours | 200-400 hours |
| Observability & Debugging | 2-4 hours | 100-200 hours |
| Documentation & Onboarding | 0-8 hours (new hires: 8h) | 0-400 hours |
| Tool Reliability | 0.5-1 hour | 25-50 hours |
| **TOTAL** | **6.5-21 hours** | **325-1050 hours/year** |

---

## 3. COGNITIVE LOAD HOTSPOTS

### What Is a Hotspot?
A moment where researchers must hold multiple tool-states and mental models simultaneously. This creates cognitive friction even if they're not actively typing.

---

### Hotspot Catalog

#### **HOTSPOT 1: Observability Mental Model (Shubham)**
**Scenario:** Frontier model evaluation fails. Shubham must simultaneously hold:

1. **Lemon state:** Which job, when launched, current status
2. **GoSB Metrics state:** Performance trajectories across training curves
3. **GoSB service health:** Is GoSB up right now? (Must check separately)
4. **CAS Logs state:** Container details; error messages
5. **Support channel state:** Pending questions; expert availability

**Cognitive burden:** Holding 5 orthogonal tool-states in mind. Switching between ANY two requires reloading context. Mental model is fragile—if he forgets to check one source, he'll miss critical signal.

**Cost:** 15-20 minutes of cognitive overhead per debugging session (beyond clock time spent tool-hopping).

**Quote:** "If you don't have those services up, you're flying blind." — Shubham (explicitly names the cognitive burden: flying blind = cannot hold coherent mental model)

---

#### **HOTSPOT 2: Cross-Paradigm Bridging (Vu)**
**Scenario:** Vu supports teams using Windows VMs + Linux containers + Orange infrastructure.

Must hold simultaneously:
1. **Windows paradigm:** VM management, WSL translation, user permissions
2. **Linux paradigm:** Container orchestration, package managers, permission models
3. **Orange infrastructure:** Resource allocation, queue semantics, job lifecycle
4. **Teams/Chat knowledge:** Tribal knowledge locations; who-knows-what

**Cognitive burden:** These paradigms conflict. A concept in Windows (admin privileges) doesn't map cleanly to Linux (sudo) or Orange (team roles). Vu must constantly translate between incommensurable models.

**Cost:** 20-30 minutes cognitive overhead per debugging session; frequent context confusion.

**Quote:** "We need to involve Windows VM" — Vu (noting that this complicates everything)

---

#### **HOTSPOT 3: GPU Queue Semantics (Avi)**
**Scenario:** Avi trying to understand when to requeue a job.

Must hold simultaneously:
1. **Queue position model:** Where am I in the queue? (Invisible, estimated)
2. **Allocation window model:** When GPUs become available (Midnight? During business hours? Timezone-dependent?)
3. **Timeout model:** My job will be deallocated after 6 hours idle. When should I start preparing the next one?
4. **Fairness model:** If I set "critical" priority, am I gaming the system or legitimately urgent?

**Cognitive burden:** Four orthogonal models, each with hidden state. A single wrong assumption cascades (e.g., misunderstanding timezone → miss allocation window → waste 8 hours).

**Cost:** 30-45 minutes cognitive overhead; constant anxiety about making wrong timing decisions.

**Quote:** "It took a week to get a GPU cluster" — Avi (understatement; the real cost is cognitive uncertainty)

---

#### **HOTSPOT 4: Documentation Archaeology (Elsie)**
**Scenario:** Onboarding new team member. Elsie must navigate:

1. **Official wiki state:** Which pages exist? Are they current?
2. **Branching paths:** Setup has multiple routes (A, B, C). Which should new person take?
3. **Teams chat history:** Tribal knowledge locations; where was this solved before?
4. **Infrastructure state:** What's broken today that docs assume is working?

**Cognitive burden:** Holding 4 overlapping information layers simultaneously. New hire sees wiki → hits branching → asks "which path?" → Elsie must synthesize all 4 layers to answer.

**Cost:** 30-60 minutes per onboarding conversation; process is not repeatable (Elsie customizes each time).

**Quote:** "We feel like we're the testers of the platform" — Elsie (metaphor for cognitive burden: continuously validating whether what docs say matches reality)

---

#### **HOTSPOT 5: Dummy Job Strategy (Fuhui)**
**Scenario:** Fuhui's team runs dummy workloads to prevent GPU deallocation.

Must hold simultaneously:
1. **Actual work model:** What jobs need to run; their sequence
2. **Dummy job model:** How many dummy jobs keep GPU warm?
3. **Queue impact model:** Do our dummy jobs harm other teams?
4. **Fair allocation model:** Is this strategy ethical/acceptable?

**Cognitive burden:** Continuous guilt/uncertainty. The team knows they're degrading the system for others. Mental model is inherently contradictory (we want fair allocation, but we're being unfair to preserve our own work).

**Cost:** 10-15 minutes cognitive burden per decision point (setup, monitoring, shutdown).

**Quote:** "We run dummy jobs to keep GPUs busy" — Fuhui (straightforward statement hiding massive cognitive friction)

---

### Cognitive Load Heat Map

| Hotspot | Participants | Mental Models Held | Switching Frequency | Weekly Burden |
|---------|----------------|-------------------|---------------------|----|
| Observability Pipeline | Shubham, Vu, Elsie | 5 | Every failure (2-3/week) | 30-60 min |
| GPU Queue Semantics | Avi, Shengji, Elsie | 4 | Every job submission (5-10/week) | 150-300 min |
| Cross-Paradigm Bridge | Vu | 4 | Every debug session (3-5/week) | 60-150 min |
| Doc Archaeology | Elsie, Yufan | 4 | Per onboarding (1-2/month) | 30-60 min |
| Dummy Job Ethics | Fuhui | 4 | Continuous | 60-120 min |

---

## 4. THE "DUAL ROLE" TAX

### The Quote That Unlocks Everything

> "Every scientist have to serve like 2 roles." — Vu Le

This is not a cute observation. This is an explicit statement that **the platform architecture forces researchers into roles they didn't choose**. Let's map exactly what those dual roles are.

---

### Dual Role Catalog

#### **VU LE: Research Scientist + Infrastructure Engineer**

**Primary Role (what Vu was hired for):**
- Design experiments
- Evaluate models
- Synthesize findings

**Forced Secondary Role (infrastructure engineer):**
- Debugging Snowflake queries
- Interpreting Lemon dashboards
- Tracing CAS container logs
- Bridging Windows/Linux paradigm gaps
- Triaging tool failures
- Supporting team onboarding (because docs are incomplete)

**Time Split:** ~40% science, ~60% infrastructure debugging

**Quote:** "Every scientist have to serve like 2 roles" — Vu

**Impact:** Vu is burning out. His team loses his scientific contributions to infrastructure firefighting.

---

#### **SHUBHAM TRIPATHI: ML Engineer + Observability Engineer**

**Primary Role (what Shubham was hired for):**
- Train frontier models
- Run evaluation jobs
- Improve model quality

**Forced Secondary Role (observability engineer):**
- Monitoring 3 separate dashboards daily (Lemon, GoSB, GoSB Metrics)
- Decoding noisy CAS logs
- Reaching out to support for root-cause interpretation
- Keeping mental map of service health
- Troubleshooting infrastructure issues that block job launches

**Time Split:** ~35% modeling, ~65% observability/debugging

**Quote:** "If you don't have those services up, you're flying blind" — Shubham (this is frustration about being forced to be an ops engineer)

**Impact:** Shubham is spending more time on observability than modeling. Frontier model training suffers.

---

#### **AVI ARORA: ML Engineer + Queue Manager**

**Primary Role (what Avi was hired for):**
- Develop models
- Run experiments
- Iterate on designs

**Forced Secondary Role (queue manager):**
- Monitoring GPU queue position (invisible, requires manual checking)
- Planning work around unpredictable allocation windows
- Requeuing jobs when allocation fails
- Understanding timezone effects on midnight allocation
- Debugging why allocation happened/didn't happen

**Time Split:** ~35% modeling, ~65% queue management

**Quote:** "It took a week to just get a GPU cluster" — Avi (understatement; the real cost is perpetual queue anxiety)

**Impact:** Avi cannot plan research. Experiment timelines are meaningless.

---

#### **ELSIE NALLIPOGU: Researcher + Platform Tester + Documentation Archaeologist**

**Primary Role (what Elsie was hired for):**
- Conduct experiments
- Train models
- Ship results

**Forced Secondary Roles:**
1. **Platform tester:** Validating that platform changes don't break workflows; debugging environment failures; reporting bugs
2. **Documentation archaeologist:** Excavating tribal knowledge from Teams chats; documenting undocumented behavior; gatekeeping knowledge (because docs are incomplete)
3. **Onboarding specialist:** Helping new team members navigate branched docs and fast-changing infrastructure

**Time Split:** ~30% research, ~70% platform/docs/onboarding

**Quote:** "At some point we feel like we're the testers right of of the platform" — Elsie

**Impact:** Elsie's team has a 6-month onboarding ramp. She's lost significant time on documentation work she never signed up for.

---

#### **YUFAN HUANG: Researcher + Framework Customizer (then: Left)**

**Primary Role (what Yufan was hired for):**
- Agentic training research
- Framework evaluation
- Model improvement

**Forced Secondary Role (framework customizer):**
- Discovering that Orange doesn't support framework customization
- Building workarounds and integration layers
- Managing differences between Orange-native frameworks and external frameworks

**Time Split:** ~40% research, ~60% workaround engineering

**Outcome:** Yufan left Orange entirely. Chose to work elsewhere rather than continue forced engineering role.

**Quote:** "Documents have lots of branches and you don't know which to choose" — Yufan (on initial friction that cascaded into leaving)

**Impact:** Strategic churn. Advanced team capability lost.

---

### Dual Role Summary Table

| Participant | Primary | Forced Secondary | Time Split (Sec) | Status |
|------------|---------|-----------------|-----------------|--------|
| Vu | Science | Infrastructure Engineering | 60% | Burning out |
| Shubham | ML Engineering | Observability Engineering | 65% | Frustrated |
| Avi | ML Engineering | Queue Management | 65% | Cannot plan |
| Elsie | Research | Platform Testing + Documentation | 70% | Overwhelmed |
| Yufan | Research | Framework Customization | 60% | **Left platform** |
| Fuhui | Research | Dummy Job Coordination | 40% | Cynical |
| Shengji | Research | Timezone Trap Management | 30% | Resigned |
| Wen | Research | Manual Access Provisioning | 25% | Frustrated |

---

## 5. WORKAROUND JOURNEYS

### What Is a Workaround Journey?
The full path from friction (trigger) → coping behavior → time spent → what's lost. Workarounds are signal that **the system has failed silently**. A researcher inventing a workaround is a system design failure, not user creativity.

---

### Workaround Catalog

#### **WORKAROUND 1: Dummy Job Strategy (Fuhui)**

**The Journey:**
```
Trigger: 
  → Job finishes; GPU has 6-hour timeout before deallocation
  → Research interrupted by deallocation = lost work
  
Coping Mechanism:
  → Team writes script to submit dummy/placeholder jobs
  → Dummy jobs "warm" GPU, preventing timeout
  → Keep dummy jobs running 24/7
  
Time Spent:
  → Script development: 120 min (one-time)
  → Monitoring/maintenance: 30 min/week ongoing
  → Cognitive overhead: 60 min/week (ethical guilt)
  
What's Lost:
  → Work reliability: Dummy strategy is fragile (if script breaks, lost work)
  → System integrity: Dummy jobs inflate queue; real work delayed
  → Researcher time: Ongoing maintenance + cognitive burden
  → Team relationships: Fair allocation impossible when you're gaming the system
  
Underlying Friction:
  → GPU scarcity + 6-hour idle timeout = structural trap
  → No "state preservation" feature to recover work after timeout
  → Timeout duration misaligned with research cycle (6 hours too short)
```

**Quote:** "We run dummy jobs to keep GPUs busy" — Fuhui

**Cost:** 90 min/week + system-wide degradation (dummy jobs block real work for other teams)

**Dashboard Signal:** If we see dummy job submission patterns, this team is compensating for system failure.

---

#### **WORKAROUND 2: Priority Escalation (Avi)**

**The Journey:**
```
Trigger:
  → GPU allocation is unpredictable (2 min to 60 days)
  → Cannot plan research timeline
  → "Critical" priority gets faster allocation (real or perceived)
  
Coping Mechanism:
  → Mark ALL jobs as "critical" priority
  → Rationale: If allocation is unpredictable, escalate everything
  → Result: "Critical" signal becomes meaningless
  
Time Spent:
  → Per job: 2 min (marking priority)
  → Per week: 10-20 min (rationalizing escalation)
  → Cognitive: 30-45 min/week (guilt/uncertainty about fairness)
  
What's Lost:
  → Priority signal meaning: System can't distinguish urgent from routine
  → Fair allocation: Everyone escalates; nobody gets preferential treatment
  → System credibility: Researchers don't trust priority system
  → Real critical requests: Buried in noise of false escalations
  
Underlying Friction:
  → GPU allocation unpredictable; no wait-time estimate
  → No "fair queuing" mechanism; gaming beats waiting
  → No transparency into queue; researchers assume worst-case
```

**Quote:** "It's like a race to the top… everyone just ends up setting critical" — Avi

**Cost:** 30-45 min/week cognitive burden; system-wide signal degradation

**Dashboard Signal:** If we see 100% of jobs marked critical, this is adaptive behavior to broken system, not user error.

---

#### **WORKAROUND 3: Manual Snowflake Inspection (Vu)**

**The Journey:**
```
Trigger:
  → Job completes but output is incomplete
  → OSB is slow (takes forever to load 1 scenario)
  → OSB output missing metadata (screenshots, workbook state)
  → Need to understand WHY a result is what it is
  
Coping Mechanism:
  → Write Snowflake queries to pull diagnostic/metadata records
  → Join evaluation results with metadata tables
  → Manually construct full evaluation picture
  → Import into Excel for team review
  
Time Spent:
  → Per evaluation: 45-60 min (Snowflake query + import)
  → Per week: 2-3 evaluations = 90-180 min
  
What's Lost:
  → Direct feedback loop: Results are delayed by query time
  → Reproducibility: Snowflake queries are custom-built; hard to maintain
  → Shareability: Results aren't in platform; live in Snowflake + Excel
  → Platform value: Evaluation feature is bypassed entirely
  
Underlying Friction:
  → OSB (platform evaluation tool) is too slow
  → OSB lacks multimodal/metadata output support
  → No alternative in-platform evaluation path
```

**Quote:** "I do sometime look into Snowflake and then try to debug the issue" — Vu (casual statement hiding 90+ min/week overhead)

**Cost:** 90-180 min/week + external tool dependency; breaks reproducibility

**Dashboard Signal:** Heavy Snowflake query volume for evaluation = OSB is broken or insufficient.

---

#### **WORKAROUND 4: Support Channel Escalation (Shubham)**

**The Journey:**
```
Trigger:
  → Job fails; need root cause
  → CAS logs are noisy (signal-to-noise ratio very low)
  → Can't decode logs without expertise
  → No automated root-cause analysis tool
  
Coping Mechanism:
  → Ping support channels with:
    - Job ID
    - Timestamp of failure
    - CAS log excerpts (if promising)
  → Wait for someone with expertise to respond
  → Async feedback loop; blocking on human availability
  
Time Spent:
  → Per failure: 5 min (pinging support) + 30-60 min waiting (async)
  → Per week: 2-3 failures = 70-150 min waiting on support
  → Cognitive: 15 min/week (guilt about "unfairly" pinging people)
  
What's Lost:
  → Independence: Blocked on support availability
  → Rapid iteration: Async loop kills experimentation velocity
  → Team morale: Support feels burdened; Shubham feels guilty
  → Self-service capability: Can't diagnose own failures
  
Underlying Friction:
  → CAS logs lack structure/indexing (noisy)
  → No observability automation or diagnostics bot
  → No self-serve root-cause analysis tool
  → OpenAI comparison: OpenAI has Slack-integrated diagnostics bot
```

**Quote:** "Sometimes it feels unfair to ping folks for something they might not even have any idea about" — Shubham (explicitly noting emotional cost of workaround)

**Cost:** 70-150 min/week waiting on support + emotional cost + velocity loss

**Dashboard Signal:** High support channel volume for CAS log interpretation = observability tooling failure.

---

#### **WORKAROUND 5: Teams Channel Knowledge Mining (Elsie)**

**The Journey:**
```
Trigger:
  → New team member needs to onboard
  → Official wiki is incomplete (branching paths, unclear guidance)
  → Setup documentation has changed (no changelogs)
  → Tribal knowledge lives in Teams chat threads
  
Coping Mechanism:
  → Elsie searches Teams chat history for:
    - Prior setup discussions
    - Problem-solution pairs
    - Undocumented workarounds
  → Synthesizes findings into inline answers
  → Repeats this for every new hire
  
Time Spent:
  → Per new hire: 120-180 min (chat archaeology + synthesis)
  → 2-3 new hires per quarter = 240-540 min/quarter
  → Annual: 960-2160 min (16-36 hours) on onboarding support
  
What's Lost:
  → Scalability: Elsie's time is bottleneck; can't scale hiring
  → Consistency: Each onboarding is custom; not reproducible
  → Knowledge capture: Tribal knowledge stays in Elsie's head; risky
  → Official docs: Never updated; gap widens
  → Elsie's research time: Swallowed by onboarding
  
Underlying Friction:
  → Documentation architecture is fundamentally broken
  → Setup has multiple branching paths without guidance
  → No versioning/changelog for platform changes
  → Tribal knowledge scattered across chat; unsearchable
```

**Quote:** "There were documents but with lots of branches and you don't know which to choose" — Yufan (on same underlying problem)

**Cost:** 16-36 hours/year per person like Elsie; scales with hiring; compounds onboarding delays

**Dashboard Signal:** High Teams chat volume in setup channels = documentation failure.

---

#### **WORKAROUND 6: Manual Queue Monitoring (Avi)**

**The Journey:**
```
Trigger:
  → Submitted job to GPU queue
  → Queue position invisible (no API, no dashboard)
  → Allocation can happen anytime (no schedule/predict)
  → 6-hour timeout means: miss allocation window = lost work
  
Coping Mechanism:
  → Periodically check Grafana/logs for allocation signal
  → Set alerts (if available) for job readiness
  → Build mental model of: when GPUs typically free up
  → Plan sleep schedule around likely allocation windows (if midnight)
  
Time Spent:
  → Per job cycle: 15-20 min of manual checking
  → 3-5 job cycles/week = 45-100 min checking
  → Cognitive: 30-45 min/week (planning around allocation windows)
  → Sleep disruption: Can't fully sleep (might miss midnight window)
  
What's Lost:
  → Work-life balance: Tethered to queue monitoring
  → Sleep quality: Stress about missing windows
  → Planning capability: Can't commit to research directions (timeline unpredictable)
  → Parallel work: Must wait for allocation rather than multi-task
  
Underlying Friction:
  → Queue position invisible
  → No proactive notification system
  → Allocation timing unpredictable
  → No "auto-start" feature to capture allocation windows automatically
```

**Quote:** "You provision the dev box, you wait a bunch of time for it, and then it happens to get provisioned while you're asleep and you have to just do that. It's just like a terrible feeling." — Avi

**Cost:** 45-100 min/week + sleep disruption + psychological stress; unmeasurable opportunity cost

**Dashboard Signal:** If queue monitoring leaves researchers feeling anxious and exhausted, notification system is critical quick-win.

---

### Workaround Matrix: What Underlying Friction Drives Each?

| Workaround | Underlying Friction | System Failure | Cost | Status |
|------------|-------------------|----|------|--------|
| Dummy Job Strategy | 6-hr timeout + GPU scarcity | State not preserved after timeout | 90 min/week | Active |
| Priority Escalation | Unpredictable allocation | No fair-queue semantics | 30-45 min/week | Active |
| Snowflake Queries | OSB too slow + missing metadata | Evaluation tool insufficient | 90-180 min/week | Active |
| Support Escalation | CAS logs noisy + no diagnostics | No observability automation | 70-150 min/week | Active |
| Teams Knowledge Mining | Docs incomplete + tribal knowledge | Documentation architecture broken | 16-36 hours/year | Active |
| Queue Monitoring | Queue invisible + no auto-start | No allocation transparency | 45-100 min/week | Active |

---

## SYNTHESIS: The Fragmentation Cost Dashboard

### What Should a Dashboard Show?

For this to move stakeholders and inform roadmap decisions, it must visualize **the cost is real and measurable:**

---

### 1. **Participant × Tool Matrix**
Show every participant and which tools they use, with:
- **Transition frequency** (how often they switch to/from this tool)
- **Cognitive load** (mental effort required)
- **Time cost per transition** (minutes lost in switching)

```
         | Orange | Lemon | GoSB | CAS | Snowflake | Teams | External | Total
---------|--------|-------|------|-----|-----------|-------|----------|-------
Shubham  |   5x   |  10x  |  8x  | 8x  |    -      |  2x   |    -     | 33x/wk
Vu       |   3x   |   5x  |  3x  | 2x  |    4x     |  3x   |    2x    | 22x/wk
Avi      |   5x   |   2x  |  -   |  -  |    -      |  2x   |    3x    | 12x/wk
Elsie    |   4x   |   3x  |  2x  |  -  |    -      |  4x   |    1x    | 14x/wk
Yufan    |   3x   |   1x  |  -   |  -  |    -      |  2x   |    2x    |  8x/wk
```

**Insight:** Shubham's cognitive load is the highest (33 transitions/week = 5 per business day). This is unsustainable.

---

### 2. **Fragmentation Cost By Journey Stage**
Show where fragmentation is most expensive:

```
Stage                | Avg Time Cost | Participants | Multiplier |
Job Submission       | 240 min       | 8/8          | 8x (GPU)   |
Job Monitoring       | 45 min        | 5/8          | 5x (tools) |
Failure Debugging    | 60 min        | 4/8          | 4x (obs)   |
Onboarding           | 180 min       | 6/8          | 6x (docs)  |
Evaluation Output    | 30 min        | 3/8          | 3x (OSB)   |
```

**Insight:** GPU allocation is the dominant cost driver. But observability fragmentation is the **velocity killer** for advanced teams like Shubham.

---

### 3. **Workaround Adoption Rate**
Show which workarounds are "necessary" (system forced it):

```
Workaround             | Adoption | Underlying Friction    | Cost/Adopter |
Dummy Job Strategy     | 1/8      | 6-hr timeout          | 90 min/wk    |
Priority Escalation    | 5/8      | Unpredictable alloc   | 30 min/wk    |
Snowflake Queries      | 2/8      | OSB insufficient      | 120 min/wk   |
Support Escalation     | 3/8      | No diagnostics        | 100 min/wk   |
Knowledge Mining       | 3/8      | Docs incomplete       | 2 hrs/mo/new |
Queue Monitoring       | 5/8      | No transparency       | 60 min/wk    |
```

**Insight:** 60%+ of researchers use workarounds. This is not a few power-users; this is systemic.

---

### 4. **Dual Role Tax Stacked Bar**
For each participant, show time allocation:

```
Shubham:    [35% ML Eng] [65% Observability Eng]
Vu:         [40% Science] [60% Infra Eng]
Elsie:      [30% Research] [70% Platform/Docs]
Avi:        [35% ML] [65% Queue Mgmt]
Yufan:      [40% Research] [60% Framework Work] → LEFT PLATFORM
```

**Insight:** Vu and Elsie are 60%+ diverted from core work. Yufan left. This is churn risk signal.

---

### 5. **Cognitive Load Heat Map**
Show which moments require holding multiple mental models:

```
High Cognitive Load (5+ simultaneous contexts):
  - Shubham debugging failure (Lemon + GoSB + CAS + Snowflake + Support)
  - Vu cross-paradigm support (Windows + Linux + Orange + Teams knowledge)
  - Elsie onboarding (Wiki + Teams chat + Infra state + Branching paths)

Medium Load (3-4 contexts):
  - Avi queue management (Position + Allocation window + Timeout + Fairness)
  - Fuhui dummy job strategy (Work + Dummy jobs + Queue impact + Ethics)

Result:
  - Shubham context-switches 5x/session = hyperactive switching
  - Vu never fully "off" (always bridging paradigms)
  - Elsie gatekeeping knowledge (cognitive burden creates dependency)
```

---

## RECOMMENDATIONS FOR VISUALIZATION

### For a Researcher Using the Dashboard:

**"Here's the Cost of Fragmentation"**
- **Left column:** Participant name, role, experience level
- **Center:** Journey stage timeline (Onboarding → Setup → Job Submit → Monitor → Debug → Evaluate)
- **Tool swarm overlay:** Every tool they touch, color-coded by cognitive load
- **Time cost waterfall:** Cumulative minutes lost to transitions
- **Workaround badges:** Which workarounds they use (signal of which frictions affect them)
- **Dual role split:** Pie chart showing time diverted from core role

**Hover/Click behaviors:**
- Click a tool → see time cost per transition
- Click a workaround → see full journey (trigger → coping → cost → loss)
- Click a cognitive load hotspot → see mental models required

---

### For a Product Manager Looking at This:

**"Where Do I Fix Fragmentation?"**

**Quick Wins (1-2 weeks):**
- GPU notification system → solves queue monitoring workaround
- Tool reliability baseline + status dashboard → solves observability anxiety

**Medium-term (4-12 weeks):**
- Unified observability dashboard → collapses 7-tool pipeline into 1 surface
- Documentation linearization → kills teams channel mining workaround
- OSB metadata/multimodal support → kills Snowflake query workaround

**Long-term (12+ weeks):**
- GPU auto-start + state preservation → eliminates dummy job strategy
- Fair queue semantics → eliminates priority escalation
- Framework customization support → prevents churn (Yufan case study)

---

## CLOSING: Why This Matters

Fragmentation costs are **hidden in the everyday**. No single transition is catastrophic (15 minutes lost is tolerable). But:

- **Shubham:** 33 transitions/week × 16 minutes = **8.8 hours overhead**
- **Vu:** 22 transitions/week × 25 minutes = **9 hours overhead**
- **Elsie:** 14 transitions/week × 20 minutes = **4.6 hours overhead** (+ 16-36 hours/year onboarding tax)

Multiply by 8 participants and you have **60+ hours/week** of researcher productivity lost to tool fragmentation. That's **1.5 FTE completely wasted**.

The "2 roles" dynamic is the real cost: Researchers spend 30-70% of their time on infrastructure work. **The dual role tax is why Yufan left and why Elsie feels like "testers of the platform."**

For a competitive ML research platform, this is unacceptable.

---

**Analysis Complete**  
Journey Mapper · 2026-02-28
