"use client";

import { useState, useEffect } from "react";
import { marvinAttributions, getAttributionStats, type MarvinAttribution } from "@/data/marvin-attributions";

/**
 * Marvin Impact Toggle
 * 
 * Displays a small toggle UI that controls visibility of Marvin attribution indicators
 * throughout the dashboard. When enabled, shows 🤖 badges next to themes, quotes, or
 * insights that Marvin contributed to.
 * 
 * State persisted to localStorage so stakeholders can keep it on/off across sessions.
 */

interface MarvinToggleProps {
  onToggle?: (enabled: boolean) => void;
}

export function MarvinToggle({ onToggle }: MarvinToggleProps) {
  const [showMarvinImpact, setShowMarvinImpact] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Load persisted state from localStorage after mount (avoid SSR mismatch)
  useEffect(() => {
    const saved = localStorage.getItem("showMarvinImpact");
    if (saved !== null) {
      setShowMarvinImpact(saved === "true");
    }
    setMounted(true);
  }, []);

  // Persist state to localStorage on change
  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("showMarvinImpact", showMarvinImpact.toString());
    if (onToggle) {
      onToggle(showMarvinImpact);
    }
  }, [showMarvinImpact, mounted, onToggle]);

  const stats = getAttributionStats();

  // Don't render until mounted to avoid hydration mismatch
  if (!mounted) {
    return (
      <div className="flex items-center gap-3 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg opacity-0">
        <span className="text-sm text-gray-500">Loading...</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors">
      <div className="flex items-center gap-2">
        <button
          onClick={() => setShowMarvinImpact(!showMarvinImpact)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            showMarvinImpact ? "bg-blue-600" : "bg-gray-300"
          }`}
          aria-label="Toggle Marvin impact indicators"
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              showMarvinImpact ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
        <label
          className="text-sm font-medium text-gray-700 cursor-pointer select-none"
          onClick={() => setShowMarvinImpact(!showMarvinImpact)}
        >
          Show Marvin Impact
        </label>
      </div>
      
      {stats.total > 0 && showMarvinImpact && (
        <div className="flex items-center gap-2 pl-3 border-l border-gray-300">
          <span className="text-xs text-gray-600">
            {stats.total} contribution{stats.total !== 1 ? "s" : ""}
          </span>
          <div className="flex gap-1">
            {stats.byType.new_insight > 0 && (
              <span className="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded" title="New insights">
                +{stats.byType.new_insight}
              </span>
            )}
            {stats.byType.corroborated > 0 && (
              <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded" title="Corroborated">
                ✓{stats.byType.corroborated}
              </span>
            )}
            {stats.byType.enriched > 0 && (
              <span className="text-xs px-2 py-0.5 bg-purple-100 text-purple-700 rounded" title="Enriched">
                ↑{stats.byType.enriched}
              </span>
            )}
            {stats.byType.challenged > 0 && (
              <span className="text-xs px-2 py-0.5 bg-orange-100 text-orange-700 rounded" title="Challenged">
                !{stats.byType.challenged}
              </span>
            )}
          </div>
        </div>
      )}

      {stats.total === 0 && showMarvinImpact && (
        <div className="flex items-center gap-2 pl-3 border-l border-gray-300">
          <span className="text-xs text-gray-500 italic">
            No Marvin insights integrated yet
          </span>
        </div>
      )}
    </div>
  );
}

/**
 * Marvin Badge Component
 * 
 * Shows a small 🤖 indicator next to items that Marvin contributed to.
 * Only visible when "Show Marvin Impact" toggle is enabled.
 */

interface MarvinBadgeProps {
  targetType: MarvinAttribution["targetType"];
  targetId: string;
  showImpact: boolean;
}

export function MarvinBadge({ targetType, targetId, showImpact }: MarvinBadgeProps) {
  if (!showImpact) return null;

  const attributions = marvinAttributions.filter(
    (a) => a.targetType === targetType && a.targetId === targetId
  );

  if (attributions.length === 0) return null;

  const typeColors = {
    new_insight: "text-green-600 bg-green-50 border-green-200",
    corroborated: "text-blue-600 bg-blue-50 border-blue-200",
    enriched: "text-purple-600 bg-purple-50 border-purple-200",
    challenged: "text-orange-600 bg-orange-50 border-orange-200",
  };

  const typeLabels = {
    new_insight: "New insight",
    corroborated: "Corroborated",
    enriched: "Enriched",
    challenged: "Challenged",
  };

  const primary = attributions[0]; // Show primary attribution
  const colorClass = typeColors[primary.attributionType];
  const label = typeLabels[primary.attributionType];

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold border rounded-full shadow-sm ${colorClass}`}
      title={`Marvin: ${label} — ${primary.description}`}
    >
      <span className="text-sm">🤖</span>
      <span>{label}</span>
      {attributions.length > 1 && (
        <span className="text-[10px] opacity-75">+{attributions.length - 1}</span>
      )}
    </span>
  );
}

/**
 * Hook: useMarvinImpactState
 * 
 * Provides access to Marvin impact visibility state from any component.
 * Syncs with localStorage.
 */
export function useMarvinImpactState() {
  const [showMarvinImpact, setShowMarvinImpact] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("showMarvinImpact");
    if (saved !== null) {
      setShowMarvinImpact(saved === "true");
    }
    setMounted(true);
  }, []);

  return { showMarvinImpact, mounted };
}
