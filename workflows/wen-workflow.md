# UX Interview Analysis

## 1. Participant Snapshot
- **Role/job title:** Wen Xiao Sr. Researcher
- **Domain or industry:** Machine learning / AI research (model training, reinforcement learning workflows)
- **Relevant experience level:** Expert [inferred from fluency with tools, terminology, and self-sufficiency]
- **Stated goals or motivations:**  
  - Demonstrate “a day in the life of a researcher”
  - Walk through onboarding, training, evaluation, and monitoring workflows
  - Expose friction and productivity pain points in current tooling

> *“It’s my pleasure to show like the daily life of a researcher to all of you.”*

---

## 2. Workflow Map

> **Note:** This walkthrough was **incomplete**. Several tools and steps were referenced but not fully demonstrated due to time constraints and system latency. All steps below are **[self-reported]** unless otherwise noted.

### **Step 1: Access and authenticate to Orange**
- **Trigger:** Start of workday
- **Action:** Logs into Orange using Green account credentials and security setup
- **Tool/Surface:** Orange login; security groups; YubiKey / security pass
- **Expected outcome:** Access to Orange environment
- **Actual outcome:** Successful access (login steps skipped during demo)
- **Decision point:** None observed

### **Step 2: Verify onboarding prerequisites**
- **Trigger:** Initial setup or new user onboarding
- **Action:** Ensures inclusion in security groups, possession of YubiKey, Green account activation
- **Tool/Surface:** Wiki documentation; security group approval flow
- **Expected outcome:** Eligibility to use clusters and tools
- **Actual outcome:** Previously took ~2 weeks; now partially streamlined
- **Decision point:** None

> *“At the time when I onboarded… it took me over 2 weeks.”*

### **Step 3: Check available GPU quota**
- **Trigger:** Need to run training or evaluation jobs
- **Action:** Runs command to check available GPUs and priorities
- **Tool/Surface:** Terminal (`orange get quota`)
- **Expected outcome:** Clear understanding of usable GPUs
- **Actual outcome:** Requires manual daily checking
- **Decision point:** Chooses cluster and priority based on availability

### **Step 4: Decide job priority and cluster**
- **Trigger:** GPU availability results
- **Action:** Selects low/high/critical priority and target cluster
- **Tool/Surface:** Terminal / job configuration
- **Expected outcome:** Job scheduled appropriately
- **Actual outcome:** Jobs may be preempted or delayed
- **Decision point:** Trades speed vs. eviction risk

### **Step 5: Create development environment**
- **Trigger:** Need to debug or prepare training
- **Action:** Creates a Dev Box
- **Tool/Surface:** Orange Dev Box creation flow
- **Expected outcome:** Flexible environment similar to local machine
- **Actual outcome:** Successful but sometimes slow
- **Decision point:** Dev Box vs. Pshooter depending on task

### **Step 6: Create Pshooter job**
- **Trigger:** Running Q* (Qstar) training
- **Action:** Configures and submits Pshooter job with GPUs and priorities
- **Tool/Surface:** Terminal / Pshooter CLI
- **Expected outcome:** Three pods created (trainer, rollout worker, controller)
- **Actual outcome:** Pods created; job initialization slow
- **Decision point:** None

> *“When I submit a Pshooter job, it will create these three components.”*

### **Step 7: Configure and run training command**
- **Trigger:** Pshooter environment ready
- **Action:** Runs long CLI commands specifying model, dataset, hyperparameters
- **Tool/Surface:** Terminal
- **Expected outcome:** Training job starts
- **Actual outcome:** Training runs but requires monitoring
- **Decision point:** Adjusts configs for complex vs. simple jobs

### **Step 8: Monitor training progress**
- **Trigger:** Training job running
- **Action:** Monitors status, samples, pass rates, timing
- **Tool/Surface:** Lemon
- **Expected outcome:** Clear, responsive visibility into training
- **Actual outcome:** Lemon is slow, sometimes unresponsive
x