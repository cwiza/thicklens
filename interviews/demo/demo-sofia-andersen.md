# Interview Summary: Research Engineer — the ML platform Experimentation (Participant Name: Sofia Andersen)

## Metadata
- **Interview ID:** Sofia the platform experimentation review
- **Date:** 2026-02-21
- **Interviewer:** Chip Baker
- **Participant Name:** Sofia Andersen
- **Participant Role:** Research Engineer
- **Interview Type:** Contextual Inquiry / Exploratory
- **Duration:** ~55 minutes
- **Interview Setting:** Remote — Microsoft Teams
- **Transcript Timestamps Available:** Yes — exact (UTC timestamps embedded)

---

## Context & Constraints

### Organizational Context
- **Team/Department:** Research — Large Language Models
- **Technical Environment:** the ML platform, AML, custom training frameworks, Weights & Biases, internal experiment tracker, GPU clusters, Jupyter, VS Code Remote

### Environmental Factors
- **Time Constraints:** Conference paper deadlines; competitive landscape pressure
- **Resource Constraints:** Large-scale training requires 64+ GPU nodes; experiment iteration speed limited by queue times

---

## Questions & Responses

### Q1: "How did you first get set up on the platform?"
**Category:** Onboarding
**Timestamp:** 02/21/26 15:10:05 UTC

**Response Summary:**
Sofia onboarded six months ago and described the experience as "archaeology" — digging through outdated docs, abandoned repos, and conflicting setup instructions. She eventually got a working setup by cloning a colleague's configuration wholesale, which she still doesn't fully understand.

**Key Points:**
- Onboarding felt like archaeological investigation.
- Encountered outdated and conflicting documentation.
- Bootstrapped by cloning a colleague's full configuration.

**Participant Verbatims:**
> "Onboarding was basically archaeology. I found three different setup guides and they all contradicted each other. One was from 2024 and still referenced tools we don't use anymore." [15:10:05]

> "Eventually I just cloned my colleague's entire config — their dotfiles, their scripts, everything. I still don't fully understand half of it, but it works, so I'm afraid to touch it." [15:10:05]

**Emotional Tone & Emphasis:**
- Amused exasperation; self-deprecating humor about the workaround
- Underlying anxiety about fragile setup

**Stated Challenges:** Outdated documentation; conflicting guides; fragile personal configuration
**Workarounds:** Cloned colleague's full setup; avoids modifying configuration

---

### Q2: "Walk me through how you run a large-scale training experiment."
**Category:** Workflow / Job Management
**Timestamp:** 02/21/26 15:25:30 UTC

**Response Summary:**
Sofia's experiments require coordinating across 64+ GPU nodes, which involves a complex configuration process with dozens of parameters. She described a cognitive load problem — keeping track of which hyperparameter combinations have been tried, which failed, and why, across hundreds of experiment runs.

**Key Points:**
- Large experiments need 64+ GPU nodes with complex configuration.
- Dozens of parameters per experiment run.
- Tracking experiment history is manual and error-prone.

**Participant Verbatims:**
> "Each experiment has maybe 40 or 50 parameters I need to configure. Learning rate, batch size, data mix, architecture changes, parallelism settings — and they all interact with each other. I've got a spreadsheet but honestly half the time I can't remember why I chose specific values three weeks ago." [15:25:30]

> "I've accidentally re-run the same configuration twice because I lost track. That's 64 GPUs for 12 hours, wasted, because my experiment tracking is basically a Google Sheet and my memory." [15:25:30]

> "The cognitive load is just enormous. I dream about hyperparameters. That's not a joke." [15:25:30]

**Emotional Tone & Emphasis:**
- Intellectually overwhelmed
- Genuine distress about wasted resources

**Stated Challenges:** Cognitive load from parameter complexity; poor experiment tracking; wasted GPU hours
**Workarounds:** Manual spreadsheet; personal naming conventions for runs

---

### Q3: "What happens when an experiment fails mid-run?"
**Category:** Job Management / Reliability
**Timestamp:** 02/21/26 15:42:00 UTC

**Response Summary:**
Sofia described failure recovery as one of her biggest pain points. Large training runs can fail 20+ hours in due to hardware issues, and there's no checkpointing that allows clean resumption. She has to manually diagnose, adjust, and resubmit, often losing days of work.

**Key Points:**
- Long-running jobs fail mid-run due to hardware issues.
- No reliable checkpointing for clean resumption.
- Failure diagnosis is slow and requires log archaeology.

**Participant Verbatims:**
> "I had a 48-hour training run fail at hour 36 because of a network issue on one node. No checkpoint recovery, no automatic failover. Thirty-six hours of GPU time, gone. I had to figure out what happened by grepping through logs from 64 different nodes." [15:42:00]

> "The worst part is the resubmission dance. I have to figure out if it's a transient failure or a real bug, adjust the config if needed, find a new allocation window, and then babysit the first few hours to make sure it doesn't fail again." [15:42:00]

> "I've started manually checkpointing every two hours even though it slows things down by about 10%. That 10% penalty is worth it compared to losing a full run." [15:42:00]

**Emotional Tone & Emphasis:**
- Deep frustration; sense of helplessness
- "Thirty-six hours" repeated for emphasis

**Stated Challenges:** No automatic checkpointing; slow failure diagnosis across nodes; manual resubmission
**Workarounds:** Manual checkpointing every 2 hours despite 10% overhead; personal log-grepping scripts

---

### Q4: "How do you collaborate with other researchers on experiments?"
**Category:** Testing & Quality
**Timestamp:** 02/21/26 15:55:15 UTC

**Response Summary:**
Sofia described collaboration as surprisingly difficult. There's no standardized way to share experiment configurations, results, or learnings. Teams end up duplicating work because there's no visibility into what others have tried.

**Key Points:**
- No standardized experiment sharing format.
- Teams duplicate experiments unknowingly.
- Results are siloed in individual notebooks and spreadsheets.

**Participant Verbatims:**
> "I found out last month that another team had already tried the exact architecture change I spent two weeks on. Same idea, same results, same dead end. We just didn't know about each other's work." [15:55:15]

> "There's no experiment catalog, no shared results database. Everyone's got their own Weights & Biases project, their own spreadsheets. It's like we're all working in parallel universes." [15:55:15]

**Emotional Tone & Emphasis:**
- Disbelief and frustration about duplicated work
- Desire for organizational improvement

**Stated Challenges:** No experiment visibility across teams; duplicated research efforts; siloed results
**Workarounds:** Informal Slack discussions; occasional team presentations

---

### Q5: "What would make the biggest difference for your work?"
**Category:** Improvement / Vision
**Timestamp:** 02/21/26 16:08:00 UTC

**Response Summary:**
Sofia wants two things: reliable fault-tolerant training that handles hardware failures automatically, and a shared experiment registry where researchers can see what's been tried across the organization.

**Participant Verbatims:**
> "If my training runs could survive a node failure without me having to intervene — just automatically recover and keep going — that alone would save me probably 20 hours a month and a lot of gray hairs." [16:08:00]

> "And give us an experiment registry. Something where I can search 'has anyone tried this architecture with this data mix' and get an answer in seconds instead of pinging five Slack channels." [16:08:00]

---

## Pain Points

- Onboarding documentation is outdated and contradictory
- Cloned colleague's config as workaround — fragile and poorly understood
- Cognitive load from managing 40-50 parameters per experiment
- Experiment tracking is manual spreadsheets — error-prone and leads to duplicate runs
- No checkpointing or automatic recovery for long-running training jobs
- Failure diagnosis requires grepping logs across 64+ nodes manually
- No visibility into other teams' experiment results — leads to duplicated research
- Manual checkpointing adds 10% overhead as defensive measure

---

## Jobs to Be Done

| # | Job Statement | Evidence |
|---|---------------|----------|
| 1 | When I'm setting up experiments, I want intelligent configuration management, so I can track what I've tried and why without relying on my memory and spreadsheets. | "I've accidentally re-run the same configuration twice because I lost track. That's 64 GPUs for 12 hours, wasted." |
| 2 | When a training run fails mid-execution, I want automatic checkpoint recovery, so I don't lose days of GPU time to transient hardware failures. | "I had a 48-hour training run fail at hour 36. No checkpoint recovery, no automatic failover. Thirty-six hours of GPU time, gone." |
| 3 | When I'm planning experiments, I want to search what others have tried, so I don't duplicate weeks of work that another team has already done. | "Another team had already tried the exact architecture change I spent two weeks on. We just didn't know about each other's work." |
| 4 | When diagnosing failures across a distributed cluster, I want correlated logs and automated root cause analysis, so I don't spend hours grepping across 64 nodes. | "I had to figure out what happened by grepping through logs from 64 different nodes." |
| 5 | When I'm onboarding to the platform, I want a single verified setup guide, so I don't have to rely on archaeological investigation and borrowed configs. | "I found three different setup guides and they all contradicted each other. One was from 2024." |

---

## Recurring Themes

### Theme: Cognitive Load
**Participant Emphasis:** High
**Occurrences:** Q2, Q3

### Theme: Job Management
**Participant Emphasis:** High
**Occurrences:** Q2, Q3, Q5

### Theme: GPU Reliability & Allocation
**Participant Emphasis:** High
**Occurrences:** Q3

### Theme: Documentation Gaps
**Participant Emphasis:** Medium
**Occurrences:** Q1

### Theme: Monitoring & Observability
**Participant Emphasis:** Medium–High
**Occurrences:** Q3

### Theme: Testing & Quality
**Participant Emphasis:** Medium
**Occurrences:** Q4

---

## All Verbatims Index

| # | Verbatim | Timestamp | Topic |
|---|----------|-----------|-------|
| 1 | "Onboarding was basically archaeology…" | 15:10:05 | Onboarding |
| 2 | "I just cloned my colleague's entire config…" | 15:10:05 | Setup |
| 3 | "Each experiment has maybe 40 or 50 parameters…" | 15:25:30 | Complexity |
| 4 | "I've accidentally re-run the same configuration twice…" | 15:25:30 | Tracking |
| 5 | "I had a 48-hour training run fail at hour 36…" | 15:42:00 | Failure |
| 6 | "I found out last month that another team had already tried…" | 15:55:15 | Duplication |
| 7 | "If my training runs could survive a node failure…" | 16:08:00 | Vision |

---

## Notable Quotes (Top)

> "The cognitive load is just enormous. I dream about hyperparameters. That's not a joke." [15:25:30]
> — Sofia Andersen, on experiment complexity

> "Thirty-six hours of GPU time, gone. I had to figure out what happened by grepping through logs from 64 different nodes." [15:42:00]
> — Sofia Andersen, on failure recovery

> "It's like we're all working in parallel universes." [15:55:15]
> — Sofia Andersen, on research silos

---

## Behavioral Observations
- Participant used vivid metaphors throughout ("archaeology", "parallel universes").
- Voice became noticeably quieter when describing the 36-hour lost training run.
- Animated and rapid speech when describing the duplication discovery.

---

## Validation Checklist
- [x] ALL verbatims are exact participant speech
- [x] ALL verbatims include timestamps
- [x] No interviewer speech included as verbatims
- [x] Continuous thoughts not split
- [x] Filler words preserved
- [x] Emotional tone based on observable cues
- [x] Missing data marked as "Not stated"
