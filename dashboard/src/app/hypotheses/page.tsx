import { loadInterviews, extractThemes, extractAllJTBDs } from "@/lib/interviews";
import HypothesesClient, { Hypothesis } from "./hypotheses-client";

export const dynamic = "force-dynamic";

export default function HypothesesPage() {
  const interviews = loadInterviews();
  const themes = extractThemes(interviews);
  const jtbds = extractAllJTBDs(interviews);

  // Build hypotheses synthesized from cross-interview JTBD and theme data
  const hypotheses: Hypothesis[] = [
    {
      id: "auto-start-gpu",
      title: "Auto-Start Will Recover Lost GPU Windows",
      statement:
        "We believe that providing automated job start when GPUs become available will eliminate missed allocation windows and reduce the emotional burden on engineers. We'll know this is true when GPU idle-before-first-use time drops significantly.",
      status: "supported",
      themes: ["GPU Reliability & Allocation", "Manual Repetitive Steps"],
      jtbds: jtbds.filter(
        (j) =>
          j.job.toLowerCase().includes("auto") ||
          j.job.toLowerCase().includes("gpu") ||
          j.job.toLowerCase().includes("allocation")
      ),
      participants: [],
    },
    {
      id: "streamlined-onboarding",
      title: "Guided Onboarding Will Accelerate Time-to-Productivity",
      statement:
        "We believe that replacing the wiki-based onboarding with a guided, automated flow will reduce ramp-up time from months to days. We'll know this is true when new users complete their first training run within one week.",
      status: "supported",
      themes: ["Onboarding Friction", "Documentation Gaps"],
      jtbds: jtbds.filter(
        (j) =>
          j.job.toLowerCase().includes("onboarding") ||
          j.job.toLowerCase().includes("documentation") ||
          j.job.toLowerCase().includes("ramp")
      ),
      participants: [],
    },
    {
      id: "non-destructive-env",
      title: "Non-Destructive Environments Will Unblock Iteration",
      statement:
        "We believe that decoupling dependencies from dev box provisioning will let engineers switch branches without destroying their environment. We'll know this is true when dev box recreation drops to near zero.",
      status: "partially-supported",
      themes: ["Tool Fragmentation", "Manual Repetitive Steps"],
      jtbds: jtbds.filter(
        (j) =>
          j.job.toLowerCase().includes("branch") ||
          j.job.toLowerCase().includes("dev environment") ||
          j.job.toLowerCase().includes("destroying")
      ),
      participants: [],
    },
    {
      id: "reliable-tooling",
      title: "Stable Tooling Will Remove Daily Blockers",
      statement:
        "We believe that improving platform stability and monitoring tool availability (especially Lemon) will eliminate daily workflow interruptions. We'll know this is true when tool-related support requests decrease by 50%.",
      status: "supported",
      themes: [
        "Tool Fragmentation",
        "Monitoring & Observability",
        "Testing & Quality",
      ],
      jtbds: jtbds.filter(
        (j) =>
          j.job.toLowerCase().includes("reliable") ||
          j.job.toLowerCase().includes("monitoring") ||
          j.job.toLowerCase().includes("tooling") ||
          j.job.toLowerCase().includes("block")
      ),
      participants: [],
    },
    {
      id: "production-testing",
      title: "Real-World Testing Will Prevent Multi-Month Delays",
      statement:
        "We believe that testing new features against production training scenarios before release will prevent teams from being blocked by broken features for months. We'll know this is true when post-release blocking bugs drop to near zero.",
      status: "partially-supported",
      themes: ["Testing & Quality"],
      jtbds: jtbds.filter(
        (j) =>
          j.job.toLowerCase().includes("feature") ||
          j.job.toLowerCase().includes("work as advertised") ||
          j.job.toLowerCase().includes("real-world")
      ),
      participants: [],
    },
    {
      id: "actionable-support",
      title: "Contextual Docs & Responsive Support Will Reduce Escalations",
      statement:
        "We believe that replacing scattered wikis with contextual documentation and a responsive support model will let teams self-serve. We'll know this is true when direct escalations to platform owners decrease significantly.",
      status: "partially-supported",
      themes: ["Documentation Gaps", "Support & Communication"],
      jtbds: jtbds.filter(
        (j) =>
          j.job.toLowerCase().includes("support") ||
          j.job.toLowerCase().includes("documentation") ||
          j.job.toLowerCase().includes("escalation") ||
          j.job.toLowerCase().includes("resolve")
      ),
      participants: [],
    },
    {
      id: "reduce-orchestration",
      title: "Reduced Manual Orchestration Will Free Up Research Time",
      statement:
        "We believe that automating experiment queuing, scheduling, and GPU lifecycle management will let researchers focus on science instead of infrastructure. We'll know this is true when self-reported time spent on orchestration drops by over 50%.",
      status: "untested",
      themes: ["Manual Repetitive Steps", "Job Management", "Cognitive Load"],
      jtbds: jtbds.filter(
        (j) =>
          j.job.toLowerCase().includes("orchestration") ||
          j.job.toLowerCase().includes("manual") ||
          j.job.toLowerCase().includes("iterate") ||
          j.job.toLowerCase().includes("fast")
      ),
      participants: [],
    },
  ];

  // Populate participant lists from matching JTBDs
  for (const h of hypotheses) {
    const participants = new Set<string>();
    for (const j of h.jtbds) {
      participants.add(j.participant);
    }
    // Also check themes for additional participant coverage
    for (const themeName of h.themes) {
      const theme = themes.find((t) => t.theme === themeName);
      if (theme) {
        for (const p of theme.participants) {
          participants.add(p);
        }
      }
    }
    h.participants = [...participants];
  }

  // Sort by participant count descending (strongest signal first)
  hypotheses.sort((a, b) => b.participants.length - a.participants.length);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2 text-gray-900">Hypotheses</h1>
      <p className="text-gray-600 mb-8">
        Research-driven hypotheses synthesized from Jobs to Be Done and recurring
        themes across {interviews.length} interviews. Click any hypothesis to see
        supporting evidence.
      </p>
      <HypothesesClient
        hypotheses={hypotheses}
        totalInterviews={interviews.length}
      />
    </div>
  );
}
