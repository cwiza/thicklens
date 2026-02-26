import Link from "next/link";
import { loadInterviews } from "@/lib/interviews";
import { notFound } from "next/navigation";
import JTBDToggle from "./jtbd-toggle";

export function generateStaticParams() {
  return loadInterviews().map((i) => ({ slug: i.filename }));
}

export default async function InterviewDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const filename = decodeURIComponent(slug);
  const interviews = loadInterviews();
  const interview = interviews.find((i) => i.filename === filename);

  if (!interview) return notFound();

  return (
    <div>
      <Link
        href="/interviews"
        className="text-sm text-orange-600 hover:text-orange-700 mb-4 inline-block"
      >
        ← Back to interviews
      </Link>

      <div className="mb-6">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-gray-900">
            {interview.participant}
          </h1>
          {interview.sourceType === "teams-chat" ? (
            <span className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded text-xs font-medium">
              💬 Teams Chat
            </span>
          ) : (
            <span className="bg-orange-100 text-orange-700 px-2 py-0.5 rounded text-xs font-medium">
              🎙 Interview
            </span>
          )}
        </div>
        <div className="flex gap-4 mt-2 text-sm text-gray-500">
          <span>📅 {interview.date}</span>
          <span className="font-mono text-xs bg-gray-100 px-2 py-0.5 rounded">
            {interview.filename}
          </span>
        </div>
      </div>

      <div className="flex gap-3 mb-4">
        <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
          {interview.painPoints.length} pain points
        </span>
        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
          {interview.quotes.length} quotes
        </span>
      </div>

      <JTBDToggle jtbds={interview.jtbds} />

      {/* Top Quotes — highlighted */}
      {interview.topQuotes.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            ⭐ Top Quotes
          </h2>
          <div className="space-y-4">
            {interview.topQuotes.map((tq, i) => (
              <div
                key={i}
                className="bg-orange-50 border border-orange-200 rounded-lg p-4"
              >
                <p className="text-gray-900 italic text-base leading-relaxed">
                  &ldquo;{tq.text}&rdquo;
                </p>
                {tq.context && (
                  <p className="text-xs text-orange-600 mt-2 font-medium">
                    on {tq.context}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All Quotes */}
      {interview.quotes.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            All Quotes
          </h2>
          <div className="space-y-3">
            {interview.quotes.map((quote, i) => (
              <div key={i} className="border-l-2 border-orange-400 pl-4">
                <p className="text-gray-700 italic">&ldquo;{quote}&rdquo;</p>
                <p className="text-xs text-gray-500 mt-1">— {interview.participant}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Pain Points */}
      {interview.painPoints.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Pain Points
          </h2>
          <ul className="space-y-2">
            {interview.painPoints.map((pain, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <span className="text-orange-500 mt-0.5">⚡</span>
                <span className="text-gray-700">{pain}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Full Sections */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Full Summary
        </h2>
        <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
          {Object.entries(interview.sections).map(([title, content]) => (
            <div key={title} className="p-5">
              <h3 className="font-medium text-gray-900 mb-2">{title}</h3>
              <div className="text-sm text-gray-600 whitespace-pre-wrap leading-relaxed">
                {content}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
