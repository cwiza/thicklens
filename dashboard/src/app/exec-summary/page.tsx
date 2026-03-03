import { loadInterviews, extractThemes } from "@/lib/interviews";
import BigPictureCards from "./big-picture-cards";
const impactMap: Record<string, string> = {
  "Documentation Gaps":
    "Morgan's team faces a 6-month onboarding ramp due to scattered, branched documentation. Quinn couldn't even evaluate the platform because setup docs were unclear. 5 of 8 participants describe documentation gaps. Impact: 200+ hours per new hire wasted on doc hunting instead of productive research.",
  "Competitor Experience Gap":
    "Taylor (with competitor onsite experience) identifies specific capability gaps: integrated Slack notifications, chatbot-driven debugging, and self-serve diagnostics. This isn't just preference — it's a concrete capability gap that signals what 'good' looks like for frontier model teams.",
  "Emotional Cost of Tooling":
    "Morgan: 'At some point we feel like we're the testers of the platform.' The daily experience of fighting infrastructure creates frustration and burnout. Researchers spend more time on ops than science. This is a direct retention risk for talent who compare the experience to competitors.",
  "Environment Instability":
    "Researchers lose work to environment breakdowns, service outages, and platform changes that break existing workflows. Dev environments are fragile — switching branches can destroy configurations. Morgan's team absorbs the organizational pain of being early adopters of unstable features.",
  "Ad-hoc Knowledge Sharing":
    "Critical knowledge lives in Teams chats, informal conversations, and tribal memory. Morgan and Alex serve as de facto knowledge hubs for their teams. There is no structured capture — creating fragile oral traditions that break when key people are unavailable.",
  "Forced Role Expansion":
    "Alex describes carrying '2 roles' — researcher plus platform support. Morgan's team absorbs organizational debugging burden. Researchers must become infrastructure engineers, debuggers, and ops specialists instead of focusing on science. Note: Alex's burden is partly role-specific (support lead).",
  "GPU Resource Contention":
    "All 8 participants describe GPU scarcity as their dominant constraint. Jordan waited 2 minutes to 60 days for the same request type. Riley's team runs dummy jobs to hold GPUs. Priority inflation has made 'critical' meaningless — Jordan: 'It's like a race to the top… everyone just ends up setting critical.'",
  "GPU Scarcity & Unpredictability":
    "Jordan: allocation ranges from 2 minutes to 60 days for the same GPU tier. Midnight allocation windows force researchers to choose between sleep and compute (3 of 8 affected by timezone trap). 6-hour idle timeouts destroy local state, requiring full environment rebuilds.",
  "GPU Allocation Anxiety":
    "5 of 8 participants describe allocation anxiety — monitoring queues obsessively, gaming priority systems, running dummy jobs to prevent deallocation. Jordan: 'It took a week to even get a GPU cluster. That was the big bottleneck.' This should be classified as blocker-level, not friction.",
  "Flying Blind Without Observability":
    "Taylor: 'If you don't have those services up, you're flying blind.' 3 of 8 describe fragmented monitoring across MetricsHub, ComputeGrid, JobScheduler, and ad-hoc dashboards. Researchers must synthesize signals from 5+ tools with no unified narrative. Tool reliability is independent of GPU scarcity — it's its own problem.",
  "Onboarding Overwhelm":
    "Morgan measured a 6-month proficiency ramp. Quinn hit branching documentation confusion on day one. Sam experienced 2-week delays. Jordan had smooth onboarding (clean environment) — showing variance depends on preconditions, not the guide itself. Impact: 200+ hours per new hire.",
  "Slowness during execution and monitoring":
    "Execution and monitoring workflows are sluggish — long waits for jobs, slow dashboards, and delays that compound across the research cycle. When combined with GPU uncertainty, every slowdown amplifies the feeling of lost time.",
  "Undocumented Complexity":
    "Quinn's team abandoned the platform due to framework customization constraints for agentic training. This is N=1 evidence but represents strategic churn risk for next-generation use cases. Taylor also noticed the platform lacks this capability.",
  "Informal Knowledge Networks":
    "Researchers rely on personal networks to learn how the platform works. Knowledge transfer depends on who you know rather than what's documented. Morgan and Alex are critical knowledge nodes — if they leave, institutional knowledge leaves with them.",
  "EvalBench as Primary Bottleneck":
    "Alex encounters EvalBench as a specific bottleneck in evaluation workflows — slow metadata, limited filtering, job scheduling friction. Evidence from 1 of 8 participants. Important for Alex's workflows but not representative of the broader user base.",
};

const recMap: Record<string, string> = {
  "Documentation Gaps":
    "Immediate (1–2 weeks): Audit current docs for branched paths and dead ends. Capture tribal knowledge from Morgan, Jordan, Alex.\nShort-term (3–4 weeks): Linearize documentation into one guided path per workflow. Single searchable knowledge base.\nLong-term (8+ weeks): Contextual help integrated into the tool. Auto-generate docs from platform telemetry.",
  "Competitor Experience Gap":
    "Immediate (1–2 weeks): Catalog specific patterns Taylor praises — Slack integration, bot-driven diagnostics, self-serve tools.\nShort-term (4–8 weeks): Implement Slack/Teams notification when GPU allocated (with job-start link).\nLong-term (8+ weeks): Chatbot-driven root-cause analysis matching competitor's developer experience.",
  "Emotional Cost of Tooling":
    "Immediate: Acknowledge the emotional cost in stakeholder communications — this is a retention risk, not just a productivity issue.\nShort-term (4–6 weeks): Reduce daily frustrations with reliability improvements across top-used tools.\nLong-term: Measure researcher satisfaction quarterly. Set target for 'time on science vs. ops.'",
  "Environment Instability":
    "Immediate (1–2 weeks): Automated environment health checks with proactive alerts before failures impact work.\nShort-term (4–6 weeks): Checkpoint and restore so environment loss doesn't mean lost work.\nLong-term (8+ weeks): Immutable environment configurations that survive branch switches and platform updates.",
  "Ad-hoc Knowledge Sharing":
    "Immediate (1 week): Identify top 20 most-asked questions from Teams channels.\nShort-term (3–4 weeks): Turn repeated Q&As into searchable documentation. Curated FAQ fed by support conversations.\nLong-term (8+ weeks): Community knowledge base integrated into the platform with automatic indexing of solved issues.",
  "Forced Role Expansion":
    "Immediate (1–2 weeks): Identify top 5 infrastructure tasks researchers shouldn't need to do.\nShort-term (4–8 weeks): Abstract infrastructure behind higher-level interfaces. One-click common operations.\nLong-term (8+ weeks): Researchers should not need to understand Kubernetes, Docker networking, or storage drivers to run training.",
  "GPU Resource Contention":
    "Immediate (1–2 weeks): Email + Slack notification when GPU allocated. Publish priority system guidelines to combat inflation.\nShort-term (4–8 weeks): Transparent queue position and wait-time estimates. Fair-share scheduling.\nLong-term (6–12 weeks): Auto-start architecture. State preservation across deallocation.",
  "GPU Scarcity & Unpredictability":
    "Immediate (1–2 weeks): GPU allocation notifications. Analyze wait-time distribution from telemetry logs (validate Jordan's 60-day outlier).\nShort-term (4–8 weeks): Reservation windows for critical experiments. Wait-time estimator by tier.\nLong-term (6–12 weeks): Auto-start when GPUs available. State preservation so deallocation isn't destructive.",
  "GPU Allocation Anxiety":
    "Immediate (1–2 weeks): Queue position indicators and wait-time estimates. Notify researchers when resources become available.\nShort-term (4–6 weeks): SLA transparency — publish actual allocation percentiles by tier and time-of-day.\nLong-term (8+ weeks): Eliminate anxiety at the root via auto-start and predictable scheduling.",
  "Flying Blind Without Observability":
    "Immediate (1–2 weeks): Publish real uptime for MetricsHub, ComputeGrid, JobScheduler (last 30 days). Create status dashboard.\nShort-term (4–6 weeks): Single unified observability dashboard (not 3 separate tools).\nLong-term (8+ weeks): Chatbot-driven root-cause analysis in Teams/Slack, like competitor's workflow.",
  "Onboarding Overwhelm":
    "Immediate (1 week): Document preconditions checklist (Docker, WSL, GPU drivers) — Jordan's smooth onboarding shows preconditions matter.\nShort-term (2–4 weeks): Guided 'first successful job' flow with progress tracking and automated environment setup.\nLong-term (8+ weeks): Self-serve onboarding that adapts to the user's role and experience level.",
  "Slowness during execution and monitoring":
    "Immediate (1 week): Profile monitoring dashboard performance. Identify worst bottlenecks.\nShort-term (4–6 weeks): Caching and incremental updates to reduce perceived latency.\nLong-term (8+ weeks): Real-time streaming job status. Predictive completion estimates.",
  "Undocumented Complexity":
    "Immediate (2 weeks): Audit whether framework customization is Quinn-only or a broader silent churn risk.\nShort-term (4–8 weeks): Configuration templates for common scenarios (SFT, RL, evaluation). Smart defaults.\nLong-term: Strategic decision — will the platform support agentic training customization? If not, document limitations explicitly.",
  "Informal Knowledge Networks":
    "Immediate (1 week): Map the knowledge network — who do people go to? Document the top 10 'tribal knowledge' items.\nShort-term (3–4 weeks): Make informal knowledge formal. Index most-asked questions from Teams channels.\nLong-term (8+ weeks): Build community knowledge into the platform. Reduce dependency on individual knowledge hubs.",
  "EvalBench as Primary Bottleneck":
    "Immediate: Validate scope — confirm whether EvalBench friction extends beyond Alex's evaluation workflows.\nShort-term (4–8 weeks): If confirmed broader, improve EvalBench metadata speed and filtering.\nLong-term: Consider architectural alternatives for common job patterns if EvalBench proves systemic.",
};

export default function ExecSummaryPage() {
  const interviews = loadInterviews();
  const themes = extractThemes(interviews);
  const totalPains = interviews.reduce((s, i) => s + i.painPoints.length, 0);
  const totalQuotes = interviews.reduce((s, i) => s + i.quotes.length, 0);

  const blockers = themes.filter((t) => t.severity === "blocker");
  const friction = themes.filter((t) => t.severity === "friction");
  const paperCuts = themes.filter((t) => t.severity === "paper-cut");

  const topFindings = themes.slice(0, 5).map((t) => ({
    theme: t.theme,
    participants: t.count,
    severity: t.severity,
    impact: impactMap[t.theme] || `Affects ${t.count} of ${interviews.length} participants.`,
    recommendation: recMap[t.theme] || "Further investigation recommended.",
    quote: t.quotes[0] || null,
  }));

  return (
    <div className="max-w-4xl">
      {/* SLIDE 1: Title */}
      <div className="mb-16 pb-10 border-b-2 border-orange-200">
        <p className="text-xs font-medium text-orange-600 uppercase tracking-widest mb-3">
          Executive Summary
        </p>
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          ThickLens UX Research
        </h1>
        <p className="text-lg text-gray-600">
          Findings from {interviews.length} researcher interviews · {totalPains}{" "}
          pain points · {totalQuotes} direct quotes · {themes.length} themes
          identified
        </p>
        <div className="mt-4">
          <a
            href="/interviews"
            className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 text-orange-700 text-sm font-medium rounded-lg hover:bg-orange-100 transition-colors"
          >
            📝 View all {interviews.length} sources →
          </a>
        </div>
      </div>

      {/* SLIDE 2: The Big Picture */}
      <div className="mb-16 pb-10 border-b-2 border-gray-100">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-2">
          Slide 1
        </p>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">The Big Picture</h2>
        <BigPictureCards
          blockers={blockers}
          friction={friction}
          paperCuts={paperCuts}
          totalInterviews={interviews.length}
        />
        <p className="text-gray-700 leading-relaxed">
          Across {interviews.length} interviews, researchers described a
          system in <strong>cascade failure</strong>: GPU scarcity forces
          defensive behaviors (hoarding, dummy jobs, priority inflation), which
          creates secondary friction that individuals attribute to documentation
          gaps, reliability issues, and tool failures. The platform works, but
          researchers spend significant time managing infrastructure instead of
          running experiments.
        </p>
      </div>

      {/* Pain Cascade Model (from Apoc's cross-reference analysis) */}
      <div className="mb-16 pb-10 border-b-2 border-gray-100">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-2">
          System Dynamics
        </p>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">The Pain Cascade</h2>
        <p className="text-gray-600 text-sm mb-6">
          GPU scarcity is not just a pain point — it is an orchestrating constraint
          that forces cascading defensive behaviors across the platform.
        </p>
        <div className="flex flex-col md:flex-row items-stretch gap-3 mb-6">
          {[
            { label: "GPU Scarcity", detail: "2 min – 60 day waits", color: "bg-red-50 border-red-200 text-red-800" },
            { label: "Hoarding & Dummy Jobs", detail: "Riley's team keeps GPUs busy", color: "bg-orange-50 border-orange-200 text-orange-800" },
            { label: "Priority Inflation", detail: "Everyone sets 'critical'", color: "bg-yellow-50 border-yellow-200 text-yellow-800" },
            { label: "Doc & Tool Gaps Invisible", detail: "No bandwidth to learn", color: "bg-gray-50 border-gray-200 text-gray-700" },
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-3 flex-1">
              <div className={`flex-1 border rounded-lg px-4 py-3 ${step.color}`}>
                <p className="font-semibold text-sm">{step.label}</p>
                <p className="text-xs mt-1 opacity-80">{step.detail}</p>
              </div>
              {i < 3 && (
                <span className="text-gray-400 text-lg font-bold hidden md:block">→</span>
              )}
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-500 italic">
          ⚠️ Counter-Analyst caveat: Documentation and tool reliability are also independent blockers —
          fixing GPU alone won't resolve 100% of secondary friction. Parallel execution recommended.
        </p>
      </div>

      {/* Key Voices — the most visceral quotes (from Mouse) */}
      <div className="mb-16 pb-10 border-b-2 border-gray-100">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-2">
          Key Voices
        </p>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          What Researchers Are Saying
        </h2>
        <div className="space-y-4">
          {[
            { quote: "At some point we feel like we're the testers of the platform.", speaker: "Morgan", context: "on being first to hit broken features" },
            { quote: "If you don't have those services up, you're flying blind.", speaker: "Taylor", context: "on monitoring tool reliability" },
            { quote: "It took a week to even get a GPU cluster. That was the big bottleneck.", speaker: "Jordan", context: "on GPU allocation delays" },
            { quote: "It's like a race to the top… everyone just ends up setting critical.", speaker: "Jordan", context: "on priority inflation" },
          ].map((v, i) => (
            <div key={i} className="bg-gray-50 border-l-4 border-orange-400 rounded-r-lg px-6 py-4">
              <p className="text-gray-800 italic text-lg leading-relaxed">
                &ldquo;{v.quote}&rdquo;
              </p>
              <p className="text-sm text-gray-500 mt-2">
                — {v.speaker}, {v.context}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* SLIDE 3–7: Top Findings */}
      {topFindings.map((finding, idx) => (
        <div
          key={finding.theme}
          className="mb-16 pb-10 border-b-2 border-gray-100"
        >
          <p className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-2">
            Slide {idx + 2}
          </p>
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-2xl font-bold text-gray-900">
              {finding.theme}
            </h2>
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                finding.severity === "blocker"
                  ? "bg-red-100 text-red-700"
                  : finding.severity === "friction"
                  ? "bg-orange-100 text-orange-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {finding.severity}
            </span>
            <span className="text-sm text-gray-500">
              {finding.participants}/{interviews.length} participants
            </span>
          </div>

          {/* Impact */}
          <div className="mb-6">
            <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
              Impact
            </h3>
            <p className="text-gray-700 leading-relaxed text-lg">
              {finding.impact}
            </p>
          </div>

          {/* Key Quote */}
          {finding.quote && (
            <div className="bg-gray-50 border-l-4 border-orange-400 rounded-r-lg px-6 py-4 mb-6">
              <p className="text-gray-800 italic text-lg leading-relaxed">
                &ldquo;{finding.quote.text}&rdquo;
              </p>
              <p className="text-sm text-gray-500 mt-2">
                — {finding.quote.participant}
              </p>
            </div>
          )}

          {/* Recommendation */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg px-6 py-4">
            <h3 className="text-xs font-medium text-blue-600 uppercase tracking-wide mb-2">
              Recommendation
            </h3>
            <div className="text-blue-900 leading-relaxed space-y-1.5">
              {finding.recommendation.split("\n").map((line: string, i: number) => (
                <p key={i} className={line.startsWith("Immediate") || line.startsWith("Short-term") || line.startsWith("Long-term") ? "font-medium" : ""}>
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
      ))}

      {/* SLIDE: What's Next */}
      <div className="mb-16 pb-10 border-b-2 border-gray-100">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-2">
          Slide {topFindings.length + 2}
        </p>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          What&rsquo;s Next
        </h2>
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <span className="w-8 h-8 rounded-full bg-red-100 text-red-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
              1
            </span>
            <div>
              <h3 className="font-semibold text-gray-900">
                Address blockers first
              </h3>
              <p className="text-gray-600 text-sm">
                {blockers.map((b) => b.theme).join(", ")} — these affect the
                majority of researchers and should be prioritized.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="w-8 h-8 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
              2
            </span>
            <div>
              <h3 className="font-semibold text-gray-900">
                Reduce daily friction
              </h3>
              <p className="text-gray-600 text-sm">
                Automation of repetitive tasks and tool consolidation can
                recover 30+ minutes per researcher per day.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
              3
            </span>
            <div>
              <h3 className="font-semibold text-gray-900">
                Continue research
              </h3>
              <p className="text-gray-600 text-sm">
                {interviews.length} interviews conducted so far. Additional
                interviews will strengthen evidence and may surface new themes.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Methodology note */}
      <div className="p-5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-600">
        <h3 className="font-semibold text-gray-800 mb-2">Methodology</h3>
        <p>
          {interviews.length} semi-structured interviews with ML researchers
          using ThickLens. Interviews were transcribed, analyzed for pain
          points and workflow friction, then synthesized into {themes.length}{" "}
          themes using keyword-based thematic analysis. Severity is based on
          participant frequency: <strong>Blocker</strong> (60%+),{" "}
          <strong>Friction</strong> (30–60%),{" "}
          <strong>Paper-cut</strong> (&lt;30%).{" "}
          {totalQuotes} direct quotes and {totalPains} pain points were
          extracted as supporting evidence.
        </p>
      </div>
    </div>
  );
}
