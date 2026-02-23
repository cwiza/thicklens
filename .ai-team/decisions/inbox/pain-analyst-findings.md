# Pain Point Registry

> **Analyst:** Pain Analyst
> **Date:** 2026-02-13
> **Corpus:** 3 interviews — Avi Arora, Elsie Nallipogu, Wen
> **Method:** Exhaustive extraction of all pain points from interview transcripts, clustered by theme, cited with verbatim quotes.

---

## Theme 1: GPU Availability & Missed GPU Windows

- **Frequency:** 3 of 3 participants
- **Severity:** High
- **Evidence:**
  - "It took like a week to even get a GPU cluster." — Avi Arora
  - "Usually it takes more time for the GPU to actually be ready than it does for me to write the code." — Avi Arora
  - "You wake up in the morning and they are already gone." — Avi Arora
  - "You provision the dev box, you wait a bunch of time for it, and then it happens to get provisioned while you're asleep… that's just like a terrible feeling." — Avi Arora
  - "GPUs get allocated at midnight and by 6 AM we missed the window." — Elsie Nallipogu
  - "Sometimes half the GPUs aren't usable." — Elsie Nallipogu
  - (Wen) She manually checks "how many GPUs her team has across clusters" each morning using `orange get quota`; no notifications when GPUs become available; GPU usage is team-priority-driven and researchers can be "evicted by critical jobs" from other teams. — Wen
- **Context:** GPU scarcity is the single most cited pain across all three participants. Allocation timing is unpredictable—often occurring overnight—causing researchers to miss their 6-hour usage windows. Half the allocated GPUs may be unusable, extending timelines from days to weeks. The scheduling burden falls entirely on the researcher rather than the system.

---

## Theme 2: Destructive Dev Box Lifecycle & Work Loss

- **Frequency:** 2 of 3 participants
- **Severity:** High
- **Evidence:**
  - "Any work that I had done here is lost unless I had saved it somewhere else." — Avi Arora
  - "Anytime you want to change branches you have to delete the dev box and make a new one." — Avi Arora
  - (Wen) Setup requires manually choosing priority level, naming resources, selecting cluster, and allocating GPU counts—"No automation exists; each step is manually configured." — Wen
- **Context:** When GPUs are reclaimed or dev boxes are paused, the underlying machine is deallocated and all local changes are lost. The system UI labels this as "paused," but the behavior is destructive. Branch switching compounds this—dev boxes are tightly coupled to the commit hash at provisioning time, forcing frequent delete-and-recreate cycles.

---

## Theme 3: Onboarding Friction & Time-to-Productivity

- **Frequency:** 3 of 3 participants
- **Severity:** High
- **Evidence:**
  - "Most of my onboarding was this getting started wiki. That was basically just the only real point of contact other than the support channel." — Avi Arora
  - "It takes up to six months to feel comfortable in Orange." — Elsie Nallipogu
  - (Wen) Must be "added to multiple security groups," obtain a YubiKey (can take a week if remote), activate Green account, and complete the Getting Started wiki checklist—"Significant delays come from waiting for prerequisites and asynchronous approval pipelines." — Wen
- **Context:** All three participants describe onboarding as prolonged and fragile. Avi's onboarding was entirely self-directed via a wiki and support channel. Elsie reports up to six months before a researcher feels proficient. Wen describes weeks of prerequisite delays (security groups, YubiKey, account activation) before any real work can begin.

---

## Theme 4: Documentation Gaps & Tribal Knowledge

- **Frequency:** 3 of 3 participants
- **Severity:** High
- **Evidence:**
  - "I only got the solution by posting in the support channel." — Avi Arora
  - "How does job management even work?" — Elsie Nallipogu
  - "People understand parts but not how it all fits together." — Elsie Nallipogu
  - (Wen) "No canonical single source of truth exists." Wen created a "personal checklist" because the real workflow is "a mess." — Wen
- **Context:** Documentation is described as scattered, too large, and difficult to navigate. Critical knowledge—around dev box provisioning, dependency management, job queuing mechanics, and cluster behavior—is not centralized. Researchers rely on Teams chats, support channels, and personal notes rather than official materials. This creates a "peel the onion" experience where problems are discovered one bug at a time without a holistic mental model.

---

## Theme 5: Monitoring & Tool Fragmentation

- **Frequency:** 2 of 3 participants
- **Severity:** High
- **Evidence:**
  - (Wen) Researchers must check "5 separate tools"—Lemon, Grafana, Humil, Go, and Weights & Biases/OneDB—with "inconsistent uptime, UX, and integration." Lemon (the core monitoring UI) is "always down." — Wen
  - (Avi) References Grafana dashboards, Teams bot notifications, Weights & Biases, and Lemon as separate tools in his workflow. — Avi Arora
- **Context:** Researchers context-switch constantly across 5–8 separate monitoring and debugging tools. There is no unified view. Lemon, the core monitoring UI, suffers from frequent downtime, making it the #1 productivity blocker during active training runs. This fragmentation compounds cognitive load during already complex training workflows.

---

## Theme 6: Lack of Auto-Start / Job Queuing UX

- **Frequency:** 2 of 3 participants
- **Severity:** High
- **Evidence:**
  - "You provision the dev box, you wait a bunch of time for it, and then it happens to get provisioned while you're asleep… that's just like a terrible feeling." — Avi Arora
  - "There is no clear or reliable queueing system; users don't know how job management works." — Elsie Nallipogu (paraphrased from interview context)
  - "How does job management even work?" — Elsie Nallipogu
- **Context:** Auto-start capability exists but requires custom scripting and is not accessible through the platform UX. Avi explicitly identified this as the single most impactful improvement. Without it, overnight GPU allocations are routinely wasted. Elsie's team lacks clarity on how job management and queuing even function, creating a double pain: the mechanism is opaque and the workaround is unavailable.

---

## Theme 7: Testing & Feature Quality Gaps

- **Frequency:** 1 of 3 participants
- **Severity:** Medium
- **Evidence:**
  - "We feel like the testers of the platform." — Elsie Nallipogu
  - "We were told GBD 401 mini worked — it didn't work for two months." — Elsie Nallipogu
  - "Just rerun it — things go away by rerunning." — Elsie Nallipogu
- **Context:** Elsie's team repeatedly encounters features announced as functional that fail under real training workloads. New features are tested only with sample scripts, not real training scenarios. This forces research teams into the role of de facto QA testers, eroding trust in the platform and causing months of escalation cycles.

---

## Theme 8: Support & Communication Gaps

- **Frequency:** 2 of 3 participants
- **Severity:** Medium
- **Evidence:**
  - "We never had this type of session for Orange." — Elsie Nallipogu
  - "Daily standups during Green were the first time we felt really heard." — Elsie Nallipogu
  - "I only got the solution by posting in the support channel." — Avi Arora
- **Context:** Users feel disconnected from the Orange team. Elsie didn't know about existing community calls or onboarding office hours. Avi's primary support mechanism was ad-hoc channel posts. The contrast with the high-touch Green transition (daily standups) highlights what researchers want but don't currently receive from Orange.

---

## Theme 9: Heavy Cognitive Load in Training Configuration

- **Frequency:** 1 of 3 participants
- **Severity:** Medium
- **Evidence:**
  - (Wen) Advanced training requires "low precision config, multi-turn renderer, numerous QL3-specific settings, and modifications to model architecture for open-source models (took a week for QL3 renderer alone)." — Wen
  - (Wen) Each training job requires navigating "dozens of config parameters, model-specific renderer logic, cluster/priority decisions, manual architecture modifications." — Wen
- **Context:** Training configuration is an extremely complex domain. Wen's walkthrough revealed dozens of parameters spanning task definition, dataset, model, hyperparameters, tool configs, precision settings, and renderer logic. For advanced RL jobs, the researcher must make manual architecture modifications that can take a week per model. This cognitive burden is unassisted by the platform.

---

## Theme 10: Platform Drift (Microsoft ↔ OpenAI)

- **Frequency:** 1 of 3 participants
- **Severity:** Medium
- **Evidence:**
  - (Elsie) "Although Orange shares a codebase with OpenAI, Microsoft is one month behind and infrastructure differences cause platform drift." She "questions whether OpenAI researchers face the same friction, suggesting a side-by-side workflow comparison while the OE program still exists." — Elsie Nallipogu
- **Context:** Orange shares a codebase with OpenAI, but Microsoft's version lags by approximately one month. Infrastructure differences create additional divergence. This drift means fixes available to OpenAI researchers may not yet exist for Microsoft users, and the shared codebase assumption masks real workflow differences.

---

## Theme 11: Priority System Gaming

- **Frequency:** 1 of 3 participants
- **Severity:** Low
- **Evidence:**
  - (Avi) The priority system "incentivizes everyone to set 'critical'"—described as a "race to the top" behavior. — Avi Arora
- **Context:** The GPU priority system lacks meaningful differentiation. Because all users are incentivized to set their jobs as "critical," the priority mechanism is effectively defeated. This undermines fair resource allocation and exacerbates GPU scarcity.

---

## Theme 12: Lack of Visibility & Notifications

- **Frequency:** 2 of 3 participants
- **Severity:** Medium
- **Evidence:**
  - "By nature, this happens all the time." — Avi Arora (on overnight GPU allocation and loss without actionable notification)
  - (Wen) "No notifications when GPUs become available. No indication when jobs are killed by higher-priority users. Limited observability during tool downtime." — Wen
- **Context:** Researchers have no proactive notification system for GPU availability, job eviction, or tool outages. Avi receives Teams bot warnings about inactivity timeouts but has no way to act on them when asleep. Wen describes a daily "polling" behavior—manually checking GPU status—because the system provides no alerts. This forces researchers into a reactive, time-wasting monitoring loop.

---

## Summary Matrix

| # | Theme | Frequency | Severity | Participants |
|---|-------|-----------|----------|-------------|
| 1 | GPU Availability & Missed Windows | 3/3 | High | Avi, Elsie, Wen |
| 2 | Destructive Dev Box Lifecycle | 2/3 | High | Avi, Wen |
| 3 | Onboarding Friction | 3/3 | High | Avi, Elsie, Wen |
| 4 | Documentation Gaps & Tribal Knowledge | 3/3 | High | Avi, Elsie, Wen |
| 5 | Monitoring & Tool Fragmentation | 2/3 | High | Avi, Wen |
| 6 | Lack of Auto-Start / Job Queuing UX | 2/3 | High | Avi, Elsie |
| 7 | Testing & Feature Quality Gaps | 1/3 | Medium | Elsie |
| 8 | Support & Communication Gaps | 2/3 | Medium | Avi, Elsie |
| 9 | Heavy Cognitive Load in Config | 1/3 | Medium | Wen |
| 10 | Platform Drift (MS ↔ OpenAI) | 1/3 | Medium | Elsie |
| 11 | Priority System Gaming | 1/3 | Low | Avi |
| 12 | Lack of Visibility & Notifications | 2/3 | Medium | Avi, Wen |
