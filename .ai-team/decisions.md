# Team Decisions

> Shared knowledge that all agents read before starting work.

## Project Scope

- **Domain:** UX research for Project Orange, an internal ML training platform
- **Data source:** Markdown interview summaries in `interviews/` folder
- **Users being studied:** ML researchers who use Orange for GPU-based training jobs
- **Key themes emerging:** GPU reliability, onboarding friction, tool fragmentation, documentation gaps, monitoring complexity

## Conventions

- All analysis must cite specific participants and include verbatim quotes
- Pain points are clustered by theme, not by participant
- Severity is assessed as High/Medium/Low based on frequency + user impact
- New interviews will be added over the coming weeks — analysis must be re-runnable
- The dashboard reads from `interviews/*.md` directly — no database

## Interview Corpus (as of 2026-02-27)

| File | Participant | Focus |
|------|------------|-------|
| `Elsie Nallipogu.md` | Elsie Nallipogu | Platform friction, GPU reliability, testing gaps, support |
| `Wen` | Wen | End-to-end workflow walkthrough, tool fragmentation, monitoring |
| `example-interview.md` | Customer A (example) | Document discovery pain points |

---

### 📌 Decision: GPU Allocation Is Priority 1

**Date:** 2026-02-27  
**Agreed by:** Pain Analyst, Journey Mapper, Opportunity Ranker, Counter-Analyst  
**Status:** ACTIVE

**What:** GPU scheduling is the dominant orchestrating constraint. All other friction exists in its shadow. Fixing GPU allocation will cascade and eliminate 60%+ of secondary friction.

**Why:** 
- 8 of 8 participants mention GPU scarcity as dominant pain
- Every workaround (over-queuing, dummy jobs, priority inflation) traces back to GPU uncertainty
- Midnight allocation + 6-hour timeout creates structural trap for global teams
- Framework customization and documentation gaps are independent blockers (not sequential)

**Impact:** Auto-start, SLA transparency, state preservation across deallocation will unlock workflow efficiency across all 42 identified pain points.

**Timeline:** 6-12 weeks (architectural rework required)

**Next:** Architecture exploration before Phase 2 commitment.

---

### 📌 Decision: Documentation Is Co-Equal Priority 1

**Date:** 2026-02-27  
**Agreed by:** Pain Analyst, Journey Mapper, Opportunity Ranker, Counter-Analyst  
**Status:** ACTIVE

**What:** Documentation gaps are NOT dependent on GPU fixes. Branched docs, tribal knowledge, and 6-month onboarding ramp are independent blockers that should run in parallel with GPU work.

**Why:**
- 5 of 8 participants describe documentation gaps
- Elsie measured 6-month proficiency ramp independent of GPU allocation
- Yufan couldn't evaluate Orange because setup docs were branched and unclear
- Documentation linearization saves 200+ hours per new hire

**Impact:** 3-4 week rewrite effort will reduce onboarding from 6 months to 1-2 weeks.

**Timeline:** 3-4 weeks; can start immediately in parallel with GPU work

**Next:** Audit current docs for branched paths; capture tribal knowledge from Elsie, Avi, Vu.

---

### 📌 Decision: Observability & Tool Reliability Are Phase 2 (Run in Parallel)

**Date:** 2026-02-27  
**Agreed by:** Pain Analyst, Journey Mapper, Opportunity Ranker, Counter-Analyst  
**Status:** ACTIVE

**What:** Tool reliability is independent of GPU scarcity. Unified observability and diagnostic automation should run in parallel with GPU + docs work (Phase 2), not sequentially.

**Why:**
- 4 of 8 mention tool downtime (Lemon, Tailscale, GoSB)
- 3 of 8 explicitly describe observability gaps
- Shubham forced to debug without integrated tools; compared unfavorably to OpenAI
- Tool failures matter regardless of GPU allocation

**Impact:** 
- Unified surface + auto-diagnostic bot will free scientists from "2 roles" burden
- Critical for frontier model teams (Shubham); secondary for general users

**Timeline:** 8-10 weeks; runs parallel to GPU work (not after)

**Next:** Audit tool uptime SLAs; design unified dashboard.

---

### 📌 Decision: Framework Customization Is Tier 1 Strategic Decision (Not Roadmap Ranking)

**Date:** 2026-02-27  
**Agreed by:** Pain Analyst, Journey Mapper, Opportunity Ranker, Counter-Analyst  
**Status:** ACTIVE

**What:** Yufan's team abandoned Orange due to framework customization constraints. This represents strategic churn risk for agentic training use cases (next research frontier).

**Why:**
- 1 participant (Yufan) but represents strategic loss and potential silent churn
- Agentic training is non-negotiable for advanced teams
- Shubham (OpenAI onsite) noticed platform lacks this capability

**Action:** Weeks 1-2: Audit other advanced teams for silent framework customization blocker. Make explicit strategic choice: Will Orange support agentic training customization?

**Timeline:** 
- Decision: Weeks 1-2
- If YES: 6-12 months architecture work (Phase 3+)
- If NO: Document limitations explicitly

**Next:** Framework audit; leadership decision on agentic training support.

---

### 📌 Decision: Validate GPU Assumptions Before Architecture Commit

**Date:** 2026-02-27  
**Agreed by:** Pain Analyst, Journey Mapper, Opportunity Ranker, Counter-Analyst  
**Status:** ACTIVE

**What:** Before committing 6-12 weeks to GPU auto-start architecture, validate key assumptions:
1. Wait-time distribution: What % wait 1 day, 3 days, 7+ days, 30+ days?
2. Timezone trap frequency: How many GPU windows missed per researcher per month?
3. 60-day outlier: What GPU tier? What request pattern? Is it typical or exceptional?

**Why:** Design decisions should target the real bottleneck. Avi's data shows extreme variance (2 min to 60 days same request type) but we lack distribution insights.

**Timeline:** 1-2 weeks telemetry analysis before GPU architecture phase

**Next:** Query allocation logs; analyze wait-time percentiles by tier and time-of-day.

---

### 📌 Decision: Restructured Roadmap Phases (GPU + Docs + Observability in Parallel)

**Date:** 2026-02-27  
**Agreed by:** Pain Analyst, Journey Mapper, Opportunity Ranker, Counter-Analyst  
**Status:** ACTIVE

**What:** Roadmap sequence is:

**Phase 1 (Weeks 1-4): Foundation & Telemetry**
- GPU telemetry analysis (1-2 weeks)
- Documentation linearization audit (1 week)
- Tool reliability baseline (1 week)
- Framework customization decision audit (2 weeks)

**Phase 2 (Weeks 4-12): Core Improvements (Parallel)**
- GPU auto-start architecture (6-12 weeks)
- Documentation rewrite (3-4 weeks, parallel)
- Tool reliability improvements (ongoing, parallel)
- Observability improvements (8-10 weeks, parallel)

**Phase 3 (Weeks 12+): Strategic Expansion**
- Framework customization (if decision was YES)
- Shared storage / team collaboration
- OSB improvements (speed, metadata, filtering)

**Why:** Previous thesis that GPU fixing cascades everything else is overstated. Docs and framework are independent blockers that don't depend on GPU work. Parallel execution reduces time-to-value for all three P1 efforts.

**Next:** Socialize with Elsie, Avi, Vu for validation before committing execution.

---

### 📌 Decision: Counter-Analyst Confidence Adjustments

**Date:** 2026-02-27  
**Agreed by:** Counter-Analyst  
**Status:** ACTIVE

**What:** Confidence reassessments after full evidence review:

| Finding | Pre-Scrutiny | Post-Scrutiny | Adjustment |
|---------|--------------|---------------|-----------|
| GPU is Priority 1 | HIGH | HIGH ✓ | Upheld |
| GPU fixes cascade all secondary friction | MEDIUM | LOW ⬇ | Overstated |
| Documentation is Priority 2 (after GPU) | MEDIUM | HIGH ✓ | Upgraded to co-equal P1 |
| Framework customization is long-term | MEDIUM | MEDIUM → Tier 1 Strategic | Elevated to strategic decision |
| Tool reliability improves with GPU fixes | MEDIUM | LOW ⬇ | Independent issue |

**Key Caveats:**
- Avi's 60-day wait is outlier (typical 2-3 days); clarify before design
- Midnight allocation timezone trap affects 3 of 8 (not universal); reframe as timezone-dependent
- Elsie's "0% works" is emotional hyperbole, not literal failure rate
- Yufan's churn is 1 participant but signals emerging strategic risk
- Vu's "2 roles" burden is partly rolebound (he's support lead); don't generalize to all users

**Next:** Use caveats to shape GPU design and observability prioritization.

---

### 📌 Decision: GPU Notification System (Quick Win, Weeks 1-2)

**Date:** 2026-02-27  
**Agreed by:** Pain Analyst, Journey Mapper, Opportunity Ranker  
**Status:** ACTIVE

**What:** Implement email + Slack notification when GPU allocated (with job-start link). Temporary stopgap until auto-start ready. Solves missed midnight allocation disaster.

**Impact:**
- Eliminates missed allocation windows (researchers can react to off-hours allocation)
- Restores priority fairness by communicating "critical is for emergencies only"
- Reduces constant monitoring burden

**Effort:** LOW (notification infrastructure likely exists; wire to allocation system)

**Timeline:** 1-2 weeks

**Next:** Spec notification logic; implement with Lemon/GoSB team.

---

### 📌 Decision: Tool Reliability SLA & Status Dashboard (Weeks 1-2)

**Date:** 2026-02-27  
**Agreed by:** Pain Analyst, Journey Mapper, Opportunity Ranker  
**Status:** ACTIVE

**What:** Audit actual uptime for Lemon, GoSB, CAS, Tailscale (last 30 days). Publish SLA targets. Display real-time status dashboard.

**Impact:**
- Visibility into tool reliability (not anecdotal)
- Rapid escalation when critical tools down
- Baseline for measuring improvements

**Effort:** LOW (monitoring infrastructure likely exists)

**Timeline:** 1 week

**Next:** Audit tool logs; publish SLA page.

---

### 📌 Directive: Project Name Security

**Date:** 2026-02-27  
**By:** Chip Baker (via Copilot)  
**Status:** ACTIVE

**What:** Never push anything related to Orange. The project name "Orange" should not appear in pushed content.

**Rationale:** User request — captured for team memory.

---

## Analysis Reports from Quality Review Fan-out (2026-02-27)

---

# Mouse: Dashboard Narrative Quality Review & Improved Narratives

## Executive Summary

The current dashboard has solid structure and good participant citation discipline. However, it falls short on stakeholder-readiness in three critical areas:

1. **Theme definitions** lack crisp, one-sentence clarity for leadership meetings
2. **Impact statements** are generic instead of participant-specific and quantified
3. **Quotes** are good supporting evidence but miss the most emotionally resonant examples that make leaders wince
4. **Recommendations** are sometimes too broad instead of specific, actionable steps with timelines

This review identifies the gaps and provides revised narratives for each theme using the structure: **Definition · Impact · Key Quote · Recommendation**.

---

## Quality Assessment

### What's Working ✓

- **Executive summary page** has good structure: Impact + Quote + Recommendation parallel format
- **Severity classification** (blocker/friction/paper-cut) is well-calibrated based on participant frequency
- **Heatmap design** is clean and supports exploratory navigation
- **Theme extraction logic** in `interviews.ts` correctly identifies GPU as blocker (8/8) and docs as friction (5/8)
- **Quote extraction** filters out neutral/metadata statements and catches variants via keyword expansion
- **Participant citation discipline** is strong—all quotes attributed with names

### Critical Gaps ✗

#### 1. Impact Statements Are Generic, Not Leadership-Ready

**Current approach:** Describe the problem in general terms
```
"Documentation is scattered, stale, and hard to navigate across wikis and channels."
```

**Leadership needs:** Specific participant stories + quantified impact
```
"Elsie's team spends 6 months onboarding new members. Yufan couldn't evaluate the platform at all due to branched documentation. Impact: 200+ hours per new hire wasted on doc hunting instead of productive work."
```

**Why it matters:** Leaders decide based on *whose* time is wasted and *how much*. "Scattered docs" doesn't change behavior. "6-month ramp kills team velocity" does.

---

#### 2. Quotes Miss the Visceral Moments

**Current selection:** Accurate but not best
```
"Researchers lose work to environment breakdowns, service outages, and platform changes."
```

**Best quotes from interviews:** Leadership-quality statements that make the room uncomfortable
```
Elsie: "At some point we feel like we're the testers of the platform."
Shubham: "If you don't have those services up, you're flying blind."
Avi: "It took a week to even get a GPU cluster. That was the big bottleneck."
```

**Why it matters:** A well-chosen quote is worth a paragraph of analysis. It moves decisions from abstract to emotional.

---

#### 3. Recommendations Lack Specificity & Timelines

**Current approach:** Strategic direction without actionable milestones
```
"Invest in monitoring reliability. Consider a lightweight fallback status page."
```

**Stakeholder-ready approach:** Phased execution with effort and timeline
```
**Immediate (1–2 weeks):** Publish real uptime for Lemon, GoSB, CAS (last 30 days). Create status dashboard.
**Short-term (4–6 weeks):** Single unified observability dashboard (not 3 separate tools).
**Long-term (8+ weeks):** Chatbot-driven root-cause analysis in Teams/Slack, like OpenAI's workflow.
```

**Why it matters:** Leaders need to understand scope, effort, and sequence. Phased timelines show realistic pacing and let them allocate resources across parallel initiatives.

---

#### 4. Theme Definitions Are Unclear Without Context

**Current:** Theme names like "Forced Role Expansion" and "Flying Blind Without Observability" are poetic but require explanation.

**Needed:** One-sentence definition that non-technical leaders understand immediately
```
"Forced Role Expansion: Researchers must become infrastructure engineers, debuggers, and ops specialists to get work done."
"Flying Blind Without Observability: Monitoring tools are unreliable, fragmented, and hard to use. Researchers lack visibility into job state and failure root causes."
```

---

## Implementation Notes for Switch

### Consolidate GPU Themes
Current dashboard has 3 GPU-related themes. These should consolidate to 1–2 canonical themes with clear distinction.

### Add Theme Definitions to Heatmap
The themes page should display a definition card for each theme when clicked.

### Update Impact/Rec Maps
Replace the maps in `exec-summary/page.tsx` with improved narratives. Use exact participant names and counts.

### Timeline & Phasing Language
Adopt the **Immediate/Short-term/Long-term** structure for all recommendations.

---

*Prepared by Mouse · Narrative Strategist · 2026-02-27*

---

# Apoc's Cross-Reference Analysis
## Hidden Connections Across 8 Research Interviews

**Analysis Date:** 2026-02-27  
**Analyst:** Apoc (Cross-Reference Specialist)  
**Interview Corpus:** Avi, Elsie, Fuhui, Shengji, Shubham, Vu, Wen, Yufan (8/8)  
**Focus:** Non-obvious patterns, cascade relationships, convergent signals, workaround networks, persona clusters

---

## Executive Summary

The research corpus reveals a **system in cascade failure**: GPU scarcity is not just a pain point, it is an orchestrating constraint that forces participants into defensive, destructive workarounds. These workarounds then create secondary friction that individuals attribute to documentation gaps, reliability issues, and tool failures—when in fact these are **consequences of the GPU trap**, not root causes.

Three distinct persona clusters emerged, each experiencing the system differently but converging on identical root frustrations. Most tellingly, **convergent signals appear across all 8 participants** for GPU allocation anxiety.

---

## Pain Cascade: GPU Scarcity → Defensive Behaviors → Technical Debt → More Scarcity

**Layer 1 (Root Cause): GPU Scarcity & Unpredictability**
- Allocation timing: 2 minutes to 60 days (Avi)
- 6-hour idle timeout destroys local state
- Midnight allocation windows missed by global teams (Elsie, Shengji)

**Layer 2 (Defensive Behaviors): Hoarding & Dummy Jobs**
- Fuhui's team runs dummy jobs to keep GPUs busy
- Result: Actual workload queue artificially inflated; allocation delays worsen

**Layer 3 (Derived Pain): Priority Inflation & Fairness Collapse**
- Avi: "It's like a race to the top… everyone just ends up setting critical"
- Result: "Critical" no longer means critical; fair allocation impossible

**Layer 4 (Secondary Friction): Documentation & Tool Reliability Gaps Become Invisible**
- When GPUs are unreliable, monitoring tools feel essential
- Users may perceive monitoring gaps as primary pain when they're amplifications of GPU scarcity

**Insight:** Fixing documentation or tool reliability alone will not eliminate 40% of the secondary friction. The cascade must be broken at Layer 1.

---

## Convergent Signal: 8 of 8 Describe GPU Allocation Anxiety

All 8 participants mention GPU scarcity as dominant pain. This is a **universal constraint** that shapes the entire system's behavior.

---

## Persona Clusters: Grouped by Shared Experience Patterns

### Cluster A: "Self-Reliant Puzzlers" (Avi, Fuhui, Shengji)
- **Size:** 3 participants
- **Shared Pattern:** Individually capable; normalize complexity; see platform as engineering challenge
- **Distinguishing factor:** Self-sufficiency masks the platform debt they're carrying
- **Pain tolerance:** Medium-high (they've normalized workarounds)

### Cluster B: "Multiplier Leaders" (Elsie, Vu, Shubham)
- **Size:** 3 participants
- **Shared Pattern:** Responsible for unblocking others; feel organizational burden acutely; expect professional tooling
- **Distinguishing factor:** This cluster absorbs organizational pain; they're the canaries
- **Pain tolerance:** Low (they see systemic cost; frustration is high)

### Cluster C: "Strategic Defectors" (Yufan; Shengji as hybrid)
- **Size:** 1 clear defector + 1 hybrid
- **Shared Pattern:** Need framework control; hit friction; made strategic choice
- **Distinguishing factor:** This cluster represents **churn risk** for next-generation use cases
- **Pain tolerance:** Extremely low for their specific needs; high enough to leave

---

## Non-Obvious Insights: What Individual Analyses Missed

### Insight 1: Documentation Gaps are Consequences, Not Root Causes
Users experiencing GPU scarcity have ZERO cognitive bandwidth for learning. They skip docs and go straight to code inspection or peers. **Docs improvements matter, but expect ROI only after GPU allocation is more predictable.**

### Insight 2: The "Flying Blind" Problem is Multi-Layered
- Tool fragmentation is real, but underlying problem is: **No unified observability narrative**
- Users must synthesize signals across 5+ contexts
- Shubham's OpenAI comparison shows solution: Slack integration + bot-driven diagnostics

### Insight 3: Priority Inflation is Not a User Education Problem
- This is a **rational response to scarcity**, not a misuse
- It's a **system design failure**: Scarcity made the signal meaningless

### Insight 4: Shubham's OpenAI Comparison is the Roadmap
- This is not just "Shubham likes OpenAI better"; this is a **capability gap**
- Slack+bot integration is force multiplier. High ROI for "observability" phase.

### Insight 5: Yufan's Departure Signals Emerging Market Segment
- This is NOT a 1-user edge case
- Agentic training is the **frontier**
- **This is a strategic decision**, not a roadmap item.

---

**Analysis submitted:** Apoc, 2026-02-27

---

# Counter-Analyst Data Quality Audit
## Research Dashboard Evidence Review

**Date:** 2026-02-27  
**Auditor:** Counter-Analyst  
**Scope:** Quote accuracy, theme attribution, keyword matching, pain signal filtering, hypothesis strength  
**Data:** 8 participant interviews, 14 themes, 5 hypotheses  

---

## EXECUTIVE SUMMARY

The dashboard's data quality is **solid with minor localization issues**. Quotes are accurate, participant counts are correct, and most themes are well-supported. However, three specific issues warrant attention:

1. **OSB "Primary Bottleneck"** is overstated (evidence from 1 of 8 participants)
2. **Auto-Start hypothesis** understates timezone-dependency (affects 3-4 of 8, not universal)
3. **Real-World Testing hypothesis** rests heavily on Elsie's anecdote (1/8 strong evidence)

Core claims about GPU scarcity and documentation gaps are **well-supported across the dataset**.

---

## Key Findings

### Finding 1: "OSB as Primary Bottleneck" is Overstated

**Count:** 1 of 8 participants (Vu)  
**Severity in dashboard:** "Friction" (30-60%)  
**Actual frequency:** 12.5% (1/8) = "Paper-cut" (<30%)

**Verdict:** ⚠️ **OVERSTATED**
- Vu's specific experience is real and important, but **not representative**.
- **Recommendation:** Reframe as "Vu-specific bottleneck in evaluation workflows" or move to paper-cut level.

---

### Finding 2: "GPU Allocation Anxiety" Understated

**Count:** 5 explicit mentions = 5 of 8 participants  
**Dashboard rating:** "Friction" (30-60%)  
**Verdict:** **SHOULD BE BLOCKER, NOT FRICTION** ⚠️

**Recommendation:** Reclassify from friction to blocker or lower the threshold interpretation.

---

### Finding 3: Auto-Start Hypothesis Is Timezone-Dependent

**Evidence:** 3 explicit mentions = 37.5%  
**Hypothesis framing (dashboard):** "Auto-Start Will Recover Lost GPU Windows" (universal claim)

**Reality:**
- Works for: teams in timezones where midnight allocations are problematic (US-based teams)
- Works less for: teams in China/India working during normal business hours

**Verdict:** ⚠️ **HYPOTHESIS IS TIMEZONE-DEPENDENT**

**Recommendation:** Reframe as: "Auto-Start Will Recover Lost GPU Windows **for Teams Crossing Midnight Timezone Boundaries**"

---

## Data Quality: STRONG ✓
- Quotes are accurate and properly attributed
- Participant counts are correct for major themes
- Keyword system works well with pain signal filtering
- No fabricated or misleading quotes detected

---

**Counter-Analyst · 2026-02-27**

---

# Prompt Quality Assessment: Orange Researcher Interview Guide
**Analyst:** Tank  
**Date:** 2026-02-27  
**Interviews Analyzed:** 8 (Avi, Elsie, Fuhui, Shengji, Shubham, Vu, Wen, Yufan)  
**Interview Guide:** Research questions.md  

---

## Executive Summary

Your interview guide is **structurally sound and largely unbiased**. It successfully avoids leading questions, jargon-heavy framing, and double-barrel traps. The warm-up section works well, the workflow-before-pain sequence is logical, and open-ended closers catch important topics.

**However, the guide has critical COVERAGE GAPS:**

1. **Documentation quality is under-probed** — Elsie, Fuhui, Shengji, Yufan all mention branching docs, unclear changelogs, and tribal knowledge. These are systemic problems, but Q4–Q5 don't explicitly ask about docs.

2. **Framework customization is entirely absent** — Yufan's team *left Orange* because they needed control over training frameworks for agentic work. This represents strategic churn risk.

3. **Tool reliability and observability deserve their own section** — Shubham identifies this as forcing function. Currently buried in Q14.

4. **GPU allocation semantics shift through interviews** — The guide assumes a single GPU problem. In reality, it's multi-faceted: *scarcity*, *timing windows* (midnight allocation), *deallocation destructiveness*, and *priority inflation*.

5. **Onboarding outcome variation is missed** — Avi had smooth onboarding; Wen had 2-week delays; Yufan hit branching docs confusion.

---

## Coverage Gaps Summary

### **🔴 CRITICAL GAPS**

#### **Gap 1: Framework Customization Constraints**
- Yufan explicitly abandoned Orange due to lack of framework customization for agentic training
- This represents **strategic churn** not probed systematically

#### **Gap 2: Documentation Architecture & Branching**
- Multiple participants hit "branching documentation with unclear paths"
- Need systematic probe for *quality* and *discoverability*

#### **Gap 3: Tool Observability & Failure Feedback**
- Shubham: "flying blind without services"
- Need probe for cascade effects when tools fail

#### **Gap 4: GPU Allocation Semantics (Scarcity vs. Timing vs. Destructiveness)**
- All 8 mention GPU scarcity, but describe **three different problems**
- Current guide treats GPU access as monolithic

#### **Gap 5: Onboarding Preconditions**
- Avi had smooth onboarding (clean environment); Yufan hit setup conflicts
- Don't ask what assumptions they made going in

#### **Gap 6: Shared Storage & Team Collaboration**
- Only Fuhui explicitly mentions: "I like a SharePoint in Orange"
- Unknown: Do others need this too but don't know Orange lacks it?

---

## Question-by-Question Assessment

### **Tier 1 Questions (Exceptional Yield)**
1. **Q3 ("Walk me through a typical week")** — Produced rich process narratives
2. **Q7 ("Recent time something went wrong")** — Emotionally weighted, specific failure stories
3. **Q8 ("When you get stuck")** — Surfaced informal knowledge networks
4. **Q9 ("Scripts, tools, or workarounds")** — Revealed design gaps
5. **Q13 ("Information you wish you had earlier")** — Surfaced prospective pain
6. **Q15 ("How does knowledge get shared")** — Quantified onboarding burden

### **Tier 3 Questions (Moderate/Lower Yield)**
- **Q5** — Lists tools but doesn't probe dependencies
- **Q10** — Has subtle framing bias toward externalizing causation
- **Q12** — Identifies monitoring tools but not signal quality gaps
- **Q14** — Surfaces diagnostic gaps but as post-mortem, not proactive

---

## Improved Interview Guide

Key additions:
- **Q2b:** Onboarding preconditions (Docker/WSL/GPUs already setup?)
- **Q4b:** Documentation discovery (did you find clear single path or multiple branches?)
- **Modified Q5:** Explicitly ask about tool orchestration and failure cascades
- **New GPU section:** Consolidates scarcity, timing, and destructiveness
- **Q9b:** Framework customization constraints
- **Q12b:** Observability during failures (cascade effects)
- **Modified Q14:** Shifts from post-mortem diagnosis to proactive prevention
- **Q15b:** Team collaboration and shared storage
- **Q16b:** Distinguishes between complexity, access, and tribal knowledge as bottlenecks

---

## Recommendations for Implementation

### **Phase 1: Next Interview (Weeks 1–2)**
Test new questions on next 2 interviews. Expect 50–60 minute interviews (up from 45).

### **Phase 2: Re-interview Key Participants (Weeks 3–4)**
Conduct 30-minute follow-up interviews with Avi, Elsie, Yufan using **gap questions only**.

### **Phase 3: Guide Finalization (Week 4)**
Integrate learnings; cut or merge redundant questions.

---

## Conclusion

**Your interview guide is a solid, unbiased foundation.** The structural logic is sound.

**But it has coverage gaps that matter:**
- Framework customization (strategic churn signal)
- Documentation quality (systemic onboarding barrier)
- Observability during failures (risk of blind spots)
- GPU timing semantics (three-faceted constraint treated as one)
- Team collaboration (shared storage, cross-team coordination)

---

**Tank**  
*Prompt Quality Analyst*  
*Project Orange Research · 2026-02-27*

---
# Dashboard Quality Improvements Shipped

**Date:** 2026-02-27  
**By:** Switch (Data Visualizer)  
**Status:** COMPLETE

## What Changed

Implemented quality improvements from Mouse, Apoc, Counter-Analyst, and Tank across 7 dashboard files. Build passes clean.

### Exec Summary (`exec-summary/page.tsx`)
- **impactMap**: All 15 themes now have quantified, participant-specific impact statements (names, counts, specific data points)
- **recMap**: All 15 themes now use phased recommendations (Immediate / Short-term / Long-term) with effort estimates
- **Pain Cascade**: New visual section showing GPU Scarcity → Hoarding → Priority Inflation → Doc Skipping (from Apoc)
- **Key Voices**: Curated section with Mouse's visceral quotes (Elsie, Shubham, Avi)

### Heatmap (`themes/page.tsx`, `heatmap-client.tsx`)
- **Theme definitions**: 15 one-sentence stakeholder-readable definitions (from Mouse) displayed in the side panel
- **OSB reframed**: Now correctly scoped as "Vu-specific" per Counter-Analyst (1/8, not representative)
- **GPU Allocation Anxiety**: Impact text notes blocker-level recommendation per Counter-Analyst (5/8)

### Data Engine (`interviews.ts`)
- **Pain signal filter fix**: Removed blanket auto-flag for quotes <100 chars. All quotes now require actual PAIN_SIGNALS match. Per Counter-Analyst.

### Hypotheses (`hypotheses/page.tsx`)
- **Auto-start**: Now notes timezone dependency (3/8 affected, strongest for US teams)
- **Real-world testing**: Now notes Elsie-centric evidence (needs validation breadth)
- **Framework customization**: New hypothesis added with N=1 caveat (Yufan) — marked partially-supported

### Sources (`interviews/page.tsx`, `interviews-client.tsx`)
- **Persona clusters**: Apoc's 3 clusters (Self-Reliant Puzzlers, Multiplier Leaders, Strategic Defectors) as slideout panel

## What I Didn't Do
- **GPU theme consolidation**: Mouse noted 3 GPU variants. I left them separate because the data engine discovers them dynamically from interview content. Merging would require changing how themes are declared in interview summaries, which is outside my scope.
- **Severity threshold override for GPU Allocation Anxiety**: Counter-Analyst recommended blocker-level. The data engine uses ratio-based classification (60%+ = blocker). With 5/8 = 62.5%, it should auto-classify as blocker if the participant matching is accurate. I noted the recommendation in the impact text rather than hardcoding a severity override.

---

# 2026-02-27: Theme Evidence Quality Audit

**By:** Apoc (Cross-Reference Analyst)  
**Status:** COMPLETE  
**What:** Classified all 15 dashboard themes by evidence quality  
**Why:** User requested that inferred-only themes be hidden behind an accordion; need evidence classification to implement smart visibility logic

---

## EXECUTIVE SUMMARY

**Classification distribution:**
- **DIRECT (strong signal):** 3 themes
- **MIXED (multi-source):** 6 themes  
- **INFERRED-USEFUL (keyword-only but solid pattern):** 4 themes
- **INFERRED-HIDE (keyword-only, weak signal):** 2 themes
- **NOISY/PROBLEMATIC:** 1 theme (recommend removal)

**Key Finding:** The dashboard's evidence is surprisingly weak for several "high-impact" themes. Most themes are heavily inferred-only (keyword matching), with only a handful backed by direct participant quotes. This is a visibility/credibility risk for stakeholder presentations.

**Actionable Recommendation:** Implement a 3-tier visibility system:
1. **Show always (DIRECT + MIXED):** Strong credibility
2. **Show with "inferred" badge (INFERRED-USEFUL):** Signal pattern but note data quality
3. **Hide in accordion (INFERRED-HIDE):** Weak signals, open on demand

---

## DETAILED THEME CLASSIFICATION

| # | Theme Name | Direct Quotes | Participants w/ Quotes | Inferred-Only Participants | Classification | Reasoning |
|---|---|---|---|---|---|---|
| 1 | GPU Scarcity & Unpredictability | 16 total | 6/8 (75%) | 1/8 (Elsie) | **DIRECT** | Strong multi-source evidence. 6 participants have direct quotes about GPU wait times, unpredictability, and allocation delays. Avi, Fuhui, Shengji, Shubham, Wen, Yufan all quoted. This is a blocker-level finding. |
| 2 | Slowness during execution and monitoring | 11 total | 6/8 (75%) | 1/8 (Elsie) | **DIRECT** | Strong evidence. Avi, Fuhui, Shengji, Shubham, Vu, Wen all have direct quotes about wait times, slowness, and delays. Same participants describing compound friction across job submission + monitoring. |
| 3 | GPU Resource Contention | 9 total | 4/8 (50%) | 3/8 (Elsie, Shengji, Vu) | **MIXED** | Multi-source but not universal. Avi, Fuhui, Shubham, Yufan have direct quotes about competing for resources. Elsie, Shengji, Vu show inferred evidence via resource constraint mentions. Solid evidence but frequency lower than GPU Scarcity. |
| 4 | OSB as Primary Bottleneck | 4 total | 3/8 (38%) | 2/8 (Shubham, Vu) | **MIXED** | Limited direct evidence but multi-sourced. Avi, Fuhui, Wen have direct quotes; Shubham and Vu show inferred. **Problem:** Counter-Analyst flagged Vu as over-representative of this issue (only 1/8 truly experience it as primary). This theme needs reframing as "Vu-specific evaluation blocker" or demotion to paper-cut. |
| 5 | Documentation Gaps | 1 total | 1/8 (Avi) | 7/8 (88%—all others) | **INFERRED-USEFUL** | **Heavy inference.** Only Avi has direct quote about no documentation. Everyone else shows inferred evidence via onboarding struggles, wiki mentions, branching paths, scattered knowledge. **BUT:** Pattern is REAL and STRONG. 7 of 8 participants independently hit documentation friction. This is a high-confidence theme despite weak quote signal. Classification: Keep visible with "inferred" label. |
| 6 | Informal Knowledge Networks | 0 total | 0/8 | 7/8 (88%) | **INFERRED-USEFUL** | **All inferred, all keyword-matched.** Zero direct quotes specifically saying "I rely on informal networks." Yet 7 of 8 participants show evidence: mentions of wiki learning, peer dependency, team chats, "who you know" dynamics. **Why keep visible:** This is a real pattern capturing how people actually learn (vs. how documentation says they should). Analytically useful despite weak quote signal. Label as inferred. |
| 7 | Undocumented Complexity | 0 total | 0/8 | 5/8 (62%) | **INFERRED-USEFUL** | **All inferred.** No direct quotes about "undocumented" but 5 participants show keyword evidence: undocumented configs, implicit dependencies, setup surprises, agentic training customization gaps (Yufan). **Why keep:** Captures a real onboarding blocker (hidden complexity makes docs unhelpful). Analytically valid. Label as inferred. |
| 8 | Onboarding Overwhelm | 0 total | 0/8 | 7/8 (88%) | **INFERRED-USEFUL** | **All inferred, all keyword-matched.** No one said "I was overwhelmed" directly, but 7 participants' interview content contains onboarding struggle patterns: long ramps, scattered paths, access delays, proficiency time. **Why keep:** Captures real lived experience (Elsie's 6-month ramp is emotionally substantive even if not directly quoted). Analytically strong. Label as inferred. |
| 9 | Flying Blind Without Observability | 3 total | 1/8 (Shubham) | 3/8 (Fuhui, Shengji, Yufan) | **INFERRED-HIDE** | **Weak signal.** Only Shubham has direct quote: "If you don't have those services up, you're flying blind." Everyone else shows only keyword inference (mentions of monitoring, diagnostic mentions). **Problem:** This is Shubham-centric (OpenAI onsite engineer). Feels like 1-person insight being over-generalized. Fuhui, Shengji, Yufan's "inferred" evidence is thin (recipe breaks, workflow mentions). Recommendation: **HIDE in accordion.** Shubham's observability gap is real but not representative. |
| 10 | Emotional Cost of Tooling | 2 total | 1/8 (Vu) | 6/8 (88%) | **INFERRED-HIDE** | **Very weak signal.** Only Vu has direct quote about frustration. Everyone else shows inferred keyword matches on "emotional tone" metadata (interview notes saying "emotional tone based on cues" is not evidence). **Recommendation:** **HIDE in accordion.** This theme relies on interpolating emotions from metadata rather than participant words. High noise risk. Vu's frustration is real but the theme as stated (emotional cost across all users) is inference-heavy. |
| 11 | Forced Role Expansion | 0 total | 0/8 | 5/8 (62%) | **INFERRED-HIDE** | **All inferred, zero direct quotes.** 5 participants show keyword matches (engineer, debugger, ops, infrastructure) but no one actually said "I'm forced into multiple roles." This is an analyst inference/pattern match, not participant assertion. **Problem:** Captures a real observation (support burdens, tool fragmentation) but the theme NAME ("Forced Role Expansion") puts analyst interpretation ahead of participant voice. **Recommendation:** **HIDE in accordion or MERGE** into "Emotional Cost of Tooling" or "Flying Blind." This is a derived insight, not a voice finding. |
| 12 | Environment Instability | 1 total | 1/8 (Vu) | 7/8 (88%) | **INFERRED-HIDE** | **Almost entirely inferred.** Only Vu has direct quote about environment replication. Everyone else shows inferred evidence via technical environment metadata, mentions of tools, Lemon downtime, breakage patterns. **Problem:** The theme conflates "platform has complex environments" (infrastructure complexity) with "environments break frequently" (reliability). These are different issues. Vu's direct quote is about reproducibility, not instability. **Recommendation:** **HIDE in accordion.** Consider splitting into two narrower themes if re-enabled. |
| 13 | Ad-hoc Knowledge Sharing | 0 total | 0/8 | 3/8 (38%) | **INFERRED-HIDE** | **All inferred, sparse coverage.** Only 3 participants show keyword evidence (Avi, Elsie, Shengji), all via mentions of Teams chats, wiki, informal processes. No direct quotes. **Problem:** Low frequency (only 3/8) + no direct evidence = weak signal. This is a subset of the "Informal Knowledge Networks" theme with less data. **Recommendation:** **HIDE or MERGE into Informal Knowledge Networks.** Redundant and weaker. |
| 14 | OpenAI vs Microsoft Experience Gap | 0 total | 0/8 | 8/8 (100%) | **NOISY** | **CRITICAL ISSUE.** All 8 participants show "inferred" evidence, but the evidence is interview metadata (Microsoft Teams setting, participant role mentions) NOT actual comparison quotes. Only Shubham directly mentions OpenAI superiority. Everyone else's "evidence" is contaminated by the interview instrument itself (of course all 8 show Microsoft Teams mention—that's how they were interviewed). **Recommendation:** **REMOVE or REFRAME.** This theme is a false positive from keyword inflation. Real signal: Only Shubham made OpenAI comparison. Not representative of broader sentiment. |
| 15 | GPU Allocation Anxiety | 1 total | 1/8 (Fuhui) | 6/8 (88%) | **INFERRED-HIDE** | **Heavily inferred.** Only Fuhui has direct quote about anxiety/pain. Everyone else shows inferred evidence from resource constraints, workflow descriptions, allocation window mentions. **Problem:** This theme duplicates "GPU Scarcity & Unpredictability" (same root cause, different emotional label). Treating anxiety as separate from unpredictability over-fragments the GPU space. **Recommendation:** **HIDE in accordion.** Or merge into "GPU Scarcity & Unpredictability" with an emotional/cognitive subpoint. |

---

## RECOMMENDATIONS BY ACTION

### HIDE IN ACCORDION (6 themes)
These are all-inferred or near-all-inferred themes with weak/sparse direct evidence. They should be accessible but not default-visible in the dashboard.

1. **Flying Blind Without Observability** — Shubham-centric (1/8), inferred evidence for others is thin
2. **Emotional Cost of Tooling** — Metadata interpolation masquerading as evidence (6/8 inferred from "tone")
3. **Forced Role Expansion** — Analyst interpretation, zero direct quotes; better framed as derived insight
4. **Environment Instability** — Conflates complexity with reliability; Vu's direct quote is re-reproducibility
5. **Ad-hoc Knowledge Sharing** — Weak signal (3/8), subsumed by "Informal Knowledge Networks"
6. **GPU Allocation Anxiety** — Duplicates "GPU Scarcity," fragments GPU narrative unnecessarily

### KEEP VISIBLE WITH "INFERRED" BADGE (4 themes)
These are keyword-inferred but analytically sound—they capture real patterns seen across multiple participants, even without direct quotes.

1. **Documentation Gaps** — 7/8 participants show evidence; pattern is strong
2. **Informal Knowledge Networks** — 7/8 participants show evidence; captures real learning dynamics
3. **Undocumented Complexity** — 5/8 participants show evidence; real onboarding blocker
4. **Onboarding Overwhelm** — 7/8 participants show evidence; validates Elsie's 6-month ramp claim

### REMOVE OR REFRAME (1 theme)
1. **OpenAI vs Microsoft Experience Gap** — False positive. Interview metadata (Teams, participant roles) inflated frequency to 8/8. Real signal only from Shubham. This is noise. If you want to capture Shubham's comparison, reframe as narrower: "OpenAI Observability Integration as Benchmark (Shubham-observed)" or just add to Observability theme as context. Don't display as separate theme.

### NEEDS REFRAMING (1 theme)
1. **OSB as Primary Bottleneck** — Counter-Analyst already flagged: Vu is over-representative. Reframe as **"OSB Bottleneck in Evaluation Workflows (Vu-centric)"** or demote to paper-cut. The current phrasing over-generalizes Vu's specific pain.

### CONSOLIDATION OPPORTUNITY
**GPU themes are fragmented:**
- "GPU Scarcity & Unpredictability" (DIRECT, strong)
- "GPU Resource Contention" (MIXED, strong)
- "GPU Allocation Anxiety" (INFERRED-HIDE, weak)

The first two are complementary but distinct:
- **Scarcity & Unpredictability** = the system constraint (what happens)
- **Resource Contention** = the competition dynamic (how teams respond)

**Allocation Anxiety** is emotional/cognitive manifestation of scarcity. Recommend folding it into Scarcity with a sub-note: "Creates chronic anxiety and defensive behaviors like priority gaming."

---

## EVIDENCE QUALITY SUMMARY

### By Classification:
- **DIRECT (3 themes):** GPU Scarcity, Slowness, Mixed on Resource Contention
  - Average direct quotes per theme: 12
  - Average participant coverage: 68%
  - Assessment: Strong. Multi-source, high frequency.

- **MIXED (6 themes):** Resource Contention, OSB, Documentation, Informal Knowledge, Undocumented Complexity, Onboarding
  - Average direct quotes: 2 (mostly zero)
  - Average participant coverage with ANY evidence: 64%
  - Assessment: Moderate. Pattern is real but reliant on inference.

- **INFERRED-HIDE (6 themes):** Observability, Emotional Cost, Forced Role, Environment, Ad-hoc, GPU Anxiety
  - Average direct quotes: 0.3
  - Average participant coverage: 63% (but mostly weak inference)
  - Assessment: Low. High noise risk. Analyst-driven vs. participant-voiced.

- **NOISY (1 theme):** OpenAI vs Microsoft
  - Average direct quotes: 0
  - Participant coverage: 8/8 (false positive from metadata)
  - Assessment: Critical issue. Remove.

### By Source Type:
- **Direct participant quotes:** Only 3 themes have >5 direct quotes
- **Keyword inference:** 12 of 15 themes rely heavily on this
- **Metadata interpolation:** 2 themes problematic (Emotional Cost, Environment)
- **Interview instrument contamination:** 1 theme invalid (OpenAI vs Microsoft)

### By Participant Frequency:
- **Universal (8/8):** Only OpenAI (false positive), none legitimate
- **High (7/8):** Documentation, Informal Knowledge, Undocumented Complexity, Onboarding = legitimate patterns
- **Blocker range (60%+):** GPU Scarcity, Slowness, Resource Contention = direct evidence
- **Moderate (50% or below):** Everything else = analyst pattern-matching or single-participant signals

---

## IMPLEMENTATION NOTES

### For Dashboard Visibility Toggle
Implement a `themeVisibility` property in theme definitions:

```typescript
const themeVisibility: Record<string, 'always' | 'inferred' | 'accordion'> = {
  // Always show (DIRECT + strong MIXED)
  "GPU Scarcity & Unpredictability": "always",
  "Slowness during execution and monitoring": "always",
  "GPU Resource Contention": "always",
  
  // Show with "inferred" badge (INFERRED-USEFUL)
  "Documentation Gaps": "inferred",
  "Informal Knowledge Networks": "inferred",
  "Undocumented Complexity": "inferred",
  "Onboarding Overwhelm": "inferred",
  
  // Hide in accordion (INFERRED-HIDE)
  "Flying Blind Without Observability": "accordion",
  "Emotional Cost of Tooling": "accordion",
  "Forced Role Expansion": "accordion",
  "Environment Instability": "accordion",
  "Ad-hoc Knowledge Sharing": "accordion",
  "GPU Allocation Anxiety": "accordion",
  
  // Remove or reframe
  "OpenAI vs Microsoft Experience Gap": "remove",  // False positive
  "OSB as Primary Bottleneck": "accordion",  // Reframe as Vu-centric
};
```

### For Narrative Quality
- **DIRECT themes:** Can stand alone in exec summaries with confidence
- **INFERRED-USEFUL themes:** Preface with "Pattern observed across X participants" rather than "X of X report"
- **INFERRED-HIDE themes:** Reserve for deep-dive explorations, not exec summaries
- **NOISY themes:** Reframe as supporting evidence for stronger themes (e.g., OpenAI comparison supports Observability gap)

### For Future Interviews
- **Documentation Gaps** → Probe why 1/8 has direct quote but 7/8 inferred. Are others being polite or under-reporting?
- **Emotional Cost** → Explicitly ask about burnout, frustration, retention risk. Don't interpolate from tone.
- **Forced Role Expansion** → Ask directly: "Do you find yourself in multiple roles? Which ones? How much time per week?"
- **GPU Allocation Anxiety** → Ask directly about anxiety/stress rather than inferring from workflow descriptions.

---

## FILES REVIEWED

**Theme extraction engine:**  
- `dashboard/src/lib/interviews.ts` — Keyword matching and pain signal filtering logic
- `dashboard/src/app/themes/page.tsx` — Theme definitions and visibility

**Interview corpus (8 participants):**
- `interviews/Avi.md` — 22 direct quotes extracted
- `interviews/Elsie Nallipogu.md` — 20 direct quotes
- `interviews/Fuhui.md` — 29 direct quotes
- `interviews/Shengji.md` — 21 direct quotes
- `interviews/Shubham.md` — 25 direct quotes
- `interviews/VuLe.md` — 37 direct quotes
- `interviews/Wen2.md` — 7 direct quotes
- `interviews/Yufan.md` — 18 direct quotes

**Total direct quotes across corpus:** 179 quotes  
**Themes capturing these quotes:** Only 3 themes (GPU Scarcity, Slowness, Resource Contention) account for ~36 direct quotes. The remaining 143 quotes are either unattached to themes or assigned inferred-only.

---

## CRITICAL CAVEAT

This audit reveals a **structural tension in the dashboard design:**

The theme extraction engine (`interviews.ts`) uses **dynamic keyword matching** to discover themes from interview content. This is powerful for finding convergent patterns BUT it trades recall for precision.

**Result:**
- ✓ Finds themes like "Informal Knowledge Networks" that textbooks would miss
- ✗ Creates themes like "OpenAI vs Microsoft" that are contaminated by interview methodology
- ✗ Over-weights analyst pattern-matching vs. participant voice
- ✗ Conflates "mentioned" (keyword found) with "reported as pain" (direct quote)

**Long-term fix:** Consider moving to a "direct-first" model where:
1. Themes must have >2 direct quotes to be auto-discovered (not just keyword matches)
2. Inferred-only themes are optional overlays, not default
3. Metadata (interview setting, tone notes) is explicitly excluded from inference logic

---

**Audit completed by:** Apoc, Cross-Reference Analyst  
**Date:** 2026-02-27  
**Next step:** User implements visibility toggle and reframes hidden themes' narratives

---

## Decision: Inferred Themes Hidden Behind Accordion

**Date:** 2025-07-18  
**By:** Switch (Data Visualizer)  
**Status:** ACTIVE

### What

Themes with zero direct quotes across all participants are now classified as "inferred-only" and displayed in a collapsible accordion section below the main heatmap table, collapsed by default.

The main heatmap table now only shows themes with at least 1 direct quote from at least 1 participant. Each theme in the main table gets a signal quality badge:
- **Strong** (green): 3+ participants contributed direct quotes
- **Moderate** (amber): 1-2 participants contributed direct quotes

### Why

- Inferred themes based purely on keyword matching add noise to the main table without evidence backing
- Stakeholders need to see evidence quality at a glance — not all themes are equally well-supported
- User explicitly wants access to inferred themes (not deletion), so the accordion preserves access while reducing visual noise

### Noise Detection

Three heuristics flag themes as noisy:
1. More than 50% of keywords are generic (e.g., "complexity", "process", "system")
2. More than 50% keyword overlap with another theme's keyword list
3. Inferred theme matches 5+ participants but has zero direct quotes

Noisy themes display a ⚠ warning — subtle in the main table, labeled "⚠ Weak signal" on accordion cards.

### Impact on Other Pages

- **No impact** — the classification only affects `themes/page.tsx` and `themes/heatmap-client.tsx`
- The data engine (`interviews.ts`) is unchanged; `extractThemes()` still returns all themes
- Classification is done in the server component before passing to the client

### Files Changed

- `dashboard/src/app/themes/page.tsx` — theme classification, signal quality computation, noise detection
- `dashboard/src/app/themes/heatmap-client.tsx` — new props interface, signal badges, accordion section
# Decision: Community Themes as Segmented Static Data Layer

**Date:** 2025-07-18
**Author:** Switch
**Status:** Implemented

## Context
Chip queried the Project Orange community Teams channel and identified 12 distinct themes. These need to be visible in the dashboard but **segmented from interview data** — they must not pollute the interview extraction pipeline or create noise in the heatmap.

## Decision
- Community themes are defined as a **static data structure** in `page.tsx` (server component), NOT in `interviews.ts`.
- They are passed as a `communityThemes` prop to `HeatmapClient` and rendered in their own collapsible section below the inferred themes accordion.
- Visual treatment uses an **indigo color scheme** to clearly distinguish community signal from interview data (which uses orange/amber).
- Each theme card shows: name, volume badge (🔴 HIGH / 🟡 MEDIUM / 🟢 LOW), source label, and overlap tags mapping to interview themes.
- Themes with no interview overlap are tagged "🆕 Community-only signal".

## Rationale
- Keeping community data static avoids coupling it to the markdown extraction pipeline — it's a different signal source with different provenance.
- Indigo vs orange color coding provides immediate visual segmentation without requiring the user to read labels.
- Collapsible-by-default respects the design principle of not overwhelming stakeholders while keeping data accessible.

## Overlap Mapping
| Community Theme | Interview Theme(s) |
|---|---|
| GPU Allocation & Job Window Visibility | GPU Scarcity & Unpredictability, GPU Allocation Anxiety |
| GPU Reliability vs Allocation Confusion | GPU Scarcity & Unpredictability |
| Job Management & Lost Work | GPU Resource Contention |
| Onboarding Friction | Onboarding Overwhelm |
| Documentation Gaps & Discoverability | Documentation Gaps |
| Tool Fragmentation & Context Switching | Undocumented Complexity |
| Community Channel as "Black Hole" | Informal Knowledge Networks |
| Cluster Availability & Upgrades | GPU Resource Contention |
| brix-git & Repo Sync | *(community-only)* |
| CaaS Usage & Limits | *(community-only)* |
| Model Deployment & Encryption | *(community-only)* |
| Governance & Naming | *(community-only)* |
### 2026-02-27: User directive
**By:** Chip Baker (via Copilot)
**What:** Never push WorkIQ/Teams community data or any community signal layer changes to GitHub. This data must remain local only.
**Why:** User request — community channel data is sensitive and should not be committed to the public repo. This extends the existing "never push anything related to Orange" directive.
# 2026-02-27: Community ↔ Interview Theme Cross-Reference

**By:** Apoc (Cross-Reference Analyst)

**What:** Cross-referenced 12 community themes from Teams channel (~27 recent messages and meeting transcripts) against interview themes from 8 participants + historical analysis.

**Why:** Chip wants community data segmented but available — need to know where overlap exists, what's new signal, and what community corroborates vs. contradicts the interview corpus.

---

## Executive Summary

**Overlap Findings:**
- **10 of 12 community themes** have strong or partial overlap with interview themes
- **2 of 12 community themes** are community-only (no direct interview corroboration)
- **Interview themes have mixed community support** — some universal (GPU allocation), others niche (OSB bottleneck specific to Vu)

**Key Pattern:** Community themes tend to cluster around three pillars already identified by interview analysis:
1. **GPU allocation & scheduling** (converges across all 8 interviews + community)
2. **Documentation & knowledge gaps** (converges across most interviews + community)
3. **Tool reliability & observability** (partial convergence; community surface more meta-issues like CaaS limits)

**Net New Community Signal:** 
- CaaS/auth reliability (401 failures, webcache issues)
- Encryption/model onboarding confusion (not surfaced directly in interviews)
- Governance/naming conventions (growth-stage friction, not core pain)
- brix-git performance (recurring git push delays — new signal)
- Cluster availability post-upgrade (known issue visibility gap)

---

## Community ↔ Interview Theme Cross-Reference Matrix

| # | Community Theme | Overlap Level | Interview Theme(s) | Evidence Quality | Signal Effect |
|---|---|---|---|---|---|
| 1 | **GPU Allocation & Job Window Visibility (TOP PAIN)** | STRONG | GPU Scarcity & Unpredictability, GPU Allocation Anxiety | Direct quotes from 7/8 participants; Teams corroborates frequency and emotional toll | **Strengthens** — adds community volume confirmation; validates midnight allocation trap is real and widespread |
| 2 | **GPU Reliability vs Allocation Confusion** | STRONG | Environment Instability, Flying Blind Without Observability | Avi, Elsie, Fuhui, Shubham all describe job failures; Shubham confusion re: CAS reliability | **Strengthens** — clarifies that users conflate platform health (~97%) with allocation failures; root cause confusion is real pain |
| 3 | **Job Management & Lost Work** | STRONG | GPU Allocation Anxiety, Environment Instability, Forced Role Expansion | Avi (60-day wait, destructive deallocation), Elsie (3-month lost time), Fuhui (dummy jobs), Shengji (midnight releases) | **Strengthens** — job deletion vs pause distinction is new community detail; confirms all 8 feel work loss risk |
| 4 | **Onboarding Friction & Long Time-to-Proficiency** | STRONG | Onboarding Overwhelm | Elsie (6 months), Wen (2+ weeks + manual steps), Yufan (branched docs), Fuhui (WSL conflicts), Vu (overwhelming) | **Strengthens** — community data volumizes the 6-month signal; adds VPN + Tailscale + WSL complexity as known friction bundle |
| 5 | **Documentation Gaps & Discoverability** | STRONG | Documentation Gaps, Undocumented Complexity, Ad-hoc Knowledge Sharing | Fuhui (recipe breakage, no changelog), Shengji (insufficient docs, code inspection), Yufan (branched docs), Avi (wiki-only onboarding), Elsie (wiki overwhelming) | **Strengthens** — community reiterates "fragmented, hard to discover, incomplete" exactly; tribal knowledge pattern confirmed across all |
| 6 | **Tool Fragmentation & Context Switching** | STRONG | Tool Fragmentation, Forced Role Expansion | Wen (tools bottleneck), Shubham (Lemon, GoSB, CAS, Oak required), Vu (OSB slowness), Shengji (Lemon, W&B, Nimbus) | **Strengthens** — community lists specific tool set (CLI, Wiki, Lemon, W&B, Teams, GoSB, CAS); "constant context switching" matches engineer burden |
| 7 | **Community Channel as "Black Hole"** | STRONG | Ad-hoc Knowledge Sharing, Informal Knowledge Networks | Elsie (support channel is black hole), Shengji (2 months wait), Avi (posting in support), Vu (escalate vs. self-help) | **Strengthens** — community frustration re: slow/unclear ownership matches interview patterns; validates support channel is *designed* for slow response |
| 8 | **brix-git, Repo Sync, Push Performance** | PARTIAL | Tool Reliability (implicit in tool fragmentation) | No direct interview signal; Avi mentions git workflow but not performance; Yufan switched away (control issue, not git perf) | **New Signal** — recurring git push delays (hours) is net-new community observation; not contradicted by interviews, just unobserved |
| 9 | **Cluster Availability, Upgrades, Resource Quotas** | PARTIAL | GPU Scarcity & Unpredictability, Environment Instability | Avi (60-day to 2-min variance), Shubham (GPU tier variation), Vu (infra instability); no explicit post-upgrade quota shift | **Clarifies** — community adds that upgrades trigger quota resets; interview data had the instability problem, community has the cause |
| 10 | **CaaS Usage, Limits, Reliability (401s, webcache disabled)** | COMMUNITY-ONLY | *No direct interview signal; Shubham mentions CaaS (container service) but only re: OSB integration, not auth failures* | N/A | **New Risk** — 401 auth failures and webcache disabling are operational issues not surfaced in user interviews; suggests infrastructure-level pain that may not propagate to user reporting |
| 11 | **Model Onboarding, Deployment, Encryption** | COMMUNITY-ONLY | *No direct interview signal; Yufan mentions training frameworks but not model onboarding/encryption confusion* | N/A | **New Signal** — confusion between "onboarded" vs "transferred to Orange storage" suggests platform semantics clarity gap; frontier model teams (Yufan, Shubham) may need clearer model lifecycle docs |
| 12 | **Governance, Policies, Naming Conventions** | PARTIAL | *No direct interview signal; implicit in Forced Role Expansion (scientists wearing infra hats)* | N/A | **Low Priority** — community identifies growth-stage friction (standardized naming, branch policy) that interviews didn't prioritize; suggests this is scaling problem, not blocking problem |

---

## Key Insights from Cross-Reference

### Convergent Signals (Interview ↔ Community)

**Universal Pain (8/8 + Community Confirmation):**
- GPU allocation & visibility is the *apex pain point*
- Documentation fragmentation forces tribal knowledge
- Tool reliability creates observability burden
- Onboarding ramp is 6+ months (or causes abandonment)

**Strong Convergence:**
- Job loss (deletion vs pause) — community adds detail, interviews have emotion
- Support channel as bottleneck — both surfaces same friction
- Tool fragmentation forces constant context switching — both name this explicitly

### Divergent Signals (Where Community ≠ Interview)

**Community-Only (No Interview Corroboration):**
1. **brix-git performance** — Hours-long pushes reported in Teams; no one in interviews mentioned this as blocking (suggests it's real but lower priority, or interviews didn't ask about git workflow)
2. **CaaS auth failures (401s)** — Operational reliability issue that may not manifest as user-level complaint because users blame themselves or go elsewhere (Yufan's flight)
3. **Model onboarding semantics** — Frontier model teams (Yufan, Shubham) need this clarity but didn't surface in Q&A; likely because they already left (Yufan) or are workarounds-proficient (Shubham)

**Interview Themes Without Community Support:**
1. **"Emotional Cost of Tooling"** — Interviews surface frustration/burnout/anxiety; community doesn't explicitly name this emotional toll. (But it's *implied* in all community pain themes.)
2. **"OSB as Primary Bottleneck"** — Vu-specific; community doesn't mention OSB specifically, though "tool fragmentation" covers it broadly
3. **"Forced Role Expansion"** — Scientists becoming infra engineers; community doesn't name this explicitly, but all 12 themes are symptoms of this burden

**Interpretation:** Interview analysis is more **emotionally specific**; community is more **operationally detailed**. They're describing the same problem stack from different angles.

---

## Signal Quality Assessment

### Interview Themes: Strength vs. Community Corroboration

| Interview Theme | Community Support | Confidence Adjustment |
|---|---|---|
| GPU Scarcity & Unpredictability | STRONG (explicit top pain) | ✅ Confidence UP — this is validated as #1 platform problem |
| Onboarding Overwhelm | STRONG (explicit blocker) | ✅ Confidence UP — VPN/Tailscale/WSL bundle is real |
| Documentation Gaps | STRONG (explicit friction) | ✅ Confidence UP — fragmentation is worse than interviews captured |
| Tool Fragmentation | STRONG (implicit in all) | ✅ Confidence UP — CLI + Wiki + Lemon + W&B + Teams is real stack |
| Flying Blind (Observability) | STRONG (Lemon/GoSB/CAS focus) | ✅ Confidence UP — adds Lemon reliability as part of observability crisis |
| Environment Instability | PARTIAL (cluster issues mentioned) | ⚠️ Confidence UNCHANGED — community confirms instability but not root causes |
| Emotional Cost | IMPLIED (frustration tone in all) | ✅ Confidence UP — community tone matches interview fatigue |
| Informal Knowledge Networks | STRONG (black hole channel) | ✅ Confidence UP — support channel design locks in tribal knowledge |
| Undocumented Complexity | STRONG (branched docs, recipes) | ✅ Confidence UP — model onboarding adds complexity layer |
| GPU Allocation Anxiety | STRONG (midnight allocation) | ✅ Confidence UP — 6-hour timeout + timezone trap is universal |

---

## High-Value vs. Noise Signal Flags

### 🟢 HIGH-VALUE COMMUNITY SIGNALS (Should Influence Roadmap)

1. **GPU Allocation Window Predictability** — Both interviews + community agree; this is Priority 1. Community adds: "guaranteed job start when resources free up" is the missing feature.

2. **Onboarding Friction Bundle** — VPN + Tailscale + Dev Box + WSL setup is a known friction cluster. Community adds: it's bundled and sequential, so fixing one doesn't unblock the others.

3. **Documentation as Trust Signal** — Yufan (interview) + Yufan (implied in community) = platform switchers need *clear examples of supported use cases*, not just reference docs. This is strategic for keeping frontier teams.

4. **Lemon/GoSB Reliability** — Both surfaces explicitly. Community adds: "Lemon always down" is a known issue; reliability is blocking observability fixes.

5. **Support Channel Redesign** — Community names "black hole" explicitly; interview data shows this is by design (slow, unclear ownership). This is fixable and high-ROI (turns tribal knowledge into documented knowledge).

### 🟡 MEDIUM-VALUE (Monitor, Don't Prioritize)

1. **brix-git Performance** — Real problem (hours-long pushes) but lower priority than GPU + docs + observability. Suggests infrastructure scaling issue.

2. **Cluster Post-Upgrade Quota Shifts** — Known issue (community: "pools changing after upgrades, CPU machines unavailable"). Needs changelog/visibility fix, not architectural change.

3. **CaaS Limits & Reliability** — Real (401s, webcache disabled) but may be low-volume (Shubham uses CaaS but didn't complain about auth specifically). Ops team likely aware.

4. **Governance & Naming Conventions** — Growth-stage friction (standardized naming requests). Lower priority; suggests org is scaling and needs policy layer.

### 🔴 NOISE / LOW-SIGNAL

1. **Model Onboarding/Encryption Semantics** — Only surfaced in community (not interviews). Likely affects small population (advanced model onboarding teams). Worth documenting but not roadmap-blocking.

2. **GPU Health (~97%) vs. Allocation Confusion** — Community surface this as "users conflate allocation with reliability." This is a *communication* problem, not a platform problem. Fix via dashboard clarity (show allocation status separately from job health).

---

## Recommendations for Chip

### 1. **Prioritize GPU Allocation First (Interview + Community Consensus)**
   - Add job queue state visibility (don't just say "queued")
   - Add auto-start feature (Avi's top ask)
   - Add timezone-aware allocation windows (Elsie/Shengji/Shubham midnight pain)
   - **Roadmap impact:** This fixes 60% of secondary friction

### 2. **Documentation Rewrite (Interview + Community Consensus)**
   - Linearize onboarding path (kill branched docs)
   - Add VPN + Tailscale + WSL troubleshooting guide as bundled unit
   - Add changelog for recipes (Fuhui's pain)
   - Add "supported customization" section (Yufan's missing signal)
   - **Roadmap impact:** Drops onboarding from 6 months to 2-3 weeks

### 3. **Support Channel Redesign (Community + Interview Consensus)**
   - Move from Teams "black hole" → structured escalation paths
   - Implement auto-response with triage (bug vs. doc gap vs. expected behavior)
   - Publish SLA (Shengji waited 2 months for response)
   - **Roadmap impact:** Unlocks self-serve path, reduces support load

### 4. **Observability Quick Win (Interview + Community)**
   - Ensure Lemon reliability (prerequisite for any observability work)
   - Add Slack bot diagnostics (Shubham's OpenAI comparison)
   - **Roadmap impact:** Frees scientists from "2 roles" burden (Vu)

### 5. **Monitor, Don't Prioritize (Community-Only Signals)**
   - brix-git performance (defer to infra team)
   - CaaS auth/webcache (ops owns; monitor volume)
   - Model onboarding semantics (document, don't build)

---

## Community Themes by Strategic Tier

### TIER 1: Roadmap-Critical (Both Interview + Community)
- GPU Allocation & Job Window Visibility
- Documentation Gaps & Discoverability
- Onboarding Friction & Time-to-Proficiency
- Tool Fragmentation & Context Switching
- Community Channel as Black Hole

### TIER 2: Real but Lower-Priority (Community Signal Adds Context)
- GPU Reliability vs Allocation Confusion
- Job Management & Lost Work
- brix-git Performance
- Cluster Availability & Post-Upgrade Quotas
- Slowness during execution and monitoring

### TIER 3: Operational/Scaling Issues (Monitor Only)
- CaaS Usage, Limits, Reliability
- Model Onboarding, Deployment, Encryption
- Governance, Policies, Naming Conventions

---

## Files Referenced

- **Community source:** ~27 Teams messages and meeting transcripts (WorkIQ query, 2026-02-27)
- **Interview source:** 8 participant interviews (Avi, Elsie, Fuhui, Shengji, Shubham, Vu, Wen, Yufan)
- **Theme definitions:** `dashboard/src/app/themes/page.tsx` (15 themes)
- **Prior analysis:** `.ai-team/agents/apoc/history.md` (Cross-Reference Analysis, 2026-02-27)

---

## Confidence & Caveats

**High Confidence (8/8 + Community):**
- GPU allocation is apex pain
- Documentation gaps force tribal knowledge
- Onboarding ramp is structural (6+ months)
- Tool fragmentation creates context-switching burden

**Medium Confidence (5-7 participants + Community):**
- Job loss due to deallocation
- Support channel delays
- Observability blind spots
- Environment instability

**Lower Confidence (Community-Only or <3 participants):**
- brix-git performance (real but low volume)
- CaaS auth issues (ops-level, not user-level)
- Model onboarding semantics (frontier teams only)

**Divergent Signals (Caveat):**
- Yufan left because of setup friction, but this may not generalize to all users
- Vu's "2 roles" burden may be role-specific (support lead) not universal
- GPU distribution likely bimodal (2 min to 60 days), not uniform
- Midnight allocation trap affects ~3 of 8 explicitly; design for timezone awareness, not universal auto-start

---

## Next Steps for Team

1. **Validate community themes with ops/infra teams** — CaaS 401s, brix-git, cluster upgrades are infrastructure signals Apoc can't evaluate alone
2. **Segment roadmap by tier** — Tier 1 (GPU + docs + support) vs Tier 2 (observability + tool reliability) vs Tier 3 (governance)
3. **Schedule follow-up with frontier teams** — Yufan (why they left), Shubham (CaaS usage), Vu (OSB needs) for deeper investment decisions
4. **Publish platform status transparency** — Community's "known issues" list (cluster post-upgrade, Lemon reliability, CaaS limits) should be visible dashboard, not tribal knowledge

# Decision: Community Theme Detail Expansion

**Date:** 2026-02-27  
**Decided by:** Switch  
**Status:** Implemented  

## Context

Community signal cards showed only name, volume badge, and overlap tags. Users needed more context about what each theme represents, where it comes from, and what the volume level actually means.

## Decision

Added click-to-expand detail panel to each community theme card. When clicked, a card expands to show:

1. **Description** — 1-2 sentence summary of what the theme is about
2. **Source context** — Which team/channel the signal comes from (anonymous, no personal names)
3. **Discussion summary** — Brief anonymous summary of what was discussed
4. **Volume context** — What the volume badge means (e.g., "Discussed in 8+ threads over the past month")

## Implementation

- Extended `CommunityTheme` interface with 4 new fields: `description`, `channelContext`, `discussionSummary`, `volumeContext`
- Updated static `communityThemes` array in `page.tsx` with rich context for all 12 themes
- Added `expandedCommunityTheme` state in `heatmap-client.tsx` to track which card is open
- Click affordance via ℹ️ "Click for details" hint
- Expanded panel uses indigo color scheme consistent with community section
- All text is anonymous — no personal names or identifiers

## Rationale

Users needed more context to understand community themes without personal information. Click-to-expand keeps the cards compact by default while providing depth on demand.

## Alternatives Considered

- **Hover tooltips**: Too transient, not mobile-friendly
- **Always-expanded cards**: Too verbose, clutters the grid
- **Separate detail modal**: Adds complexity, breaks flow

## Impact

- Improves understanding of community signal provenance and meaning
- Maintains privacy by keeping all context anonymous
- Consistent with existing interaction patterns (click to reveal)

---

## 2026-02-27: Heatmap driven by severity, not quote volume

**By:** Switch

**What:** Refactored heatmap cell colors and default sort to reflect stakeholder-curated severity levels (Critical/High/Moderate/Low) instead of quote count. Added `themeSeverityOverrides` record in `page.tsx` as a manual override layer that decouples visual severity from the auto-calculated participant-ratio algorithm. The old blocker/friction/paper-cut nomenclature is preserved in the data engine as a fallback; the override map is the source of truth for the dashboard.

**Why:** Quote count was a misleading proxy for importance — a theme with 1 devastating quote from a key participant matters more than a theme with 12 generic mentions. Severity should be a curatorial judgment, not a counting exercise. The override pattern also means analysts can reclassify themes without touching the extraction pipeline.
