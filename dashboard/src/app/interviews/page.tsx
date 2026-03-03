import { loadInterviews } from "@/lib/interviews";
import InterviewsClient from "./interviews-client";

// Persona clusters from Apoc's cross-reference analysis
const personaClusters = [
  {
    name: "Self-Reliant Puzzlers",
    members: ["Jordan", "Riley", "Casey"],
    description: "Individually capable; normalize complexity; see platform as engineering challenge. Self-sufficiency masks the platform debt they carry.",
    painTolerance: "Medium-high (normalized workarounds)",
    icon: "🧩",
  },
  {
    name: "Multiplier Leaders",
    members: ["Morgan", "Alex", "Taylor"],
    description: "Responsible for unblocking others; feel organizational burden acutely; expect professional tooling. They absorb organizational pain — they're the canaries.",
    painTolerance: "Low (see systemic cost; frustration is high)",
    icon: "🔊",
  },
  {
    name: "Strategic Defectors",
    members: ["Quinn"],
    description: "Need framework control; hit friction; made strategic choice to leave. Represents churn risk for next-generation use cases like agentic training.",
    painTolerance: "Extremely low for their specific needs; high enough to leave",
    icon: "🚪",
  },
];

export default function InterviewsPage() {
  const interviews = loadInterviews();

  const clientData = interviews.map((i) => ({
    filename: i.filename,
    participant: i.participant,
    role: i.role,
    team: i.team,
    date: i.date,
    contentPreview: i.content.slice(0, 200).replace(/[#*>\-]/g, "").trim() + "…",
    painPointCount: i.painPoints.length,
    quoteCount: i.quotes.length,
    sectionCount: Object.keys(i.sections).length,
    sourceType: i.sourceType,
  }));

  return <InterviewsClient interviews={clientData} personaClusters={personaClusters} />;
}
