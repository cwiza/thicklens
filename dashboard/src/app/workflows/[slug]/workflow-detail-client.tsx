"use client";

import { useState } from "react";

interface WorkflowStage {
  name: string;
  action: string;
  tools: string[];
  input: string;
  output: string;
  painPoints: string[];
  notes: string;
}

interface WorkflowValidation {
  stage: string;
  type: "correction" | "addition" | "warning";
  original: string;
  corrected: string;
  evidence: string;
  participant: string;
}

interface WorkflowData {
  slug: string;
  filename: string;
  title: string;
  overview: string;
  persona: { role: string; goal: string };
  stages: WorkflowStage[];
  successCriteria: string;
  knownIssues: string;
  validations: WorkflowValidation[];
}

export default function WorkflowDetailClient({ wf }: { wf: WorkflowData }) {
  const [selectedStage, setSelectedStage] = useState<number | null>(null);

  const stageValidations = (stageName: string) =>
    wf.validations.filter(
      (v) => v.stage.toLowerCase() === stageName.toLowerCase()
    );

  // Collect all unique tools across stages
  const allTools = new Map<string, number>();
  for (const stage of wf.stages) {
    for (const tool of stage.tools) {
      allTools.set(tool, (allTools.get(tool) || 0) + 1);
    }
  }
  const sortedTools = [...allTools.entries()].sort((a, b) => b[1] - a[1]);

  const selected = selectedStage !== null ? wf.stages[selectedStage] : null;
  const selectedValidations = selected
    ? stageValidations(selected.name)
    : [];

  return (
    <div>
      {/* Persona + Overview */}
      {wf.persona.role && (
        <p className="text-sm text-gray-500 mb-1">
          👤 {wf.persona.role}
          {wf.persona.goal && <> · 🎯 {wf.persona.goal}</>}
        </p>
      )}
      <p className="text-gray-600 mb-6">{wf.overview}</p>

      {/* Tools inventory */}
      {sortedTools.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-3">
            Tools &amp; Systems Identified
          </h2>
          <div className="flex flex-wrap gap-2">
            {sortedTools.map(([tool, count]) => (
              <span
                key={tool}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-full text-sm text-gray-700"
              >
                <span className="text-gray-400 text-xs">🔧</span>
                {tool}
                {count > 1 && (
                  <span className="bg-gray-100 text-gray-500 text-xs px-1.5 rounded-full">
                    {count}×
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Visual flow — clickable cards */}
      <div className="mb-6">
        <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-4">
          Workflow Flow
          <span className="ml-2 text-xs font-normal text-gray-400 normal-case">
            (click a stage for details)
          </span>
        </h2>
        <div className="flex items-start gap-0 overflow-x-auto pb-4">
          {wf.stages.map((stage, idx) => {
            const validations = stageValidations(stage.name);
            const hasPain = stage.painPoints.length > 0;
            const hasCorrection = validations.length > 0;
            const isSelected = selectedStage === idx;

            return (
              <div key={idx} className="flex items-start">
                <button
                  onClick={() =>
                    setSelectedStage(isSelected ? null : idx)
                  }
                  className={`min-w-[180px] max-w-[220px] rounded-lg border-2 p-3 text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-orange-500 bg-orange-50 shadow-md scale-105"
                      : hasPain
                      ? "border-orange-300 bg-orange-50 hover:border-orange-400 hover:shadow-sm"
                      : hasCorrection
                      ? "border-blue-300 bg-blue-50 hover:border-blue-400 hover:shadow-sm"
                      : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`w-6 h-6 rounded-full text-white text-xs flex items-center justify-center font-bold ${
                        isSelected ? "bg-orange-600" : "bg-gray-800"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="text-sm font-semibold text-gray-900 leading-tight">
                      {stage.name}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                    {stage.action || "—"}
                  </p>
                  {stage.tools.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {stage.tools.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="px-1.5 py-0.5 bg-gray-100 text-gray-600 text-[10px] rounded"
                        >
                          {t}
                        </span>
                      ))}
                      {stage.tools.length > 3 && (
                        <span className="px-1.5 py-0.5 text-gray-400 text-[10px]">
                          +{stage.tools.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                  {hasPain && (
                    <p className="mt-2 text-[10px] text-orange-700 flex items-start gap-1">
                      <span>⚡</span>
                      <span>
                        {stage.painPoints.length} friction point
                        {stage.painPoints.length > 1 ? "s" : ""}
                      </span>
                    </p>
                  )}
                  {hasCorrection && (
                    <p className="mt-1 text-[10px] text-blue-600 font-medium">
                      ✓ {validations.length} correction
                      {validations.length > 1 ? "s" : ""}
                    </p>
                  )}
                </button>
                {idx < wf.stages.length - 1 && (
                  <div className="flex items-center px-2 pt-5">
                    <div className="w-8 h-0.5 bg-gray-300" />
                    <div className="w-0 h-0 border-t-4 border-b-4 border-l-[6px] border-t-transparent border-b-transparent border-l-gray-300" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Side panel */}
      {selected && selectedStage !== null && (
        <>
          <div
            className="fixed inset-0 bg-black/20 z-40"
            onClick={() => setSelectedStage(null)}
          />
          <div className="fixed top-0 right-0 h-full w-[420px] bg-white border-l border-gray-200 shadow-xl z-50 overflow-y-auto">
            {/* Panel header */}
            <div className="sticky top-0 bg-white px-6 py-4 border-b border-gray-200 flex items-center justify-between z-10">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-orange-600 text-white text-sm flex items-center justify-center font-bold">
                  {selectedStage + 1}
                </span>
                <h3 className="font-semibold text-gray-900 text-lg">
                  {selected.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedStage(null)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Panel nav */}
            <div className="px-6 py-2 border-b border-gray-100 flex gap-2">
              <button
                onClick={() =>
                  setSelectedStage(Math.max(0, selectedStage - 1))
                }
                disabled={selectedStage === 0}
                className="text-xs text-gray-500 hover:text-gray-700 disabled:text-gray-300 disabled:cursor-not-allowed"
              >
                ← Prev
              </button>
              <span className="text-xs text-gray-300">|</span>
              <button
                onClick={() =>
                  setSelectedStage(
                    Math.min(wf.stages.length - 1, selectedStage + 1)
                  )
                }
                disabled={selectedStage === wf.stages.length - 1}
                className="text-xs text-gray-500 hover:text-gray-700 disabled:text-gray-300 disabled:cursor-not-allowed"
              >
                Next →
              </button>
              <span className="text-xs text-gray-400 ml-auto">
                {selectedStage + 1} of {wf.stages.length}
              </span>
            </div>

            {/* Panel body */}
            <div className="px-6 py-5 space-y-5">
              {/* Action */}
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                  Action
                </h4>
                <p className="text-sm text-gray-800">
                  {selected.action || "—"}
                </p>
              </div>

              {/* Tools */}
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                  Tools / Surface
                </h4>
                {selected.tools.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {selected.tools.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-100 text-gray-700 text-sm rounded-md"
                      >
                        🔧 {t}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-400">—</p>
                )}
              </div>

              {/* Input / Trigger */}
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                  Input / Trigger
                </h4>
                <p className="text-sm text-gray-800">
                  {selected.input || "—"}
                </p>
              </div>

              {/* Output / Expected Outcome */}
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                  Output / Expected Outcome
                </h4>
                <p className="text-sm text-gray-800">
                  {selected.output || "—"}
                </p>
              </div>

              {/* Friction Points */}
              {selected.painPoints.length > 0 && (
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                  <h4 className="text-xs font-medium text-orange-700 uppercase tracking-wide mb-2">
                    ⚡ Friction Points
                  </h4>
                  <div className="space-y-2">
                    {selected.painPoints.map((p, i) => (
                      <p key={i} className="text-sm text-orange-800">
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {/* Decision Point / Notes */}
              {selected.notes && (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                    Decision Point / Notes
                  </h4>
                  <p className="text-sm text-gray-700">{selected.notes}</p>
                </div>
              )}

              {/* Journey Mapper Corrections */}
              {selectedValidations.length > 0 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="text-xs font-medium text-blue-700 uppercase tracking-wide mb-3">
                    ✓ Journey Mapper Corrections
                  </h4>
                  <div className="space-y-3">
                    {selectedValidations.map((v, i) => (
                      <div key={i}>
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[10px] font-medium mb-1 ${
                            v.type === "correction"
                              ? "bg-yellow-100 text-yellow-800"
                              : v.type === "addition"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {v.type}
                        </span>
                        {v.original && (
                          <p className="text-xs text-gray-500 line-through">
                            {v.original}
                          </p>
                        )}
                        {v.corrected && (
                          <p className="text-sm text-blue-800">{v.corrected}</p>
                        )}
                        {v.evidence && (
                          <p className="text-xs text-gray-500 mt-1 italic">
                            &ldquo;{v.evidence}&rdquo;
                            {v.participant && <> — {v.participant}</>}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Success Criteria */}
      {wf.successCriteria && (
        <div className="mb-6">
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
            Success Criteria
          </h2>
          <div className="bg-green-50 border border-green-200 rounded-lg px-5 py-3">
            <p className="text-sm text-green-800">{wf.successCriteria}</p>
          </div>
        </div>
      )}

      {/* Known Issues */}
      {wf.knownIssues && (
        <div className="mb-6">
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
            Known Issues
          </h2>
          <div className="bg-orange-50 border border-orange-200 rounded-lg px-5 py-3">
            <p className="text-sm text-orange-800">{wf.knownIssues}</p>
          </div>
        </div>
      )}

      {/* Validation changelog */}
      {wf.validations.length > 0 && (
        <div className="mt-10 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="text-sm font-semibold text-blue-800 mb-2">
            📝 Validation Changelog
          </h3>
          <p className="text-sm text-blue-700 mb-3">
            The Journey Mapper agent reviewed this workflow against interview
            data and made {wf.validations.length} correction
            {wf.validations.length > 1 ? "s" : ""}.
          </p>
          <div className="space-y-2">
            {wf.validations.map((v, i) => (
              <div
                key={i}
                className="flex items-start gap-2 text-sm text-blue-800"
              >
                <span
                  className={`mt-0.5 ${
                    v.type === "correction"
                      ? "text-yellow-600"
                      : v.type === "addition"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {v.type === "correction"
                    ? "✏️"
                    : v.type === "addition"
                    ? "➕"
                    : "⚠️"}
                </span>
                <span>
                  <strong>{v.stage}:</strong>{" "}
                  {v.corrected || v.original || v.evidence}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
