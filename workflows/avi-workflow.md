# UX Interview Analysis
**Interview:** Avi Orange Workflow Review  
**Artifact Type:** Recorded interview (transcribed)  
**Analysis Mode:** Exploratory, workflow-focused

---

## 1. Participant Snapshot

**Role / Job Title**  
Not explicitly stated. Participant describes responsibilities consistent with a **Machine Learning Engineer / Applied Research Engineer** working on model training and evaluation.

**Domain / Industry**  
Machine learning model training and evaluation within **Project Orange** (internal ML platform).

**Relevant Experience Level**  
Expert. Participant demonstrates deep operational knowledge of GPU clusters, dev boxes, dependency management, and scripting workflows.

**Goals / Motivations**
- Run multiple ML experiments efficiently
- Maximize GPU utilization when resources become available
- Reduce micromanagement and loss of work due to GPU deallocation

---

## 2. Workflow Map

> Notes:  
> - Steps marked **[self‑reported]** were described verbally rather than directly observed.  
> - Workflow reflects reported chronology, not idealized flow.

---

### Step 1: Onboard into Orange

**Trigger**  
Joining team; need to use Orange.

**Action**  
Follow onboarding wiki, set up WSL, clone repos, bootstrap environment.

**Tool / Surface**  
Orange documentation wiki; local WSL environment.

**Expected Outcome**  
Functional Orange development environment.

**Actual Outcome**  
Setup succeeds when starting from a clean WSL install; participant notes higher difficulty when merging with existing environments.

**Decision Point**  
Reuse existing WSL install vs. start fresh.

---

### Step 2: Request GPU Cluster Access

**Trigger**  
Need to run training jobs.

**Action**  
Request access to GPU clusters; wait for entitlements and permission propagation.

**Tool / Surface**  
Cluster entitlement systems; monitoring dashboards (e.g., Grafana).

**Expected Outcome**  
Access within stated timelines (e.g., one day).

**Actual Outcome**  
Access often takes ~1 week.

**Decision Point**  
None — waiting is mandatory.

---

### Step 3: Provision Dev Box **[self‑reported]**

**Trigger**  
Cluster access obtained; experiment ready to run.

**Action**  
Run command to provision dev box with specified GPU count and priority.

**Tool / Surface**  
Orange CLI; dev box provisioning system.

**Expected Outcome**  
Dev box becomes available within predictable timeframe.

**Actual Outcome**  
Provisioning time varies dramatically (minutes to 60 days reported).

**Decision Point**
- GPU count requested
- Priority level assigned

---

### Step 4: Resolve Dependencies / Branch Alignment **[self‑reported]**

**Trigger**  
Dev box provisioned.

**Action**  
Ensure correct repo branch and dependency alignment; delete and recreate dev boxes when switching branches.

**Tool / Surface**  
Git repos; dev box environment.

**Expected Outcome**  
Ability to switch branches seamlessly.

**Actual Outcome**  
Branch switching requires deleting and recreating dev boxes due to dependency coupling.

**Decision Point**  
Which branch to provision against; dev box naming conventions to avoid confusion.

---

### Step 5: Queue Experiments While Waiting for GPUs **[self‑reported]**

**Trigger**  
GPUs requested but not yet available.

**Action**  
Write code, prepare datasets, define experiment configs.

**Tool / Surface**  
Local editor; configuration files.

**Expected Outcome**  
Experiments ready to run immediately once GPUs arrive.

**Actual Outcome**  
Preparation completes faster than GPU availability.

**Decision Point**  
How many experiments to prepare in advance.

---

### Step 6: Run Training Jobs **[self‑reported]**

**Trigger**  
GPUs become available.

**Action**  
Execute training scripts; orchestrate multiple jobs via custom scripting.

**Tool / Surface**  
Dev box; orchestration scripts.

**Expected Outcome**  
Training completes before GPUs are deallocated.

**Actual Outcome**  
High risk of interruption; jobs lost if GPUs reclaimed.

**Decision Point**  
Manual execution vs. scripted orchestration.

---

### Step 7: Handle GPU Deallocation

**Trigger**  
Inactivity timeout or higher-priority job preempts GPUs.

**Action**  
Dev box enters paused state; local changes lost unless saved elsewhere.

**Tool / Surface**  
Dev box lifecycle system; Teams bot notifications.

**Expected Outcome**  
Pause/resume without data loss.

**Actual Outcome**  
Local state destroyed; work must be redone.

**Decision Point**  
What work to persist externally vs. locally.

---

### Step 8: Run Evaluations

**Trigger**  
Model training completes.

**Action**  
Run evaluations (typically requiring fewer GPUs); perform scoring outside Orange.

**Tool / Surface**  
Orange for inference; external systems for scoring.

**Expected Outcome**  
Efficient evaluation with minimal GPU contention.

**Actual Outcome**  
Generally smoother than training; not a major bottleneck.

**Decision Point**  
Run scoring inside vs. outside Orange.

---

### Step 9: Review Results & Plan Next Experiments **[self‑reported]**

**Trigger**  
Evaluation metrics available.

**Action**  
Compare results to baselines; decide next experiments.

**Tool / Surface**  
Weights & Biases; local analysis tools.

**Expected Outcome**  
Clear signal to guide next steps.

**Actual Outcome**  
Achieved, but cycle restarts with GPU contention.

**Decision Point**  
Which experiments to prioritize next.

---

## 3. Pain Points & Friction Moments

1. **GPU provisioning unpredictability**  
   - Context: Dev box provisioning  
   - Description: Provisioning time ranges from minutes to months  
   - User reaction: Reports waiting 60 days for one machine  
   - Severity: **High**

2. **Loss of work on GPU deallocation**  
   - Context: Dev box paused or killed  
   - Description: Local changes lost; deallocation described as “destructive”  
   - Severity: **High**

3. **Night‑time GPU availability**  
   - Context: Time‑zone mismatch  
   - Description: GPUs become available while user asleep, then reclaimed  
   - User reaction: Described as “a terrible feeling”  
   - Severity: **High**

4. **Branch / dependency coupling**  
   - Context: Switching workstreams  
   - Description: Requires deleting and recreating dev boxes  
   - Severity: **Medium**

---

## 4. Workarounds & Coping Behaviors

- Writes custom orchestration scripts to queue multiple training and evaluation jobs
- Over‑queues dev boxes to increase chance of GPU availability
- Uses naming conventions to track dev box purpose
- Runs scoring in external systems to avoid Orange constraints

---

## 5. Mental Model Signals

- Expects dev boxes to be resumable environments → actual behavior is ephemeral
- Assumes cluster timelines are reliable → contradicted by experience
- Learns GPU allocation requires bulk availability, breaking queue-based intuition

---

## 6. Vocabulary & Language

- Dev box
- Provision
- Cluster
- GPU allocation
- Critical priority
- Queue
- Orchestration
- Auto start
- Dev box state

---

## 7. Unmet Needs & Latent Goals

**Explicit**
- User‑friendly “auto start” mechanism so jobs run automatically when GPUs become available

**Inferred**
- Persistence of local state across GPU deallocations
- Predictable feedback on when resources will be available
- Reduced need for custom scripting to manage workflows

---

## 8. Summary

The user’s workflow cycles through experiment planning, GPU acquisition, training, evaluation, and iteration, with GPU availability acting as the dominant gating factor. The most severe friction arises from unpredictable GPU provisioning and destructive deallocation of local work. To cope, the user builds custom automation and over‑queues resources, increasing cognitive and maintenance load. A critical unmet need is the ability to reliably start and complete work when GPUs become available without constant monitoring or risk of lost progress.