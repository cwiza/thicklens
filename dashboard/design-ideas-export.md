# Design Exploration Ideas — Developer Experience Research

These ideas emerged from structured UX research with IC developers. Each is grounded in participant evidence and includes a design direction to help a design team get started. The research covered 8 participants across multiple teams, surfacing recurring pain points around GPU allocation, onboarding, documentation, observability, and tooling friction.

## How to Read This Document

- **Problem**: What the research found
- **Design Direction**: A concrete starting point for design exploration
- **Evidence**: Research themes and participant coverage
- **Complexity**: Lightweight 🟢 / Moderate 🟡 / Significant 🔴

---

## IC Researcher-Focused Ideas

*Ideas that directly help individual contributors — the priority list for a design squad.*

### GPU Allocation Transparency Dashboard

**Complexity:** 🟡 Moderate | **Evidence:** GPU Scarcity | **Participants:** 8/8

**Problem:** Teams request GPUs blindly with no queue visibility or wait-time predictions. Forces defensive overrequest and dummy jobs to hold resources. A transparent queue view lets researchers make confident resource decisions.

**Design Direction:** A real-time queue visualization as the centerpiece — think airport departure board meets Vercel's deployment list. Top section shows a live animated queue with each request as a horizontal bar (color-coded by team), estimated wait time counting down, and position number. Below that, historical allocation charts using area/line graphs showing wait times over the past 7/30/90 days with team-level breakdowns via toggleable series. A sidebar panel shows per-team usage gauges (used/quota) similar to AWS billing dashboards. Key interaction: clicking any queue item expands to show request details, priority tier, and a 'notify me when ready' toggle.

**Who benefits:** All researchers

---

### Guided Onboarding Pathfinder

**Complexity:** 🟢 Lightweight | **Evidence:** Documentation & Knowledge Gaps, Onboarding Friction | **Participants:** 5/8

**Problem:** Docs branch into 4+ paths (BuildCLI vs CloudDev vs WSL vs VS Code) with no guidance. New researchers waste 2-6 weeks finding the right path. A guided wizard asks about use case and recommends a single sequential path.

**Design Direction:** A choose-your-own-adventure wizard with a vertical progress rail on the left (similar to Stripe's onboarding or TurboTax's step indicator). Each step asks one clear question ('What's your primary workflow?' → 'Which IDE do you use?') with large clickable option cards, not dropdowns. A persistent 'you are here' mini-map in the corner shows the full decision tree with only the user's path highlighted, grayed-out branches visible but de-emphasized. Final screen outputs a personalized setup checklist with copy-paste commands. Branching logic means the wizard is 4–6 steps, never 12. Include a 'start over' escape hatch and a 'this doesn't match my situation' feedback button on every step.

**Who benefits:** New hires, researchers switching environments

---

### Monitoring Integration Button (Embedded Observability)

**Complexity:** 🔴 Significant | **Evidence:** Observability Gaps | **Participants:** 4/8

**Problem:** Researchers hunt through 5+ tools to debug failed jobs. When monitoring tools are down, they're "flying blind." An integrated observability surface aggregates logs, metrics, and errors in one place.

**Design Direction:** A unified log/metric/trace panel that embeds directly in the development workflow — not a separate tool, but a collapsible drawer or split-pane that appears contextually when a job fails or a build errors out. Similar to Datadog's trace waterfall or Grafana's Explore view, but scoped automatically to the user's active job/deployment. Three tabs: Logs (streaming, filterable, with search highlighting), Metrics (CPU/memory/GPU utilization sparklines for the job's timeframe), and Traces (waterfall diagram for distributed calls). A 'one-click correlate' button links a log error to the relevant metric spike and trace span. The key design principle: zero navigation to get from 'my job failed' to 'here's what went wrong.'

**Who benefits:** All researchers

---

### Dependency Error Suggester

**Complexity:** 🟡 Moderate | **Evidence:** Documentation & Knowledge Gaps, Tools Friction | **Participants:** 5/8

**Problem:** When setup breaks (undocumented dependency changes), researchers resort to trial-and-error or reading source code. A tool that analyzes errors and suggests fixes based on similar issues and changelogs.

**Design Direction:** Inline error annotations that appear directly in the terminal output or IDE, similar to GitHub Copilot's code suggestions but for environment and dependency errors. When an error is detected, a highlighted callout box appears below the error line showing: the likely cause (pulled from a 'known issues' database), a suggested fix with a copy-paste command, and a confidence score. Multiple suggestions are ranked by relevance. A 'this fixed it' / 'this didn't help' feedback button trains the system over time. The known issues database has a separate admin view — a simple table with error patterns, solutions, and hit counts, similar to Sentry's issue grouping. The experience should feel like having a senior engineer looking over your shoulder saying 'oh, I've seen this before — try this.'

**Who benefits:** Researchers troubleshooting, new users

---

### Environment Parity Debugger

**Complexity:** 🟡 Moderate | **Evidence:** Platform Instability, Researcher Burden | **Participants:** 4/8

**Problem:** Dev and prod environments diverge silently. Researchers lose hours to "works on my machine" bugs and restart laptops every other day for VPN issues. A tool comparing environment state highlights mismatches before jobs run.

**Design Direction:** A side-by-side diff view comparing local vs. remote environment state — visually identical to a git diff, but for environments instead of code. Left column: local state. Right column: remote/production state. Rows for each dimension: Python version, package versions, env vars, system configs, CUDA version, etc. Matching rows are collapsed/gray; mismatches are highlighted in red/green diff coloring with an explanation of why it matters. A 'sync' button per row offers to fix the mismatch. Top-level summary: '3 critical mismatches, 7 minor differences, 42 matched.' Runs as a pre-flight check before job submission — similar to how Terraform shows a plan before apply. Could also integrate as a VS Code extension panel.

**Who benefits:** Researchers using dev boxes

---

### Workflow State Preservation on GPU Release

**Complexity:** 🔴 Significant | **Evidence:** GPU Scarcity, Researcher Burden | **Participants:** 8/8

**Problem:** When GPUs deallocate (no warning, during sleep), researchers lose work and restart from scratch. Checkpoint/restore lets researchers resume from saved state.

**Design Direction:** A checkpoint timeline visualization similar to VS Code's Local History or macOS Time Machine. A vertical timeline on the right edge of the workspace shows save points as dots — auto-saves are small gray dots, manual checkpoints are larger blue dots with user-provided labels. Hovering a dot shows a preview tooltip (timestamp, file changes, memory footprint). One-click restore button on each checkpoint. An auto-save indicator in the status bar pulses subtly every N minutes ('Last checkpoint: 3 min ago'). When a GPU deallocation is detected, a modal appears: 'GPU released — your last checkpoint was 4 minutes ago. Restore now?' with a single button. The key emotion: 'I never have to worry about losing work.'

**Who benefits:** Global teams, all researchers

---

### OSB Performance & Metadata Upgrade

**Complexity:** 🟡 Moderate | **Evidence:** Tools & Workflow Friction | **Participants:** 2/8 (deep pain)

**Problem:** OSB evaluation tool is slow and lacks multimodal support. Researchers build custom workarounds. Performance upgrade + metadata support enables full evaluation pipeline.

**Design Direction:** A performance-first dashboard with three panels. Left panel: a real-time latency chart showing request duration over time (p50/p95/p99 lines), similar to Datadog APM's service view. Center panel: a metadata tagging UI where evaluation runs can be tagged with custom key-value pairs, filterable via a faceted search sidebar (like Elasticsearch/Kibana's discover view). Right panel: a bulk evaluation management table with sortable columns, batch select, and bulk actions (re-run, tag, export). The metadata UI should support both structured tags (model-version: v2.3) and free-text notes. Performance improvements should be visualized as before/after comparisons during rollout. Design should feel like a purpose-built internal tool — dense but not cluttered, optimized for power users who run hundreds of evaluations.

**Who benefits:** Evaluation teams

---

### Access Propagation Status Tracker

**Complexity:** 🟢 Lightweight | **Evidence:** Onboarding Friction, Platform Instability | **Participants:** Community HIGH volume

**Problem:** Approved access takes days to propagate through IdentitySync invisibly. Researchers wait blindly or post in Teams. A status tracker showing "approved → syncing → active" eliminates guessing.

**Design Direction:** A pipeline-style progress visualization showing each stage as a connected horizontal bar: Requested → Approved → Syncing → Active. Similar to CI/CD pipeline views in GitHub Actions or GitLab — each stage is a rounded pill, color-coded (gray=pending, blue=in-progress, green=complete, red=failed). The active stage pulses gently. Below the pipeline, a detail card shows: current stage description, estimated time to completion (based on historical averages), and when it entered this stage. A notification preferences section lets users choose: email, Slack, or in-app notification when propagation completes. If stuck, a 'flag for review' button escalates to the identity team. History tab shows past access requests with their total propagation time. The design should communicate 'we know this takes time and we're being transparent about it.'

**Who benefits:** New hires, researchers accessing new clusters

---

## Cross-Audience Ideas

*Ideas that benefit both ICs and leads — included here but note the dual audience.*

### Tribal Knowledge Capture Tool

**Complexity:** 🟢 Lightweight | **Evidence:** Documentation & Knowledge Gaps | **Participants:** 5/8

**Problem:** Critical workflows are learned from teammates (2-month discovery cycle), not docs. A searchable internal knowledge base lets teams post solutions once and reuse them.

**Design Direction:** A Stack Overflow-style Q&A interface scoped to internal knowledge. Main view is a searchable feed of questions sorted by recent activity or votes. Each question card shows title, tags (by team/tool/workflow), vote count, answer count, and a 'verified answer' badge (green checkmark, set by team leads). Posting flow: rich markdown editor with code block support, auto-suggested tags based on content. Answers support upvoting and a single 'accepted answer' pinned to the top. Side panel shows trending topics, unanswered questions, and top contributors. Tag taxonomy is flat but filterable: team tags (ML Infra, NLP), tool tags (Docker, K8s), workflow tags (training, eval). Similar to Stack Overflow for Teams or Notion Q&A databases.

**Who benefits:** Researchers onboarding to teams, team leads

---

### GPU Allocation SLA Tracker

**Complexity:** 🟡 Moderate | **Evidence:** GPU Scarcity, Platform Instability | **Participants:** 8/8

**Problem:** Wait times range from 2 minutes to 60 days with zero predictability. No SLA visibility. A dashboard showing historical allocation times and failure patterns sets expectations and surfaces systemic issues.

**Design Direction:** A status-page-inspired SLA dashboard (think Atlassian Statuspage or GitHub Status). Top hero section shows current SLA performance as a large percentage with a color-coded ring (green >95%, yellow 90-95%, red <90%). Below, a 90-day uptime-style grid (one square per day, colored by SLA adherence) — immediately recognizable pattern. Expandable sections per team show their specific allocation history as line charts with trend lines indicating improvement or regression over time. A 'worst offenders' callout box highlights the longest wait times in the past 30 days. Footer section shows SLA targets vs. actuals in a simple table. The visual language should feel like an honest accountability tool, not a vanity dashboard.

**Who benefits:** Team leads, researchers, platform team

---

### Community Fix Agent / Contribution Pipeline

**Complexity:** 🟡 Moderate | **Evidence:** Tools & Workflow Friction, Documentation & Knowledge Gaps, GPU Scarcity, Platform Instability | **Participants:** 7/8

**Problem:** Research findings reveal platform pain (GPU scheduling, broken docs, tool friction) but there's no structured way to turn those findings into contributions back to the platform teams. Researchers suffer in silence or post one-off Teams messages. A contribution pipeline — an agent or tool that takes research evidence and generates well-formatted bug reports, feature requests, and doc PRs routed to the right platform team — would close the loop between research discovery and platform improvement.

**Design Direction:** A triage interface where research findings are presented as cards in a Kanban-style board: Identified → Draft → Routed → In Progress → Resolved. Each card auto-generates from research evidence — the system pre-fills a draft bug report or feature request using the finding's quotes, participant count, and theme tags. The card editor allows human refinement before routing. Drag-and-drop routing lets a research lead assign cards to the appropriate platform team (GPU Infra, DevEx, Docs, Identity). Each card shows an impact score (computed from participant count × severity × frequency). A leaderboard sidebar shows which teams are most responsive to research-driven fixes. Inspired by Linear's triage queue and GitHub's issue templates — structured enough to be actionable, flexible enough to capture nuance.

**Who benefits:** Researchers (their pain gets acted on), platform teams (structured evidence instead of ad-hoc complaints), research leads (research drives real change)

---

### Unified Developer Experience Dashboard

**Complexity:** 🔴 Significant | **Evidence:** Observability Gaps, Tools & Workflow Friction | **Participants:** PM/UXR Priority

**Problem:** Developers context-switch across 5+ disconnected tools to check builds, GPU queue position, access requests, repo health, and team activity. A single-pane view aggregating key developer metrics with personalized defaults reduces cognitive load and surfaces blockers early.

**Design Direction:** A customizable widget-based homepage similar to Notion's dashboard or Jira's project overview — but for developer infrastructure. Default layout: a 2×3 grid of widgets including Build Status (green/red indicators for recent CI runs), GPU Queue Position (your current spot with ETA), Access Requests (pending/approved pipeline), Repo Health (freshness sparklines for your team's repos), Recent Activity (timeline of your actions), and Alerts (filtered to your services). Each widget is draggable, resizable, and dismissible. A widget marketplace lets users add/remove widgets from a catalog. Quick-action buttons float in the top-right: 'New GPU Request', 'File a Bug', 'Check Build.' Personalized alerts appear as a notification bell with unread count. The first-time experience offers preset layouts by role (ML Engineer, DevOps, Manager). Inspired by Grafana's dashboard builder, Datadog's homepage, and macOS Dashboard widgets.

**Who benefits:** All developers, team leads

---

## Lead & Manager-Focused Ideas

*Brief mention only — these are noted for completeness but not the priority for a design squad focused on IC tools.*

- **Onboarding Time-to-Productivity Redesign** — Redesigned first-week experience with role-based setup automation and milestone tracking to cut 2–6 week ramp-up time. *(PM/UXR Priority, 🔴 Significant)*
- **GPU Priority Queue & Scheduling** — Priority-based GPU scheduling with urgency tiers, project-level quotas, and clear escalation paths. *(PM/UXR Priority, 🔴 Significant)*
- **Code Repository Freshness Dashboard** — Dashboard tracking last-commit age per repo with staleness flags and automated nudges to drive shorter update cycles. *(PM/UXR Priority, 🟡 Moderate)*
- **Cross-Platform Data Migration Assistant** — Guided migration wizard with format detection, validation, progress tracking, and rollback for platform transitions. *(PM/UXR Priority, 🟡 Moderate)*

---

## Notes for the Design Squad

- These ideas are exploration starting points, not specs
- Evidence strength varies — check participant counts
- Ideas marked PM/UXR were identified as organizational priorities
- The design directions reference real-world patterns (Linear, Datadog, GitHub, etc.) as inspiration
- The strongest participant evidence (8/8) appears on GPU Transparency, SLA Tracker, and Workflow State Preservation
- Lightweight ideas (Onboarding Pathfinder, Tribal Knowledge, Access Tracker) may be good quick wins
