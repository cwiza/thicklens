import Link from "next/link";
import { loadInterviews } from "@/lib/interviews";
export default function InterviewsPage() {
  const interviews = loadInterviews();
  const interviewCount = interviews.filter((i) => i.sourceType === "interview").length;
  const teamsCount = interviews.filter((i) => i.sourceType === "teams-chat").length;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2 text-gray-900">Sources</h1>
      <p className="text-gray-600 mb-4">
        {interviews.length} source{interviews.length !== 1 ? "s" : ""} loaded.
      </p>
      <div className="flex gap-2 mb-8">
        <span className="bg-orange-100 text-orange-700 px-2.5 py-1 rounded-full text-xs font-medium">
          🎙 {interviewCount} interview{interviewCount !== 1 ? "s" : ""}
        </span>
        <span className="bg-purple-100 text-purple-700 px-2.5 py-1 rounded-full text-xs font-medium">
          💬 {teamsCount} Teams chat{teamsCount !== 1 ? "s" : ""}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {interviews.map((interview) => (
          <Link
            key={interview.filename}
            href={`/interviews/${encodeURIComponent(interview.filename)}`}
            className="bg-white border border-gray-200 rounded-lg p-5 hover:border-orange-300 hover:shadow-md transition-all group"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <h2 className="font-semibold text-gray-900 group-hover:text-orange-600 transition-colors">
                  {interview.participant}
                </h2>
                {interview.sourceType === "teams-chat" ? (
                  <span className="bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded text-[10px] font-medium">
                    Teams
                  </span>
                ) : (
                  <span className="bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded text-[10px] font-medium">
                    Interview
                  </span>
                )}
              </div>
              <span className="text-xs text-gray-500">{interview.date}</span>
            </div>

            <p className="text-sm text-gray-600 mb-4 line-clamp-3">
              {interview.content.slice(0, 200).replace(/[#*>\-]/g, "").trim()}…
            </p>

            <div className="flex gap-3">
              <span className="bg-orange-100 text-orange-700 px-2 py-0.5 rounded text-xs font-medium">
                {interview.painPoints.length} pain points
              </span>
              <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs font-medium">
                {interview.quotes.length} quotes
              </span>
              <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs font-medium">
                {Object.keys(interview.sections).length} sections
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
