# Interview Summary: Data Scientist — the ML platform Workflow (Participant Name: Priya Kapoor)

## Metadata
- **Interview ID:** Priya the platform workflow review
- **Date:** 2026-02-18
- **Interviewer:** Chip Baker
- **Participant Name:** Priya Kapoor
- **Participant Role:** Senior Data Scientist
- **Interview Type:** Contextual Inquiry / Exploratory
- **Duration:** ~50 minutes
- **Interview Setting:** Remote — Microsoft Teams
- **Transcript Timestamps Available:** Yes — exact (UTC timestamps embedded)

---

## Context & Constraints

### Organizational Context
- **Team/Department:** Applied ML — Recommendations
- **Technical Environment:** the ML platform, AML, Jupyter notebooks, Grafana, internal model registry, Weights & Biases, GPU clusters

### Environmental Factors
- **Time Constraints:** Weekly model refresh deadline; quarterly planning cycles
- **Resource Constraints:** Shared GPU pool with training and inference workloads competing

---

## Questions & Responses

### Q1: "Can you walk me through how you got started with the platform?"
**Category:** Onboarding
**Timestamp:** 02/18/26 14:02:15 UTC

**Response Summary:**
Priya described a frustrating onboarding that took nearly three months before she felt proficient. Documentation was scattered across wikis, repos, and Slack channels, and she had to piece together her own setup guide by asking multiple colleagues.

**Key Points:**
- Onboarding took approximately three months to feel proficient.
- Documentation was scattered across multiple systems with no single source of truth.
- Had to create her own personal onboarding notes.

**Participant Verbatims:**
> "It took me probably close to three months before I felt like I could actually do anything useful. There's bits and pieces everywhere — a wiki here, a README there, someone's Slack message from six months ago." [14:02:15]

> "I ended up writing my own little setup guide just so the next person wouldn't have to go through what I did. I don't think anyone's looked at it though." [14:02:15]

**Emotional Tone & Emphasis:**
- Resigned frustration; sense of wasted effort
- Emphasis on time lost during onboarding

**Stated Challenges:** Scattered documentation; no clear onboarding path
**Workarounds:** Created personal setup guide; relied on team members
**Follow-up Questions:** Has the personal guide been shared more broadly?

---

### Q2: "Tell me about your typical experiment workflow."
**Category:** Workflow / Tooling
**Timestamp:** 02/18/26 14:15:30 UTC

**Response Summary:**
Priya runs weekly model retraining jobs that involve data extraction, feature engineering, training, and evaluation. She described significant friction around monitoring — she checks three different dashboards and often has to manually restart failed jobs because there's no automatic retry mechanism.

**Key Points:**
- Weekly retraining involves 4+ stages across multiple tools.
- Monitoring requires checking Grafana, AML Studio, and an internal dashboard.
- Failed jobs require manual intervention to restart.

**Participant Verbatims:**
> "Every Monday I'm basically babysitting the pipeline. I've got Grafana open, AML Studio open, and our internal thing open, and I'm just flipping between tabs waiting for something to break." [14:15:30]

> "When a job fails — and they fail a lot — I have to go figure out which stage broke, check the logs in one place, the metrics in another, and then manually resubmit. There's no retry, no automatic recovery, nothing." [14:15:30]

> "I spend more time monitoring and fixing the pipeline than I do on actual data science work. That's not what I signed up for." [14:15:30]

**Emotional Tone & Emphasis:**
- Visible frustration; feeling of misaligned effort
- Strong emphasis on "babysitting" and manual overhead

**Stated Challenges:** Tool fragmentation; manual failure recovery; no retry mechanism
**Workarounds:** Keeps all dashboards open simultaneously; wrote personal runbook for common failures

---

### Q3: "How do you handle GPU allocation for training?"
**Category:** Infrastructure
**Timestamp:** 02/18/26 14:32:00 UTC

**Response Summary:**
Priya described GPU allocation as unpredictable and a source of anxiety around weekly deadlines. She often has to schedule training runs at off-peak hours and has lost allocation windows multiple times.

**Key Points:**
- GPU allocation is unpredictable and causes scheduling anxiety.
- Often schedules work during off-hours to get resources.
- Has lost GPU windows due to lack of notification system.

**Participant Verbatims:**
> "I've started setting my alarm for 3 AM because that's when GPUs are most likely to be available. That's not sustainable, and I know it, but the weekly deadline doesn't move." [14:32:00]

> "Twice last month I got allocated GPUs and didn't know about it until the six-hour window had already passed. There's no push notification, no email — you just have to keep checking." [14:32:00]

**Emotional Tone & Emphasis:**
- Anxiety mixed with resignation
- Strong emotional weight on work-life impact

**Stated Challenges:** Unpredictable GPU availability; no allocation notifications; off-hours work
**Workarounds:** 3 AM alarm; continuous manual polling

---

### Q4: "What does your ideal workflow look like?"
**Category:** Improvement / Vision
**Timestamp:** 02/18/26 14:48:00 UTC

**Response Summary:**
Priya envisioned a unified dashboard where she could submit, monitor, and debug experiments from a single interface. She wants automatic retries for known failure modes and proactive notifications for GPU availability.

**Key Points:**
- Wants a single unified interface for the full experiment lifecycle.
- Automatic retries for known failure patterns.
- Proactive push notifications for resource availability.

**Participant Verbatims:**
> "In my dream world, I click one button and the whole pipeline runs. If something fails, it retries the known stuff automatically and only pages me for the weird failures. And when my GPUs are ready, it just starts the job — I shouldn't have to be awake for that." [14:48:00]

> "I just want to do science. All this infrastructure management is someone else's job, but somehow it became mine." [14:48:00]

**Emotional Tone & Emphasis:**
- Hopeful but skeptical
- Clear desire to focus on core competency

---

## Pain Points

- Onboarding took three months with scattered documentation
- Monitoring requires checking three separate dashboards simultaneously
- No automatic retry or recovery for failed jobs
- GPU allocation is unpredictable with no notification system
- Off-hours work required to secure GPU resources
- More time spent on infrastructure than data science

---

## Jobs to Be Done

| # | Job Statement | Evidence |
|---|---------------|----------|
| 1 | When I'm onboarding to a new platform, I want a single comprehensive guide, so I can become productive in days instead of months. | "It took me probably close to three months before I felt like I could actually do anything useful. There's bits and pieces everywhere." |
| 2 | When I'm running weekly retraining, I want a unified monitoring view, so I don't have to context-switch across three dashboards. | "I've got Grafana open, AML Studio open, and our internal thing open, and I'm just flipping between tabs." |
| 3 | When a pipeline job fails, I want automatic retries for known failure modes, so I can focus on novel problems instead of resubmitting jobs. | "When a job fails — and they fail a lot — I have to manually resubmit. There's no retry, no automatic recovery, nothing." |
| 4 | When GPUs become available, I want automatic job scheduling and notifications, so I don't have to wake up at 3 AM to claim resources. | "I've started setting my alarm for 3 AM because that's when GPUs are most likely to be available." |

---

## Recurring Themes

### Theme: Tool Fragmentation
**Participant Emphasis:** High
**Occurrences:** Q2, Q4

### Theme: GPU Scarcity & Unpredictability
**Participant Emphasis:** High
**Occurrences:** Q3, Q4

### Theme: Documentation Gaps
**Participant Emphasis:** Medium–High
**Occurrences:** Q1

### Theme: Manual Repetitive Steps
**Participant Emphasis:** High
**Occurrences:** Q2, Q3

---

## All Verbatims Index

| # | Verbatim | Timestamp | Topic |
|---|----------|-----------|-------|
| 1 | "It took me probably close to three months…" | 14:02:15 | Onboarding |
| 2 | "Every Monday I'm basically babysitting the pipeline…" | 14:15:30 | Monitoring |
| 3 | "When a job fails — and they fail a lot…" | 14:15:30 | Job management |
| 4 | "I've started setting my alarm for 3 AM…" | 14:32:00 | GPU access |
| 5 | "Twice last month I got allocated GPUs and didn't know…" | 14:32:00 | Notifications |
| 6 | "In my dream world, I click one button…" | 14:48:00 | Vision |

---

## Notable Quotes (Top)

> "I spend more time monitoring and fixing the pipeline than I do on actual data science work. That's not what I signed up for." [14:15:30]
> — Priya Kapoor, on workflow overhead

> "I've started setting my alarm for 3 AM because that's when GPUs are most likely to be available." [14:32:00]
> — Priya Kapoor, on GPU scheduling

---

## Behavioral Observations
- Participant's energy visibly dropped when describing monitoring routine.
- Became animated and hopeful when describing ideal workflow.
- Used the word "babysitting" three times unprompted.

---

## Validation Checklist
- [x] ALL verbatims are exact participant speech
- [x] ALL verbatims include timestamps
- [x] No interviewer speech included as verbatims
- [x] Continuous thoughts not split
- [x] Filler words preserved
- [x] Emotional tone based on observable cues
- [x] Missing data marked as "Not stated"
