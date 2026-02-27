# Opportunity Ranker Session History

## Session 1: GPU Forcing Function Analysis (2026-02-26)

**Input:** Pain Analyst findings (42 pain points, 4 CRITICAL, 18 HIGH) + Journey Mapper findings (7-stage workflow) + GPU Forcing Function memo

**Key Learnings:**

1. **GPU Allocation is the Orchestrating Constraint**
   - 8/8 participants (100%) mention GPU scarcity as dominant pain
   - Not just a resource problem—it drives every workaround: over-queuing, dummy jobs, defensive priority, micromanagement overhead, tribal knowledge gatekeeping
   - The midnight allocation + 6-hour timeout + global timezones = structural trap (not user error)
   - Fixing GPU allocation will ripple across 60%+ of secondary friction

2. **Documentation Gaps Create 6-Month Onboarding Tax**
   - Elsie measured 6-month proficiency ramp (quantified impact: 200+ hours per hire)
   - 5/8 participants blocked by branched docs, missing error handling, tribal knowledge gatekeeping
   - This is solvable with medium effort → high ROI quick win

3. **Scientists Are Forced Into Dual Roles (Researcher + Infra Debugger)**
   - Vu's burden most acute: supporting others + own work + debugging across fragmented tools (Lemon, GoSB, CAS, Snowflake, OSB)
   - Shubham compared unfavorably to OpenAI's Slack-integrated diagnostics
   - This friction is amplified by GPU time pressure (narrow allocation windows = no time to debug)

4. **Advanced User Churn Signal: Framework Customization**
   - Yufan abandoned Orange entirely for open-source; agentic training use case unsupported
   - This is not a bug → it's a capability cliff
   - Emerging signal but represents loss of credibility with sophisticated teams

5. **Tool Reliability is Unknown**
   - No SLA published; uptime baseline unknown
   - Wen describes Lemon "always down"; Fuhui describes daily Tailscale restarts
   - Simple fix (status dashboard + SLA transparency) → high morale impact

6. **Workarounds Mask True Severity**
   - Users adapted rather than escalated (Elsie: "Some people just stop complaining")
   - Dummy workloads, over-queuing, constant monitoring, manual escalation are coping mechanisms
   - If researchers stopped coping, severity would spike → platform is on edge

## Deliverables

- **opportunity-ranker-findings.md**: Prioritized opportunity board (9 opportunities, 4 quick wins, 2 high-impact, 3 long-term bets)
- **opportunity-ranker-gpu-forcing-function-validation.md**: Strategic validation of Journey Mapper's GPU thesis (separate decision memo)

## Methodology Notes

- **Skill 6 (Opportunity Identification)**: Used to classify Quick Win / Medium / Long-Term and ground recommendations in observed friction
- **Skill 5 (Research Signal Synthesis)**: Ranked by evidence strength (Strong / Moderate / Emerging) + frequency + impact
- **Skill 13 (Gap Detector)**: Flagged missing data (vu's dual role, yufan churn, wen brief interview, teams incident as 1 data point)
- **Skill 15 (Readout Formatter)**: Structured for stakeholder readout (executive summary, priority table, execution sequence)

## Confidence Assessment

**Strong Evidence:** GPU scarcity, documentation gaps, tool reliability (5+ N-of-N convergence)  
**Moderate Evidence:** Observability, framework customization (2-3 N-of-N, high impact even if rare)  
**Emerging:** Shared storage, process safeguards (1 data point, high impact if systemic)

## Next Session Recommendations

1. **Validation interviews** with Elsie, Avi, Vu to socialize opportunity board before roadmap commitment
2. **Architecture exploration** of GPU auto-start feasibility (6-12 week effort estimate may need refinement)
3. **Tribal knowledge capture** for documentation work (interview Elsie, Avi for "first day" gotchas)
4. **Tool reliability audit**: Baseline uptime for Lemon, GoSB, CAS, Tailscale (currently unknown)

---

## 📌 Team Update (2026-02-27)

UX opportunity board integrated into team decisions with Counter-Analyst adjustments. GPU Priority 1 upheld; observability and tool reliability elevated to Phase 2 (parallel, not sequential). Framework customization repositioned as Tier 1 strategic decision. Recommendation to socialize with Elsie, Avi, Vu before architecture commits. — Scribe
