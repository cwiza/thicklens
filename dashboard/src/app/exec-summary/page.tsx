import { loadInterviews, extractThemes } from "@/lib/interviews";
import BigPictureCards from "./big-picture-cards";
const impactMap: Record<string, string> = {
  "Documentation Gaps":
    "Documentation is scattered, stale, and hard to navigate across wikis and channels. Researchers cannot form a holistic mental model of the platform. Teams resort to ad-hoc knowledge sharing via chat, creating fragile oral traditions.",
  "OpenAI vs Microsoft Experience Gap":
    "Researchers who have worked at OpenAI consistently describe a more streamlined, self-serve experience — better tooling, integrated notifications, and chatbot-driven debugging. This gap creates frustration and questions about platform investment.",
  "Emotional Cost of Tooling":
    "Researchers experience significant emotional burden from unreliable tools and infrastructure. The daily experience of fighting tooling instead of doing science creates frustration, anxiety, and burnout.",
  "Environment Instability":
    "Dev environments, services, and infrastructure are unreliable. Researchers lose work to environment breakdowns, service outages, and platform changes that break existing workflows.",
  "Ad-hoc Knowledge Sharing":
    "Critical knowledge lives in Teams chats, informal conversations, and tribal memory. There is no structured way to share learnings, workarounds, or best practices across teams.",
  "Forced Role Expansion":
    "Researchers are forced to become infrastructure engineers, debuggers, and ops specialists. Instead of focusing on science, they spend significant time managing platform concerns outside their expertise.",
  "GPU Resource Contention":
    "GPU access is a constant source of friction. Teams compete for scarce resources with no transparency into allocation, scheduling, or priority — leading to lost time and unplanned delays.",
  "GPU Scarcity & Unpredictability":
    "Not enough GPUs, wrong tier of GPUs, and unpredictable availability. Researchers wait days for allocation, lose windows when they're unavailable, and can't plan experiments reliably.",
  "GPU Allocation Anxiety":
    "The uncertainty of when and whether GPU resources will be available creates ongoing stress. Researchers describe monitoring allocation queues anxiously and gaming the system to secure compute.",
  "Flying Blind Without Observability":
    "Researchers lack visibility into job state, system health, and failure root causes. Monitoring tools are unreliable, and diagnosing failures requires navigating multiple fragmented dashboards.",
  "Onboarding Overwhelm":
    "New researchers face a daunting onboarding experience — scattered documentation, manual access requests, and no guided path. Ramp-up takes weeks to months instead of days.",
  "Slowness during execution and monitoring":
    "Execution and monitoring workflows are slow, with long wait times for jobs, sluggish dashboards, and delays that compound across the research cycle.",
  "Undocumented Complexity":
    "The platform has significant hidden complexity — undocumented configuration requirements, implicit dependencies, and agentic training workflows that require deep customization.",
  "Informal Knowledge Networks":
    "Researchers rely on personal networks and informal channels to learn how the platform works. Knowledge transfer depends on who you know rather than what's documented.",
  "OSB as Primary Bottleneck":
    "OSB (the orchestration/scheduling layer) is a recurring bottleneck. Job scheduling, priority handling, and resource allocation through OSB create friction across multiple workflows.",
};

const recMap: Record<string, string> = {
  "Documentation Gaps":
    "End-to-end workflow documentation (not reference docs) that walks through complete scenarios. Consolidate scattered wikis into a searchable, structured knowledge base with a shared glossary.",
  "OpenAI vs Microsoft Experience Gap":
    "Study the specific tooling patterns researchers praise at OpenAI — integrated notifications, chatbot-driven debugging, self-serve diagnostics — and prioritize closing the biggest gaps.",
  "Emotional Cost of Tooling":
    "Invest in reliability and polish for the tools researchers touch daily. Reducing daily frustrations has outsized impact on researcher retention and satisfaction.",
  "Environment Instability":
    "Automated environment health checks with proactive alerts before failures impact work. Checkpoint and restore capabilities so environment loss doesn't mean lost work.",
  "Ad-hoc Knowledge Sharing":
    "Structured knowledge capture — turn repeated Teams chat Q&As into searchable documentation. Consider a curated FAQ or knowledge base fed by actual support conversations.",
  "Forced Role Expansion":
    "Abstract infrastructure complexity behind higher-level interfaces. Researchers should not need to understand Kubernetes to run a training job.",
  "GPU Resource Contention":
    "Transparent queueing with estimated wait times. Fair-share scheduling that prevents priority gaming. Batch permission management for team leads.",
  "GPU Scarcity & Unpredictability":
    "Proactive availability notifications and automated job start when GPUs become available. Consider reservation windows for critical experiment runs.",
  "GPU Allocation Anxiety":
    "Queue position indicators and wait time estimates. Notification when resources become available. Reduce the need for researchers to actively monitor allocation.",
  "Flying Blind Without Observability":
    "Invest in monitoring reliability (especially Lemon). Consider a lightweight fallback status page. Provide actionable error messages with suggested remediation steps.",
  "Onboarding Overwhelm":
    "Guided 'first successful job' onboarding flow with progress tracking. Consolidate prerequisites into a single checklist with automated environment setup.",
  "Slowness during execution and monitoring":
    "Performance optimization for monitoring dashboards and job status APIs. Consider caching and incremental updates to reduce perceived latency.",
  "Undocumented Complexity":
    "Configuration templates for common scenarios (SFT, RL, evaluation). Smart defaults and pre-submission validation to catch issues before they become failures.",
  "Informal Knowledge Networks":
    "Make informal knowledge formal — capture and index the most-asked questions from Teams channels. Build community knowledge into the platform itself.",
  "OSB as Primary Bottleneck":
    "Investigate OSB scheduling bottlenecks with specific focus on priority handling and resource allocation fairness. Consider architectural alternatives for common job patterns.",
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
          workflow dominated by <strong>documentation gaps</strong>,{" "}
          <strong>environment instability</strong>, and{" "}
          <strong>GPU resource contention</strong>. The platform works, but
          researchers spend significant time managing infrastructure instead of
          running experiments. The biggest opportunity is reducing the gap
          between &ldquo;I have an idea&rdquo; and &ldquo;I&rsquo;m seeing
          results.&rdquo;
        </p>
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
            <p className="text-blue-900 leading-relaxed">
              {finding.recommendation}
            </p>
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
