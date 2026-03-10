import React from "react";

export default function GuidesPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <span className="text-4xl">📖</span>
          ThickLens Guides
        </h1>
        <p className="text-lg text-gray-600 mt-2">
          Practical instructions for getting your research data into ThickLens and working with integrated tools
        </p>
      </div>

      <div className="space-y-10">
        {/* Section 1: Getting Interview Data into ThickLens */}
        <section className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="text-2xl">📝</span>
            Getting Interview Data into ThickLens
          </h2>
          
          <div className="space-y-4 text-gray-700">
            <p>
              ThickLens ingests customer research interviews as <strong>markdown files</strong> stored in the{" "}
              <code className="bg-gray-100 px-2 py-0.5 rounded text-sm font-mono">interviews/</code> folder. 
              Each interview should follow a structured template format to enable cross-referencing and analysis.
            </p>

            <div className="bg-blue-50 border border-blue-200 rounded p-4">
              <h3 className="font-semibold text-blue-900 mb-2">Expected Markdown Format</h3>
              <p className="text-sm text-blue-800 mb-2">Your interview summaries should include:</p>
              <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
                <li><strong>Metadata:</strong> Interview ID, date, participant name & role, duration, setting</li>
                <li><strong>Context & Constraints:</strong> Organizational context, technical environment, resource constraints</li>
                <li><strong>Questions & Responses:</strong> Each question with timestamp, response summary, key points, participant verbatims (exact quotes)</li>
                <li><strong>Pain Points:</strong> Bullet list of friction observed</li>
                <li><strong>Jobs to Be Done:</strong> Table format with job statement and evidence</li>
                <li><strong>Recurring Themes:</strong> High-level patterns (e.g., GPU Scarcity, Documentation Gaps, Tool Fragmentation)</li>
                <li><strong>All Verbatims Index:</strong> Table of all quotes with timestamps</li>
              </ul>
            </div>

            <h3 className="font-semibold text-gray-900 mt-6">Creating Interview Summaries Manually</h3>
            <p>
              If you're manually creating interview summaries from notes or recordings:
            </p>
            <ol className="list-decimal list-inside space-y-2 ml-4">
              <li>Use the <strong>interview template</strong> structure (see example files in <code className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">interviews/demo/</code>)</li>
              <li>Create a new markdown file in the <code className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">interviews/</code> folder (or subfolder for multi-study organization)</li>
              <li>Fill in all sections with your interview data</li>
              <li>Include <strong>exact participant quotes</strong> with timestamps in the verbatims sections</li>
              <li>Ensure recurring themes are tagged consistently across interviews (e.g., "GPU Scarcity & Allocation", "Documentation & Knowledge Gaps")</li>
            </ol>

            <div className="bg-amber-50 border border-amber-200 rounded p-4 mt-4">
              <p className="text-sm text-amber-900">
                <strong>💡 Pro Tip:</strong> Use consistent theme names across all your interviews. ThickLens aggregates findings by theme,
                so "Documentation Gaps", "Docs Gaps", and "Missing Documentation" will be treated as separate themes.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Using Marvin */}
        <section className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="text-2xl">🔬</span>
            Using Marvin with ThickLens
          </h2>
          
          <div className="space-y-4 text-gray-700">
            <p>
              <strong>Marvin</strong> is a qualitative research analysis tool designed for coding, tagging, and synthesizing interview data.
              It provides powerful tagging and thematic analysis capabilities that can feed directly into ThickLens.
            </p>

            <h3 className="font-semibold text-gray-900 mt-4">Workflow: Marvin → ThickLens</h3>
            <ol className="list-decimal list-inside space-y-3 ml-4">
              <li>
                <strong>Summarize your interview in Marvin:</strong> Use Marvin's coding and tagging features to identify themes, 
                highlight key quotes, and organize findings.
              </li>
              <li>
                <strong>Export or copy the summary:</strong> Once your analysis is complete, export the structured summary from Marvin
                (or copy the relevant content from Marvin's interface).
              </li>
              <li>
                <strong>Paste into a new .md file:</strong> Create a new markdown file in the{" "}
                <code className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">interviews/</code> folder and paste the Marvin export.
              </li>
              <li>
                <strong>Format to match the interview template:</strong> Adjust the structure to match ThickLens's expected format. 
                Map Marvin's sections to the template:
                <ul className="list-disc list-inside ml-6 mt-2 space-y-1 text-sm">
                  <li>Marvin's <strong>tags/themes</strong> → "Recurring Themes" section</li>
                  <li>Marvin's <strong>coded quotes</strong> → "Participant Verbatims" and "All Verbatims Index"</li>
                  <li>Marvin's <strong>synthesis notes</strong> → "Response Summary" and "Key Points"</li>
                </ul>
              </li>
              <li>
                <strong>Save and refresh ThickLens:</strong> The dashboard will automatically pick up the new interview file on the next page load.
              </li>
            </ol>

            <div className="bg-green-50 border border-green-200 rounded p-4 mt-4">
              <p className="text-sm text-green-900">
                <strong>✅ Best Practice:</strong> Marvin excels at thematic coding. Use its tagging system to identify recurring themes
                across multiple interviews, then ensure those theme names are consistent when you format your markdown files for ThickLens.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Using WorkIQ */}
        <section className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="text-2xl">💼</span>
            Using WorkIQ (Microsoft 365 Copilot)
          </h2>
          
          <div className="space-y-4 text-gray-700">
            <p>
              <strong>WorkIQ</strong> connects to your Microsoft 365 data — Teams meetings, emails, SharePoint documents, and more.
              If your interviews were conducted over Teams or documented in M365, WorkIQ can help you retrieve and format that data for ThickLens.
            </p>

            <h3 className="font-semibold text-gray-900 mt-4">Workflow: WorkIQ → ThickLens</h3>
            <ol className="list-decimal list-inside space-y-3 ml-4">
              <li>
                <strong>Pull meeting transcripts and summaries:</strong> If your interviews were Teams meetings, use WorkIQ to retrieve:
                <ul className="list-disc list-inside ml-6 mt-2 space-y-1 text-sm">
                  <li>Meeting transcripts (verbatim participant speech)</li>
                  <li>Meeting summaries and notes</li>
                  <li>Related emails or documents shared before/after the interview</li>
                </ul>
              </li>
              <li>
                <strong>Use the interview formatting prompt:</strong> In the{" "}
                <code className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">interviews/Prompts/</code> folder, 
                there's a template prompt designed to convert raw transcripts into the ThickLens interview format.
                <div className="mt-2 bg-gray-50 border border-gray-200 rounded p-3 text-sm">
                  <p className="font-mono text-gray-700">
                    "Convert this Teams transcript into a ThickLens interview summary. Use the following format:
                    [Metadata, Context, Questions & Responses with verbatims, Pain Points, Jobs to Be Done, Recurring Themes, Verbatims Index]."
                  </p>
                </div>
              </li>
              <li>
                <strong>Refine and save:</strong> Review the WorkIQ-generated summary, make any necessary edits, and save as a markdown file in{" "}
                <code className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">interviews/</code>.
              </li>
              <li>
                <strong>Supplement with related context:</strong> WorkIQ can also surface relevant emails, Slack/Teams messages, and documents
                that provide additional context about the participant or the topics discussed.
              </li>
            </ol>

            <div className="bg-purple-50 border border-purple-200 rounded p-4 mt-4">
              <p className="text-sm text-purple-900">
                <strong>🔮 Pro Tip:</strong> WorkIQ is especially powerful for discovering follow-up context. Ask questions like:
                <em> "What did [participant] share about [topic] in emails after the interview?"</em> or
                <em> "Find documents related to [project name] that [participant] contributed to."</em>
              </p>
            </div>

            <h3 className="font-semibold text-gray-900 mt-6">What WorkIQ Can Access</h3>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Microsoft Teams meetings (transcripts, recordings, chat messages)</li>
              <li>Outlook emails</li>
              <li>SharePoint documents</li>
              <li>OneDrive files</li>
              <li>Calendar events</li>
            </ul>
          </div>
        </section>

        {/* Section 4: Organizing Studies */}
        <section className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="text-2xl">📂</span>
            Organizing Studies
          </h2>
          
          <div className="space-y-4 text-gray-700">
            <p>
              As you conduct research over time, you may work on multiple distinct <strong>studies</strong> — each with its own focus, 
              participants, and research questions. ThickLens supports organizing interviews into separate studies using subfolders.
            </p>

            <h3 className="font-semibold text-gray-900 mt-4">The Studies Concept</h3>
            <p>
              Each subfolder inside <code className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">interviews/</code> represents a study.
              For example:
            </p>
            <pre className="bg-gray-900 text-green-400 rounded p-4 text-sm font-mono overflow-x-auto">
{`interviews/
├── demo/                    # Demo study (ML Platform UX Research)
│   ├── demo-marcus-chen.md
│   ├── demo-priya-kapoor.md
│   └── demo-sofia-andersen.md
├── onboarding-study/        # Study focused on onboarding friction
│   ├── interview-001.md
│   └── interview-002.md
└── gpu-allocation-study/    # Study focused on GPU allocation
    ├── interview-platform-eng.md
    └── interview-data-scientist.md`}
            </pre>

            <h3 className="font-semibold text-gray-900 mt-6">Scoping the Dashboard to a Specific Study</h3>
            <p>
              You can filter the dashboard to show data from a single study folder. This allows you to:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Compare themes across different research initiatives</li>
              <li>Present findings for a specific project without noise from unrelated interviews</li>
              <li>Track how themes evolve within a longitudinal study</li>
            </ul>

            <div className="bg-orange-50 border border-orange-200 rounded p-4 mt-4">
              <p className="text-sm text-orange-900">
                <strong>🎯 Use Case Example:</strong> You're running a 3-month study on GPU allocation challenges. 
                Put all those interviews in <code className="bg-gray-100 px-1 py-0.5 rounded text-xs font-mono">interviews/gpu-study/</code>.
                When presenting findings, filter the dashboard to that study to show only relevant insights.
              </p>
            </div>

            <h3 className="font-semibold text-gray-900 mt-6">Best Practices</h3>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>One study = one research initiative:</strong> Each study should have a clear research goal and timeframe.
              </li>
              <li>
                <strong>Use descriptive folder names:</strong> Instead of "study1", use "onboarding-ux-q1-2024".
              </li>
              <li>
                <strong>Document study goals:</strong> Consider adding a <code className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">README.md</code>{" "}
                in each study folder to capture research questions and scope.
              </li>
            </ul>
          </div>
        </section>
      </div>

      {/* Footer */}
      <div className="mt-12 pt-6 border-t border-gray-200">
        <p className="text-sm text-gray-500 text-center">
          Need help? Check the demo interviews in{" "}
          <code className="bg-gray-100 px-2 py-0.5 rounded text-xs font-mono">interviews/demo/</code>{" "}
          for examples of properly formatted interview summaries.
        </p>
      </div>
    </div>
  );
}
