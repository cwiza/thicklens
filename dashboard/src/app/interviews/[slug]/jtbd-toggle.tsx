"use client";

import { useState } from "react";

interface JTBDToggleProps {
  jtbds: { job: string; evidence: string }[];
}

export default function JTBDToggle({ jtbds }: JTBDToggleProps) {
  const [open, setOpen] = useState(false);

  if (jtbds.length === 0) return null;

  return (
    <div className="mb-8">
      <button
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 border border-emerald-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-100 transition-colors"
      >
        🎯 {jtbds.length} Job{jtbds.length !== 1 ? "s" : ""} to Be Done
        <span className={`transition-transform ${open ? "rotate-180" : ""}`}>
          ▾
        </span>
      </button>

      {open && (
        <div className="mt-3 space-y-3">
          {jtbds.map((jtbd, i) => (
            <div
              key={i}
              className="bg-emerald-50 border border-emerald-200 rounded-lg p-4"
            >
              <p className="text-sm font-medium text-gray-900">{jtbd.job}</p>
              {jtbd.evidence && (
                <p className="text-xs text-gray-500 mt-1 italic">
                  &ldquo;{jtbd.evidence}&rdquo;
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
