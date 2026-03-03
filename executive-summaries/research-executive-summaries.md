# Acme Platform Research Executive Summaries

**Purpose:** Slide-ready talking points for Dev Leadership  
**Audience:** Product/engineering leaders who want "what should we do" not "what we observed"  
**Evidence base:** 8 participant interviews + 1 Teams chat analysis  
**Status:** Early signals (not final conclusions)

---

## The Early Picture

**Headline:** The platform has three independent structural problems — and fixing only the loudest one won't fix the others.

- Research platforms fail in predictable ways: compute scarcity gets the attention, but scattered knowledge and fragmented tooling quietly erode productivity at the same rate. Orange has all three, and they don't share a root cause.
- GPU allocation is the dominant complaint — it's the constraint researchers feel every day. But documentation gaps and observability blind spots showed up just as consistently, and they don't resolve when GPUs are plentiful.
- The pattern is stable across researchers in platform support, frontier model training, and agentic workflows — these aren't individual gripes, they're structural.
- A competitive comparison from a researcher with OpenAI experience sharpens the picture: integrated tooling, self-serve diagnostics, and maintained documentation are table stakes elsewhere.

> "At some point we feel like we're the testers right of of the of the platform." — Morgan

**Worth exploring:** These are early signals, not final conclusions. The themes show up regardless of who we talk to or what kind of research they do, which suggests structural issues rather than individual frustrations.

---

## Documentation & Onboarding

**Headline:** Documentation gaps look like paper cuts — a missing page here, an outdated wiki there — but they compound into a systemic onboarding failure.

- New researchers spend months assembling institutional knowledge that should take days, because critical information is scattered across wikis, Teams chats, and tribal memory. The knowledge exists — it's just impossible to find when you need it.
- Setup documentation has branching paths without clear guidance on which branch to follow, turning a "get started" task into an archaeology project. Researchers discover critical steps by accident or by asking the right person at the right time.
- When platform components change between commits, there's no changelog or migration guide. Researchers remove broken arguments blindly, accepting quality trade-offs they can't even measure.
- Community channels confirm this isn't isolated: new researchers repeatedly ask the same foundational questions, because the answers are buried in archived threads and informal knowledge networks.

> "There was some documents about how to set up the pipeline, but actually it has a lot of branches and you don't know which branch you should choose." — Quinn

**Worth exploring:** A focused documentation effort — linearizing setup paths, consolidating tribal knowledge, adding changelogs — could dramatically compress onboarding timelines. The institutional knowledge exists in people's heads; capturing it is bounded work that can run in parallel with other improvements.

---

## GPU Scarcity & Related Problems

**Headline:** Unpredictable compute isn't just slow — it makes experiment planning impossible and forces researchers into adversarial behaviors they shouldn't need.

- When the same request type can take two minutes or sixty days, researchers can't plan experiments, estimate timelines, or commit to research directions with any confidence. The variance itself is the problem, not just the wait.
- Timezone-mismatched allocation creates a structural trap: GPUs arrive overnight, idle timeouts reclaim them before morning, and the researcher wakes up to find their window has already closed. This isn't bad luck — it's a systemic design gap.
- Researchers develop defensive workarounds: running dummy computations to prevent deallocation, scripting orchestration layers to compensate for missing platform features, monitoring queues at odd hours. These behaviors are rational responses to an irrational system.
- Community threads confirm the pattern: queue position is invisible, wait times are unpredictable, and no one knows whether they're hours or weeks from allocation.

> "Many times I get a cluster at midnight and before I wake up it has been released." — Casey

> "You provision the dev box, you wait a bunch of time for it, and then it happens to get provisioned while you're asleep and you have to just do that. It's just that that's just like a terrible feeling." — Jordan

**Worth exploring:** Queue transparency, auto-start capabilities, and timezone-aware allocation windows could reduce the anxiety without requiring a full architecture rework. Understanding the actual wait-time distribution (through telemetry) would clarify whether this is a capacity problem or a scheduling problem — and they have very different solutions.

---

## Manual & Repetitive Steps

**Headline:** When a platform doesn't automate the boring parts, researchers become involuntary infrastructure engineers — and science output drops accordingly.

- There's a hidden role expansion happening: researchers are expected to do science, but they spend a significant share of their time on infrastructure management, debugging platform failures, and compensating for missing automation. The platform is quietly converting scientists into ops specialists.
- Observability is fragmented across multiple tools and dashboards with no unified surface. When something fails, researchers don't get a diagnosis — they get a scavenger hunt across disconnected monitoring systems.
- Basic reliability gaps in foundational services (VPN, authentication, connectivity) create friction that compounds daily. Restarting a laptop every other day because of authentication failures isn't a minor annoyance — it's death by a thousand cuts.
- At competitor organizations, these problems are solved with self-serve diagnostics and bot-driven root-cause analysis. The gap isn't about ambition — it's about whether the platform treats researcher time as expensive.

> "Every scientist have to serve like 2 roles." — Alex

> "If you don't have those services up, you essentially are flying blind." — Taylor, on observability gaps

**Worth exploring:** Unified observability, auto-diagnostic tooling, and improved service reliability could free researchers from involuntary role expansion. These are parallel workstreams that don't depend on GPU improvements.

---

## What We Could Do

**Headline:** The three blockers are independent — which means they can be attacked in parallel, with quick wins building trust while architecture work proceeds.

**Phase 1: Foundation & Quick Wins (Weeks 1-4)**
- GPU telemetry analysis: understand the actual wait-time distribution, timezone trap frequency, and outlier causes
- Auto-start notification system: alerts when GPUs become available, so researchers don't have to monitor queues manually
- Documentation linearization: audit branching paths, consolidate tribal knowledge, establish changelogs
- Tool reliability baseline: measure foundational service uptime and establish expectations

**Phase 2: Core Improvements (Weeks 4-12, parallel execution)**
- GPU scheduling improvements: auto-start architecture, state preservation across deallocation, timezone-aware windows
- Documentation rewrite: linearized onboarding paths that compress ramp time from months to weeks
- Unified observability dashboard: consolidate fragmented monitoring surfaces into a single pane of glass
- Diagnostic automation: bot-driven root-cause analysis for common failure patterns

**Phase 3: Strategic Decisions (Weeks 12+)**
- Framework customization audit: decide whether Orange will support emerging training paradigms (e.g., agentic workflows)
- Shared team storage for data collaboration
- Evaluation tooling improvements: speed, metadata support, subsampling

**Worth exploring:** The assumption that "fixing GPU cascades everything else" doesn't hold — docs and observability are independent blockers. Parallel execution reduces time-to-value and builds researcher trust while longer-term architecture work proceeds.

---

## Emotional Cost & Retention Risk

**Headline:** Unreliable tooling doesn't just slow researchers down — it changes how they feel about their work, and that's a retention problem hiding in plain sight.

- Platform frustration has a particular emotional signature: it's not anger, it's resignation. When researchers stop expecting things to work and start building workarounds as their default operating mode, they've normalized a level of friction that shouldn't be normal.
- The language researchers use is telling — "terrible feeling," "0% of the time that something works," "I don't have a better solution." This isn't the language of feature requests. It's the language of people who've stopped believing improvement is coming.
- Researchers with experience at competitor organizations notice the gap viscerally. The contrast between "the platform empowers me" and "the platform requires me to work around it" is a retention signal, not a satisfaction survey data point.
- The expectation misalignment is the core issue: researchers expect product-grade reliability from their platform, but they're experiencing research-prototype instability. That gap erodes trust faster than any single feature fix can restore it.

> "At some point we feel like we're the testers right of of the of the platform." — Morgan

> "It's just like a terrible feeling." — Jordan, on missed GPU windows

**Worth exploring:** This is a culture problem wearing a tooling mask. Addressing observability, documentation, and GPU predictability isn't just operational improvement — it's a signal to researchers that their time and experience are valued. The emotional cost is real and compounds over time.

---

## Competitive Comparison: The OpenAI Gap

**Headline:** When researchers have seen better, they measure everything against it — and the gap between "self-serve empowerment" and "escalation dependency" is the gap that drives attrition.

- The competitive gap isn't about specific features — it's about a philosophy of researcher empowerment. At well-tooled organizations, launching a job automatically bundles monitoring links, diagnostics are bot-driven, and documentation has clear ownership. Researchers never have to ask "where do I look?"
- Self-serve diagnostics change the entire support model: instead of escalating to a person and waiting for a response, researchers get automated root-cause analysis. The result is that debugging shifts from "who do I ask?" to "what does the system tell me?"
- Documentation ownership is a cultural choice, not a tooling problem. When someone is explicitly accountable for keeping a page current, knowledge doesn't decay. When no one is, it decays within weeks.
- The contrast in researcher language is stark: "empowers every employee to do stuff by themselves" versus "sometimes it feels unfair to ping folks." One environment builds autonomy; the other builds learned helplessness.

> "That gives every employee sort of empowers every employee to like do stuff by themselves." — Taylor, on competitor tooling

**Worth exploring:** This is a strategic signal about what frontier-talent expects from a research platform. Diagnostic bot integration, unified monitoring, and documentation ownership practices could close the perceived empowerment gap — and they're bounded investments, not moonshots.

---

## Community Signal Corroboration

**Headline:** When the same pain points show up in interviews and in community channels independently, it stops being anecdotal — it's structural.

- Community channels surface the same three themes — GPU allocation confusion, onboarding friction, and documentation discoverability — at high volume. These aren't echoes of the interviews; they're independent confirmation from a broader population.
- The community language mirrors the interview findings: "no visibility into queue position," "taking weeks instead of days," "documentation spread across wikis, archived Teams messages, and informal knowledge networks." The pattern is consistent whether you ask people directly or observe their organic behavior.
- Tool fragmentation shows up in community discussions the same way it shows up in interviews: researchers describe juggling multiple dashboards with no unified workflow, losing context as they switch between systems.
- Support channel responsiveness is itself a signal: when questions go unanswered for days, researchers stop asking — and start building workarounds or leaving the platform quietly.

> "That's like a black hole. Like I hate that channel." — Morgan, on support channels

**Worth exploring:** Community signal validates the interview patterns at broader scale. The themes aren't artifacts of who we happened to talk to — they reflect broadly felt pain, which increases confidence that improvements will have wide impact.

---

## Agentic Training as Strategic Fork

**Headline:** When a platform can't support the next generation of research methods, teams don't file feature requests — they quietly leave.

- Agentic training represents a frontier research paradigm that requires deep framework customization: async rollouts, custom reward functions, tight integration between training and evaluation. Standard pipelines aren't sufficient, and the gap isn't closable with configuration changes.
- The pattern is silent churn: a team evaluates the platform, discovers the framework layer isn't extensible enough, and migrates to open-source alternatives. No escalation, no feature request — just a lost user who represents the future direction of ML research.
- This isn't about one team's preferences — it's about whether the platform's architecture can accommodate research methods that are becoming mainstream. If the framework layer is rigid, every team doing non-standard training will hit the same wall.
- The strategic question is binary: Will Orange support advanced training paradigms? If yes, that's significant architecture work. If no, that should be an explicit, documented decision — not something teams discover through trial and error.

> "If we can't control the training framework layer, it is very hard to do that kind of work." — Quinn

**Worth exploring:** This warrants an audit of other advanced teams to understand whether the framework customization constraint is a broader silent blocker. The decision about whether to support emerging paradigms is strategic — it should be made deliberately, not by default.

---

## OSB as Evaluation Bottleneck

**Headline:** Evaluation tooling is the quiet bottleneck that researchers work around rather than complain about — but workarounds have a cost.

- Evaluation-heavy workflows depend on tools that can load, subsample, and inspect complex outputs (screenshots, workbook results, multimodal data). When those tools are slow or lack key capabilities, the entire evaluation loop slows down — and researchers either wait or build ad-hoc alternatives.
- The gap isn't catastrophic; it's erosive. Researchers deprioritize it themselves because infrastructure stability feels more urgent. But "I'll live with it" isn't the same as "it's fine" — it's deferred friction that adds up over time.
- Missing capabilities like subsampling and metadata support mean researchers can't do evaluation at the granularity their work requires without leaving the platform's toolchain.

> "I have no idea how I can do subsampling with with with ComputeGrid." — Alex

**Worth exploring:** Evaluation tooling improvements are lower priority than GPU, documentation, and observability — but they're worth keeping on the roadmap as the platform stabilizes. The researchers who need these capabilities will benefit from targeted improvements once core reliability is addressed.

---

## Summary: Three Independent Blockers

**Headline:** The biggest strategic insight isn't any single problem — it's that the three main problems are independent, which means the usual "fix the biggest thing first" approach leaves two blockers untouched.

- GPU scarcity, documentation gaps, and observability fragmentation each block researchers in different ways, at different moments, for different reasons. Fixing one doesn't cascade into the others. They need parallel solutions.
- The instinct to sequence — fix GPU first, then docs, then tooling — is understandable but counterproductive here. A researcher who gets faster GPU allocation but still can't find setup documentation or diagnose failures is still blocked.
- Quick wins exist in each workstream: auto-start notifications for GPU, linearized onboarding paths for documentation, consolidated dashboards for observability. These build researcher trust while longer-term architecture work proceeds.
- The retention signal running through all three problems is the thread that ties them together. Researchers aren't just frustrated by individual failures — they're losing confidence in the platform's trajectory. Visible parallel progress on all three fronts is itself a retention intervention.

**Worth exploring:** Treating these as co-equal parallel priorities rather than a ranked backlog is the key strategic shift. Quick wins in each workstream demonstrate momentum and buy time for deeper architectural work.
