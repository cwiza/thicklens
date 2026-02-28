# UX Interview Analysis
**Interview:** Vu Orange Workflow Review  
**Artifact Type:** Recorded interview (transcribed)  
**Analysis Mode:** Exploratory, workflow-focused

---

## 1. Participant Snapshot

**Role / Job Title**  
Research Scientist / Technical Lead. Vu works as a lead supporting multiple people who use Orange, acting as a bridge between scientists and infrastructure.

**Domain / Industry**  
Machine learning research and evaluation within **Project Orange** (internal ML platform).

**Relevant Experience Level**  
Expert. Participant demonstrates broad knowledge across the platform stack — from evaluation pipelines and data tools to infra debugging and onboarding support.

**Goals / Motivations**
- Ensure team members can run evaluations without infra friction
- Reduce the burden on scientists to debug infrastructure
- Improve tooling for scenario subsampling and metadata inspection

> *"I would love the infra to be like much more stable."*

---

## 2. Workflow Map

> Notes:  
> - Steps marked **[self‑reported]** were described verbally rather than directly observed.  
> - Workflow reflects reported chronology, not idealized flow.

---

### Step 1: Onboard into Orange **[self‑reported]**

**Trigger**  
Joining team; need to use Orange platform.

**Action**  
Follow onboarding wiki, use Teams channels for support, get oriented to tools and environments.

**Tool / Surface**  
Onboarding wiki; Teams channels (Project Orange Community).

**Expected Outcome**  
Functional understanding of Orange platform and workflows.

**Actual Outcome**  
Onboarding was manageable for Vu personally, but he observes newcomers feeling overwhelmed by the volume of information and fast-changing infrastructure.

**Decision Point**  
None — onboarding path is fixed.

> *"I think the onboarding general is really, really helpful, but still like there it's it's very overwhelming."*

---

### Step 2: Set Up Environment (Inside vs. Outside the Tent) **[self‑reported]**

**Trigger**  
Need to replicate external workflows inside the secure environment ("the tent").

**Action**  
Configure Windows VM, Linux containers, and cross-environment tooling to match external workflows.

**Tool / Surface**  
Windows VM; Linux containers; Feather; Trellis.

**Expected Outcome**  
Seamless replication of external development environment inside the tent.

**Actual Outcome**  
Significant friction — the tent environment differs enough that replication requires custom solutions. The need for Windows VM adds unique complexity.

**Decision Point**  
Which components to replicate vs. rebuild.

> *"The most pain point for us is basically how do we replicate the the kind of like environment outside the tent and then inside the tent."*  
> *"For our scenario it's quite unique in the sense that we need to involve window VM."*

---

### Step 3: Run Evaluations via OSB **[self‑reported]**

**Trigger**  
Need to evaluate model outputs against scenarios.

**Action**  
Load scenarios in OSB, attempt to inspect results and metadata.

**Tool / Surface**  
OSB (evaluation UI); Snowflake (data backend).

**Expected Outcome**  
Fast loading, rich output with metadata (screenshots, workbook outputs), and easy subsampling.

**Actual Outcome**  
OSB is extremely slow, outputs are text-only (no metadata support), and subsampling/filtering is effectively impossible.

**Decision Point**  
Use OSB as intended or go directly to Snowflake to bypass limitations.

> *"There are two issue, one is that it's slow, so everybody knows."*  
> *"OSB output is only like text tool, right? It doesn't. It cannot include metadata."*  
> *"It take forever to load like 1 scenario."*

---

### Step 4: Debug Issues Across Systems **[self‑reported]**

**Trigger**  
Team member hits a problem — infra issue, tool failure, or unexpected behavior.

**Action**  
Investigate across multiple tools and data sources. Often starts in Snowflake, then traces through infra layers.

**Tool / Surface**  
Snowflake; OSB; Teams channels; infra dashboards.

**Expected Outcome**  
Clear diagnostics and quick resolution.

**Actual Outcome**  
Debugging spans multiple systems with no unified view. Scientists must diagnose infra problems themselves before escalating.

**Decision Point**  
Self-diagnose vs. escalate to infra team.

> *"I do sometime look into Snowflake and then try to debug the issue."*  
> *"Every scientist have to serve like 2 roles."*

---

### Step 5: Attempt Subsampling and Filtering **[self‑reported]**

**Trigger**  
Need to focus evaluation on a subset of scenarios.

**Action**  
Try to use OSB's filtering capabilities; search for documentation.

**Tool / Surface**  
OSB; (no documentation available).

**Expected Outcome**  
Straightforward subsampling with clear documentation.

**Actual Outcome**  
No documentation exists for subsampling. The feature is either broken or undiscoverable. Vu has no idea how to accomplish this.

**Decision Point**  
Give up on OSB subsampling or write custom queries against Snowflake.

> *"There are no documentation of like showing you like how do you actually."*  
> *"I have no idea how I can do subsampling with with with Go SB."*

---

### Step 6: Use Lemon for Monitoring **[self‑reported]**

**Trigger**  
Need to check dashboards and metrics.

**Action**  
Open Lemon dashboard; inspect data.

**Tool / Surface**  
Lemon.

**Expected Outcome**  
Intuitive, functional dashboard.

**Actual Outcome**  
Works as expected — no friction reported.

**Decision Point**  
None.

> *"Lemon, I don't have any issue with that. I think that pretty intuitive."*

---

## 3. Pain Points & Friction Moments

1. **Infrastructure Instability**
   - Context: Affects nearly every step — onboarding, evaluation, debugging
   - Description: Infra breaks frequently, causing lost hours of work and forcing scientists to self-diagnose
   - User Reaction: "It just like create frustration from folks because you know like it's I I think that like it just lost hour of work."
   - Severity: **High**

2. **OSB Slowness and Lack of Features**
   - Context: Evaluation workflows (Step 3, Step 5)
   - Description: OSB is extremely slow to load, provides text-only output (no metadata/multimodal), and has no usable subsampling
   - User Reaction: "It take forever to load like 1 scenario."
   - Severity: **High**

3. **Scientists Forced into Infra Roles**
   - Context: Debugging (Step 4)
   - Description: Scientists must diagnose infrastructure problems before they can escalate, doubling their workload
   - User Reaction: "Every scientist have to serve like 2 roles."
   - Severity: **High**

4. **Environment Replication Friction**
   - Context: Setup (Step 2)
   - Description: Replicating external workflows inside the tent is difficult, especially with Windows VM requirements
   - User Reaction: "The most pain point for us is basically how do we replicate the the kind of like environment outside the tent and then inside the tent."
   - Severity: **Medium**

5. **Onboarding Overwhelm for Newcomers**
   - Context: Onboarding (Step 1)
   - Description: Fast-moving infra and volume of information overwhelms new team members
   - User Reaction: "I can imagine like for the new team who onboard it then they may feel a bit overwhelmed."
   - Severity: **Medium**

---

## 4. Workarounds & Coping Behaviors

- **Bypassing OSB via Snowflake:** When OSB is too slow or lacks features, Vu goes directly to Snowflake to query data
- **Self-diagnosis before escalation:** Scientists investigate infra issues themselves rather than waiting for infra team support
- **Peer support networks:** Relying on Teams channels and colleagues for onboarding and troubleshooting knowledge

---

## 5. Mental Model Signals

- [Scientists should focus on science] → [Scientists must also be infra engineers]
- [Evaluation tools should support rich outputs] → [OSB only supports text]
- [Onboarding docs should be sufficient] → [Tribal knowledge via Teams is essential]
- [Inside-tent environment should match outside] → [Significant gaps require custom solutions]

---

## 6. Vocabulary & Language

- **"inside the tent" / "outside the tent"** — secure environment boundary
- **"really painful"** — characterizing the overall workflow experience
- **"overwhelming"** — describing onboarding complexity
- **"2 roles"** — scientists forced to also be infra engineers
- **"painlessly examine"** — desired evaluation experience
- **"debug the issue"** — cross-system investigation pattern

---

## 7. Unmet Needs & Latent Goals

**Explicit** (user stated directly)
- Stable infrastructure that doesn't lose hours of work
- OSB improvements for speed, metadata support, and subsampling
- Better documentation for tool features

**Inferred** (observed from behavior or frustration)
- Unified debugging surface instead of tracing across multiple systems
- Abstraction layer that shields scientists from infra complexity
- Smoother onboarding that accounts for fast-changing infra

---

## 8. Summary

Vu's workflow centers on supporting a team of scientists running evaluations on the Orange platform. The dominant friction comes from two sources: infrastructure instability that causes lost work and forces scientists into debugging roles, and OSB's severe usability gaps (slowness, text-only output, no subsampling). To cope, the team bypasses OSB via direct Snowflake queries and self-diagnoses infra issues before escalating. The most critical unmet need is stable, reliable infrastructure — followed closely by evaluation tooling that supports rich metadata inspection and flexible scenario filtering.
