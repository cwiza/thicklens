/**
 * Marvin Attribution Framework
 * 
 * Tracks where Marvin (external AI analyst) contributed to insights in the dashboard.
 * Marvin insights come from `interviews/marvin/` and are integrated into themes, quotes, 
 * or hypotheses.
 * 
 * Attribution types:
 * - "new_insight": Marvin identified a new theme or pattern not present in human analysis
 * - "corroborated": Marvin confirmed/strengthened an existing finding with independent evidence
 * - "challenged": Marvin offered a counter-perspective or identified gaps in human analysis
 * - "enriched": Marvin added nuance, context, or additional examples to existing insight
 * 
 * When Marvin insights are integrated, add entries here with:
 * - What was affected (theme, quote, hypothesis)
 * - How Marvin contributed (type + description)
 * - Confidence level (high/medium/low based on evidence strength)
 * - Source reference to Marvin data file
 */

export type MarvinAttributionType = "new_insight" | "corroborated" | "challenged" | "enriched";
export type MarvinConfidenceLevel = "high" | "medium" | "low";

export interface MarvinAttribution {
  id: string;
  targetType: "theme" | "quote" | "hypothesis" | "insight";
  targetId: string; // Theme name, quote ID, hypothesis ID, etc.
  targetLabel: string; // Human-readable label (e.g., "GPU Allocation Anxiety" theme)
  attributionType: MarvinAttributionType;
  description: string; // Brief description of Marvin's contribution
  confidenceLevel: MarvinConfidenceLevel;
  sourceFile: string; // Path to Marvin insights file
  integratedDate: string; // ISO date when integrated into dashboard
}

/**
 * Active Marvin attributions
 * 
 * This array starts empty. When Marvin insights arrive and are integrated,
 * add attribution records here to track their impact.
 * 
 * The "Show Marvin Impact" toggle in the dashboard will use this data to
 * highlight which themes, quotes, or insights Marvin contributed to.
 */
export const marvinAttributions: MarvinAttribution[] = [
  // --- ONBOARDING EXPERIENCE ---
  {
    id: "marvin-001",
    targetType: "theme",
    targetId: "Onboarding Overwhelm",
    targetLabel: "Onboarding Overwhelm theme",
    attributionType: "corroborated",
    description: "External AI analysis confirmed mixed onboarding experiences with overwhelming steps, fragmented docs, and heavy reliance on team support—independently validating interview findings.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },
  {
    id: "marvin-002",
    targetType: "theme",
    targetId: "Onboarding Overwhelm",
    targetLabel: "Onboarding Overwhelm theme",
    attributionType: "enriched",
    description: "Analysis noted that onboarding is easier from clean environments but becomes difficult when merging with existing setups (e.g., WSL conflicts), adding nuance to environmental friction patterns.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },
  {
    id: "marvin-003",
    targetType: "theme",
    targetId: "Onboarding Overwhelm",
    targetLabel: "Onboarding Overwhelm theme",
    attributionType: "enriched",
    description: "Identified high-touch onboarding sessions from previous platform phase as effective model that was discontinued for current platform—explains why new researchers struggle more.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },

  // --- DOCUMENTATION GAPS ---
  {
    id: "marvin-004",
    targetType: "theme",
    targetId: "Documentation Gaps",
    targetLabel: "Documentation Gaps theme",
    attributionType: "corroborated",
    description: "External AI analysis independently confirmed fragmented, outdated documentation with strong user desire for detailed, example-driven guides—validating interview findings across broader evidence base.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },
  {
    id: "marvin-005",
    targetType: "theme",
    targetId: "Documentation Gaps",
    targetLabel: "Documentation Gaps theme",
    attributionType: "enriched",
    description: "Analysis revealed documentation often lags behind code changes from external partner, creating recurring misalignment between docs and actual platform behavior.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },
  {
    id: "marvin-006",
    targetType: "theme",
    targetId: "Documentation Gaps",
    targetLabel: "Documentation Gaps theme",
    attributionType: "enriched",
    description: "Identified specific need for better change logs and ways to track deprecated arguments/features, adding actionable dimension to documentation improvement recommendations.",
    confidenceLevel: "medium",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },

  // --- INFORMAL KNOWLEDGE NETWORKS ---
  {
    id: "marvin-007",
    targetType: "theme",
    targetId: "Informal Knowledge Networks",
    targetLabel: "Informal Knowledge Networks theme",
    attributionType: "corroborated",
    description: "Analysis confirmed teams with experienced members onboard newcomers more smoothly, while those without such support struggle—validating network dependency patterns from interviews.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },

  // --- AD-HOC KNOWLEDGE SHARING ---
  {
    id: "marvin-008",
    targetType: "theme",
    targetId: "Ad-hoc Knowledge Sharing",
    targetLabel: "Ad-hoc Knowledge Sharing theme",
    attributionType: "corroborated",
    description: "External analysis validated heavy reliance on community channels, internal chats, and bi-weekly calls for unblocking—with access not universal and information siloed.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },
  {
    id: "marvin-009",
    targetType: "theme",
    targetId: "Ad-hoc Knowledge Sharing",
    targetLabel: "Ad-hoc Knowledge Sharing theme",
    attributionType: "enriched",
    description: "Revealed some users are unaware of key support channels or office hours, with information about major changes not reaching everyone in time—explains variation in user experience.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },

  // --- TOOLING AND WORKFLOW PAIN POINTS ---
  {
    id: "marvin-010",
    targetType: "theme",
    targetId: "Flying Blind Without Observability",
    targetLabel: "Flying Blind Without Observability theme",
    attributionType: "corroborated",
    description: "Analysis validated core tool reliability issues, especially with EvalBench (slow loading, unintuitive UI, poor documentation), forcing users to bypass tools via direct database queries.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },
  {
    id: "marvin-011",
    targetType: "theme",
    targetId: "Flying Blind Without Observability",
    targetLabel: "Flying Blind Without Observability theme",
    attributionType: "enriched",
    description: "Identified lack of unified notification system as major gap—external partner provides automated Slack notifications with tool links, while current platform requires manual tracking.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },
  {
    id: "marvin-012",
    targetType: "theme",
    targetId: "Flying Blind Without Observability",
    targetLabel: "Flying Blind Without Observability theme",
    attributionType: "enriched",
    description: "Analysis found diagnosing failures is difficult with noisy, hard-to-interpret logs—users often need support channel help. External partner's chatbot for root cause analysis cited as desired model.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },

  // --- FORCED ROLE EXPANSION ---
  {
    id: "marvin-013",
    targetType: "theme",
    targetId: "Forced Role Expansion",
    targetLabel: "Forced Role Expansion theme",
    attributionType: "corroborated",
    description: "External analysis validated users juggle multiple tools and dashboards with fragmented workflow, increasing cognitive load and slowing productivity—confirming 'two roles' burden.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },
  {
    id: "marvin-014",
    targetType: "theme",
    targetId: "Forced Role Expansion",
    targetLabel: "Forced Role Expansion theme",
    attributionType: "enriched",
    description: "Found users develop ad hoc scripts and informal processes to work around platform limitations, but these are seen as hacks rather than solutions—adding depth to workaround patterns.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },

  // --- UNDOCUMENTED COMPLEXITY ---
  {
    id: "marvin-015",
    targetType: "theme",
    targetId: "Undocumented Complexity",
    targetLabel: "Undocumented Complexity theme",
    attributionType: "corroborated",
    description: "Analysis validated switching between code branches is cumbersome, often requiring reprovisioning and risking work loss—with little documentation on best practices, forcing ad hoc team solutions.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },

  // --- GPU SCARCITY & UNPREDICTABILITY ---
  {
    id: "marvin-016",
    targetType: "theme",
    targetId: "GPU Scarcity & Unpredictability",
    targetLabel: "GPU Scarcity & Unpredictability theme",
    attributionType: "corroborated",
    description: "External AI analysis independently confirmed users frequently wait hours to days for GPU allocation with unpredictable timing, often at inconvenient times (e.g., midnight) with 6-hour claim windows.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },
  {
    id: "marvin-017",
    targetType: "theme",
    targetId: "GPU Scarcity & Unpredictability",
    targetLabel: "GPU Scarcity & Unpredictability theme",
    attributionType: "enriched",
    description: "Identified pattern of users developing scripts to maximize GPU usage during allocation windows and checking for allocations late at night/early morning to avoid missing windows.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },

  // --- GPU ALLOCATION ANXIETY ---
  {
    id: "marvin-018",
    targetType: "theme",
    targetId: "GPU Allocation Anxiety",
    targetLabel: "GPU Allocation Anxiety theme",
    attributionType: "corroborated",
    description: "Analysis validated lost productivity and frustration from unpredictable GPU windows—users must check for allocations at night or risk losing reallocation, creating chronic monitoring burden.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },

  // --- GPU RESOURCE CONTENTION ---
  {
    id: "marvin-019",
    targetType: "theme",
    targetId: "GPU Resource Contention",
    targetLabel: "GPU Resource Contention theme",
    attributionType: "corroborated",
    description: "External analysis confirmed priority queue system seen as 'race to the top' with everyone setting jobs to critical to avoid deprioritization—validating priority inflation pattern from interviews.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },
  {
    id: "marvin-020",
    targetType: "theme",
    targetId: "GPU Resource Contention",
    targetLabel: "GPU Resource Contention theme",
    attributionType: "enriched",
    description: "Found users desire more robust, fair, and transparent job management similar to external platforms—bulk allocation requirements complicate queue management with no reliable time estimates.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },
  {
    id: "marvin-021",
    targetType: "theme",
    targetId: "GPU Resource Contention",
    targetLabel: "GPU Resource Contention theme",
    attributionType: "enriched",
    description: "Analysis revealed cluster fragmentation with teams spread across multiple regions creates complex resource management—cross-region transfers are slow and trigger security alerts.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },
  {
    id: "marvin-022",
    targetType: "theme",
    targetId: "GPU Resource Contention",
    targetLabel: "GPU Resource Contention theme",
    attributionType: "enriched",
    description: "Identified quality issues where ~10% of allocated GPUs may be unusable due to hardware/config issues, with support responsive but root causes unclear and issues persisting for weeks.",
    confidenceLevel: "medium",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },

  // --- ENVIRONMENT INSTABILITY ---
  {
    id: "marvin-023",
    targetType: "theme",
    targetId: "Environment Instability",
    targetLabel: "Environment Instability theme",
    attributionType: "corroborated",
    description: "Analysis validated frequent infrastructure issues causing work loss—users describe having many windows open and losing track, especially when forced to restart due to network/auth problems.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },

  // --- EMOTIONAL COST OF TOOLING ---
  {
    id: "marvin-024",
    targetType: "theme",
    targetId: "Emotional Cost of Tooling",
    targetLabel: "Emotional Cost of Tooling theme",
    attributionType: "corroborated",
    description: "External analysis validated expectation gap—users feel like 'testers' for new features that don't work as expected, with teams losing months of productivity to platform issues.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },
  {
    id: "marvin-025",
    targetType: "theme",
    targetId: "Emotional Cost of Tooling",
    targetLabel: "Emotional Cost of Tooling theme",
    attributionType: "enriched",
    description: "Identified perception that platform lacks testing against realistic workloads before release—features often fail in production scenarios, creating 'research vs. product' tension.",
    confidenceLevel: "medium",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },

  // --- OPENAI VS MICROSOFT EXPERIENCE GAP ---
  {
    id: "marvin-026",
    targetType: "theme",
    targetId: "OpenAI vs Microsoft Experience Gap",
    targetLabel: "OpenAI vs Microsoft Experience Gap theme",
    attributionType: "corroborated",
    description: "Analysis validated users note external partner's workflows are more stable, better documented, and user-friendly—with specific citations of centralized docs, automated notifications, and debugging chatbots.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },

  // --- SLOWNESS DURING EXECUTION AND MONITORING ---
  {
    id: "marvin-027",
    targetType: "theme",
    targetId: "Slowness during execution and monitoring",
    targetLabel: "Slowness during execution and monitoring theme",
    attributionType: "corroborated",
    description: "External analysis confirmed core tools suffer from speed issues, with EvalBench specifically cited for slow loading and difficulty with subsampling/filtering data.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },
  {
    id: "marvin-028",
    targetType: "theme",
    targetId: "Slowness during execution and monitoring",
    targetLabel: "Slowness during execution and monitoring theme",
    attributionType: "enriched",
    description: "Found users report it can take up to 6 months to become proficient, with steep learning curve and 'onion peeling' required—suggesting slowness is both technical and cognitive.",
    confidenceLevel: "medium",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },

  // --- NEW INSIGHTS: DATA SHARING & COLLABORATION ---
  {
    id: "marvin-029",
    targetType: "insight",
    targetId: "data-sharing-collaboration",
    targetLabel: "Data Sharing and Collaboration cross-cutting insight",
    attributionType: "new_insight",
    description: "External AI analysis identified data sharing as cumbersome pain point not covered by existing themes—users must manually download/upload data, with desire for shared containers like external tools.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },
  {
    id: "marvin-030",
    targetType: "insight",
    targetId: "data-versioning-cross-region",
    targetLabel: "Dataset versioning and cross-region transfer insight",
    attributionType: "new_insight",
    description: "Analysis revealed dataset versioning managed manually by teams (error-prone) and cross-region transfers are slow, triggering security alerts—collaboration bottleneck not captured in interviews.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },

  // --- CUSTOMIZATION & FLEXIBILITY ---
  {
    id: "marvin-031",
    targetType: "insight",
    targetId: "customization-flexibility",
    targetLabel: "Advanced customization and framework control insight",
    attributionType: "enriched",
    description: "Analysis confirmed advanced teams want more control over training framework, with platform limitations pushing teams to open-source solutions where they can modify pipelines—strategic churn risk.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },
  {
    id: "marvin-032",
    targetType: "insight",
    targetId: "example-driven-adoption",
    targetLabel: "Need for clear workflow examples to drive adoption",
    attributionType: "new_insight",
    description: "Revealed teams are more likely to adopt platform if there are clear, successful examples of complex workflows documented—lack of examples is blocker for adoption of advanced features.",
    confidenceLevel: "medium",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  },

  // --- SUMMARY & WHAT USERS WANT ---
  {
    id: "marvin-033",
    targetType: "insight",
    targetId: "high-touch-support",
    targetLabel: "Desire for high-touch platform support",
    attributionType: "enriched",
    description: "Analysis validated users highly value regular, interactive sessions with platform engineers—lack of proactive two-way dialogue with platform teams seen as key gap versus prior phases.",
    confidenceLevel: "high",
    sourceFile: "interviews/marvin/M-insights-summary3-3.md",
    integratedDate: "2026-03-03"
  }
];

/**
 * Helper: Get all attributions for a specific target
 */
export function getAttributionsForTarget(
  targetType: MarvinAttribution["targetType"],
  targetId: string
): MarvinAttribution[] {
  return marvinAttributions.filter(
    (a) => a.targetType === targetType && a.targetId === targetId
  );
}

/**
 * Helper: Get attribution summary stats
 */
export function getAttributionStats() {
  const byType: Record<MarvinAttributionType, number> = {
    new_insight: 0,
    corroborated: 0,
    challenged: 0,
    enriched: 0,
  };
  const byConfidence: Record<MarvinConfidenceLevel, number> = {
    high: 0,
    medium: 0,
    low: 0,
  };

  marvinAttributions.forEach((a) => {
    byType[a.attributionType]++;
    byConfidence[a.confidenceLevel]++;
  });

  return {
    total: marvinAttributions.length,
    byType,
    byConfidence,
  };
}
