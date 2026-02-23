# Interview Summary: Platform Engineer — ML Platform Infrastructure (Participant Name: Marcus Chen)

## Metadata
- **Interview ID:** Marcus platform review
- **Date:** 2026-02-20
- **Interviewer:** Chip Baker
- **Participant Name:** Marcus Chen
- **Participant Role:** Senior Platform Engineer
- **Interview Type:** Contextual Inquiry / Exploratory
- **Duration:** ~40 minutes
- **Interview Setting:** Remote — Microsoft Teams
- **Transcript Timestamps Available:** Yes — exact (UTC timestamps embedded)

---

## Context & Constraints

### Organizational Context
- **Team/Department:** Platform Infrastructure — ML Tools
- **Technical Environment:** ML platform, Kubernetes clusters, Terraform, Azure DevOps, Grafana, PagerDuty, internal CLI tools

### Environmental Factors
- **Time Constraints:** On-call rotation; SLA targets for cluster uptime
- **Resource Constraints:** Budget pressure to optimize GPU utilization rates; competing priorities across teams

---

## Questions & Responses

### Q1: "What does a typical day look like supporting platform users?"
**Category:** Support / Communication
**Timestamp:** 02/20/26 10:05:20 UTC

**Response Summary:**
Marcus described his days as heavily interrupt-driven, spending much of his time answering the same onboarding and configuration questions in support channels. He estimated that 60% of support requests could be solved with better documentation or self-service tooling.

**Key Points:**
- Support is heavily interrupt-driven with repetitive questions.
- Estimated 60% of requests are self-serviceable.
- No ticketing or prioritization system for support requests.

**Participant Verbatims:**
> "My day is basically Slack whack-a-mole. Someone can't get their dev box working, someone else has a dependency issue, someone's job is stuck in the queue. Same ten questions, every single day." [10:05:20]

> "I'd say maybe 60% of what I answer could be a FAQ or a self-service tool. But nobody has time to build that, because we're too busy answering the same questions." [10:05:20]

> "There's no ticket system, no priority, nothing. It's just whoever pings loudest gets helped first. That's not great for the quiet people who are stuck." [10:05:20]

**Emotional Tone & Emphasis:**
- Weary and somewhat cynical
- Strong sense of systemic inefficiency

**Stated Challenges:** Repetitive support requests; no prioritization system; no self-service tools
**Workarounds:** Keeps personal FAQ doc; copy-pastes previous answers from Slack

---

### Q2: "How do you handle GPU cluster management and allocation?"
**Category:** Infrastructure / Job Management
**Timestamp:** 02/20/26 10:22:45 UTC

**Response Summary:**
Marcus manages the GPU allocation system and described it as a constant source of tension. The queue system doesn't account for job priority well, and teams game the priority system by marking everything as critical. He spends hours weekly manually rebalancing allocations.

**Key Points:**
- Priority system is gamed — most jobs are marked critical.
- Manual rebalancing required weekly.
- No visibility into actual job importance vs stated priority.

**Participant Verbatims:**
> "Everyone marks their job as critical. I've got 200 'critical' jobs in the queue right now. When everything is critical, nothing is critical. But I can't just ignore them — someone's going to escalate." [10:22:45]

> "I spend probably four or five hours a week just manually shuffling allocations around. I wrote a script to help, but it breaks every time someone changes the cluster config, which is like every other week." [10:22:45]

> "The thing that kills me is I can't tell which jobs actually matter. A P0 training run and someone's test experiment look identical in the queue." [10:22:45]

**Emotional Tone & Emphasis:**
- Frustrated resignation
- Clear desire for better tooling and governance

**Stated Challenges:** Priority gaming; manual allocation management; no job importance signals
**Workarounds:** Custom rebalancing script; informal priority negotiation with team leads

---

### Q3: "What's your monitoring and observability setup like?"
**Category:** Monitoring & Observability
**Timestamp:** 02/20/26 10:40:10 UTC

**Response Summary:**
Marcus described a fragmented monitoring landscape where cluster health, job status, and user metrics live in different systems. When incidents occur, correlating data across systems is slow and manual, leading to longer resolution times.

**Key Points:**
- Monitoring data split across Grafana, Azure Monitor, and custom dashboards.
- Incident correlation requires manual cross-referencing.
- Alert fatigue from too many low-signal notifications.

**Participant Verbatims:**
> "When something goes down, I've got to check Grafana for cluster metrics, Azure Monitor for the infrastructure layer, and our custom dashboard for job status. By the time I've correlated everything, it's been twenty minutes and people are already escalating." [10:40:10]

> "I get probably 300 alerts a day. Maybe five of them actually need attention. I've started just ignoring most of them, which I know is dangerous, but what else can I do?" [10:40:10]

**Emotional Tone & Emphasis:**
- Stressed and overloaded
- Aware of risk in current coping strategies

**Stated Challenges:** Fragmented monitoring; slow incident correlation; severe alert fatigue
**Workarounds:** Ignores most alerts; mental model of "which alerts actually matter"

---

### Q4: "If you could change one thing about the platform, what would it be?"
**Category:** Improvement / Vision
**Timestamp:** 02/20/26 10:55:00 UTC

**Response Summary:**
Marcus's top priority would be a self-service portal that handles common requests automatically — dev box provisioning, GPU queue status, dependency troubleshooting. This would free him to work on systemic improvements instead of fighting fires.

**Key Points:**
- Self-service portal is top priority.
- Wants to shift from reactive support to proactive platform engineering.
- Believes automation could eliminate 60%+ of current support burden.

**Participant Verbatims:**
> "Give me a self-service portal where people can provision their own dev boxes, check the GPU queue, and troubleshoot the top ten issues without pinging me. That alone would give me back half my week." [10:55:00]

> "I became a platform engineer to build things, not to be a human FAQ bot. But right now that's basically my job." [10:55:00]

**Emotional Tone & Emphasis:**
- Passionate and clear-eyed
- Strong sense of what the role should be

---

## Pain Points

- 60% of support requests are repetitive and could be self-service
- No ticketing or priority system for support requests
- GPU priority system is gamed — everything marked critical
- Manual GPU rebalancing takes 4-5 hours per week
- Monitoring is fragmented across three separate systems
- Alert fatigue from 300+ daily alerts with low signal-to-noise ratio
- Incident correlation is slow and manual

---

## Jobs to Be Done

| # | Job Statement | Evidence |
|---|---------------|----------|
| 1 | When users have common platform issues, I want them to self-service, so I can focus on systemic improvements instead of repetitive support. | "I'd say maybe 60% of what I answer could be a FAQ or a self-service tool. But nobody has time to build that." |
| 2 | When managing GPU allocation, I want an intelligent queue system, so jobs are scheduled by actual importance rather than gamed priority labels. | "Everyone marks their job as critical. When everything is critical, nothing is critical." |
| 3 | When responding to incidents, I want correlated observability across all systems, so I can diagnose issues in minutes instead of twenty. | "By the time I've correlated everything, it's been twenty minutes and people are already escalating." |
| 4 | When monitoring the platform, I want high-signal alerts only, so I can respond to real issues instead of tuning out noise. | "I get probably 300 alerts a day. Maybe five of them actually need attention." |

---

## Recurring Themes

### Theme: Support & Communication
**Participant Emphasis:** High
**Occurrences:** Q1, Q4

### Theme: GPU Reliability & Allocation
**Participant Emphasis:** High
**Occurrences:** Q2

### Theme: Monitoring & Observability
**Participant Emphasis:** High
**Occurrences:** Q3

### Theme: Manual Repetitive Steps
**Participant Emphasis:** Medium–High
**Occurrences:** Q1, Q2

---

## All Verbatims Index

| # | Verbatim | Timestamp | Topic |
|---|----------|-----------|-------|
| 1 | "My day is basically Slack whack-a-mole…" | 10:05:20 | Support |
| 2 | "I'd say maybe 60% of what I answer could be a FAQ…" | 10:05:20 | Self-service |
| 3 | "Everyone marks their job as critical…" | 10:22:45 | GPU allocation |
| 4 | "I spend probably four or five hours a week…" | 10:22:45 | Manual work |
| 5 | "When something goes down, I've got to check Grafana…" | 10:40:10 | Monitoring |
| 6 | "I get probably 300 alerts a day…" | 10:40:10 | Alert fatigue |

---

## Notable Quotes (Top)

> "My day is basically Slack whack-a-mole. Same ten questions, every single day." [10:05:20]
> — Marcus Chen, on support burden

> "I became a platform engineer to build things, not to be a human FAQ bot." [10:55:00]
> — Marcus Chen, on role misalignment

---

## Behavioral Observations
- Participant frequently sighed when describing support workload.
- Spoke faster and more emphatically when describing the alert fatigue problem.
- Visibly lit up when discussing the self-service portal vision.

---

## Validation Checklist
- [x] ALL verbatims are exact participant speech
- [x] ALL verbatims include timestamps
- [x] No interviewer speech included as verbatims
- [x] Continuous thoughts not split
- [x] Filler words preserved
- [x] Emotional tone based on observable cues
- [x] Missing data marked as "Not stated"
