import Link from "next/link";
import { loadWorkflows } from "@/lib/workflows";

export const dynamic = "force-dynamic";

export default function WorkflowsPage() {
  const workflows = loadWorkflows();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2 text-gray-900">UX Workflows</h1>
      <p className="text-gray-600 mb-8">
        Documented user workflows validated against interview data. Drop{" "}
        <code className="text-sm bg-gray-100 px-1.5 py-0.5 rounded">
          .md
        </code>{" "}
        files into the <code className="text-sm bg-gray-100 px-1.5 py-0.5 rounded">workflows/</code> folder to add new workflows.
      </p>

      {workflows.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
          <p className="text-3xl mb-3">🗺️</p>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">
            No workflows yet
          </h2>
          <p className="text-gray-600 text-sm max-w-md mx-auto mb-4">
            Create <code className="bg-gray-100 px-1 rounded">.md</code> files
            in the <code className="bg-gray-100 px-1 rounded">workflows/</code>{" "}
            folder using the template. The Journey Mapper agent will validate
            them against your interview data.
          </p>
          <div className="bg-white border border-gray-200 rounded-lg p-4 text-left max-w-lg mx-auto">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
              Template format
            </p>
            <pre className="text-xs text-gray-600 whitespace-pre-wrap">{`# Workflow: [Name]

## Overview
Brief description...

## Persona
- **Role:** ML Researcher
- **Goal:** Train a model

## Stages
### 1. Setup Environment
- **Action:** Configure dev box
- **Tools:** Dev Box, Terminal
- **Input:** Project repo
- **Output:** Ready environment
- **Pain Points:** Slow provisioning

## Success Criteria
Model training job submitted.`}</pre>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {workflows.map((wf) => {
            const totalPains = wf.stages.reduce(
              (s, st) => s + st.painPoints.length,
              0
            );
            const hasValidations = wf.validations.length > 0;
            const uniqueTools = [
              ...new Set(wf.stages.flatMap((st) => st.tools)),
            ];

            return (
              <Link
                key={wf.slug}
                href={`/workflows/${wf.slug}`}
                className="block bg-white border border-gray-200 rounded-lg p-5 hover:border-orange-300 hover:shadow-sm transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h2 className="text-lg font-semibold text-gray-900">
                        {wf.title}
                      </h2>
                      {hasValidations && (
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">
                          Validated
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {wf.overview || "No description provided."}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        📋 {wf.stages.length} stages
                      </span>
                      {wf.persona.role && (
                        <span className="flex items-center gap-1">
                          👤 {wf.persona.role}
                        </span>
                      )}
                      {totalPains > 0 && (
                        <span className="flex items-center gap-1 text-orange-600">
                          ⚡ {totalPains} friction points
                        </span>
                      )}
                      {hasValidations && (
                        <span className="flex items-center gap-1 text-blue-600">
                          ✓ {wf.validations.length} corrections
                        </span>
                      )}
                    </div>
                    {uniqueTools.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {uniqueTools.slice(0, 6).map((t) => (
                          <span
                            key={t}
                            className="px-1.5 py-0.5 bg-gray-100 text-gray-500 text-[10px] rounded"
                          >
                            🔧 {t}
                          </span>
                        ))}
                        {uniqueTools.length > 6 && (
                          <span className="px-1.5 py-0.5 text-gray-400 text-[10px]">
                            +{uniqueTools.length - 6} more
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                  <span className="text-gray-400 text-lg ml-4">→</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      <div className="mt-10 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h3 className="text-sm font-semibold text-blue-800 mb-2">
          💡 How workflows work
        </h3>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>
            1. Create a <code className="bg-blue-100 px-1 rounded">.md</code>{" "}
            file in <code className="bg-blue-100 px-1 rounded">workflows/</code>{" "}
            describing a user workflow
          </li>
          <li>
            2. Use the template format (see{" "}
            <code className="bg-blue-100 px-1 rounded">workflows/TEMPLATE.md</code>)
          </li>
          <li>
            3. Ask the Journey Mapper agent to validate it:{" "}
            <code className="bg-blue-100 px-1 rounded">
              @squad Journey Mapper, validate workflows against interview data
            </code>
          </li>
          <li>
            4. Corrections appear on the workflow detail page with evidence
          </li>
        </ul>
      </div>
    </div>
  );
}
