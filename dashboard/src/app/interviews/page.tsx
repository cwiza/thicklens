import { loadInterviews } from "@/lib/interviews";
import InterviewsClient from "./interviews-client";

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

  return <InterviewsClient interviews={clientData} />;
}
