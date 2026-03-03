# Decision: Community Signal Refresh Strategy

**Date:** 2026-03-03  
**Decided by:** Switch  
**Context:** Fresh WorkIQ query of Project Orange community Teams channel (last ~2 months)

## What Changed

Replaced 12 stale community themes with 11 fresh themes from WorkIQ data in `dashboard/src/app/themes/page.tsx`.

## Key Strategic Shifts

### 1. GPU Issues Now Three Distinct Signals
- **Old:** Single "GPU Allocation & Job Window Visibility" theme
- **New:** 
  - GPU Priority Management Tool Broken (BuildCLI client outdated, HIGH volume)
  - Unexpected Resource Exhaustion (CPU limits surprise researchers, LOW volume)
  - (General GPU allocation covered by interview themes)

**Rationale:** WorkIQ showed distinct failure modes — tooling failures vs resource exhaustion vs allocation unpredictability. Each requires different remediation.

### 2. Onboarding Split Into Access + Role Issues
- **Old:** Single "Onboarding Friction" theme
- **New:**
  - Access Propagation Delays (IdentitySync, HIGH volume)
  - Role Assignment Confusion (Reader vs User, MEDIUM volume)

**Rationale:** Access approval ≠ access granted. IdentitySync delays are invisible blocker. Role assignment failures are separate issue with different root cause.

### 3. Environment Confusion Now 4-Way (Was 2-Way)
- **Old:** Implied CLI vs web binary
- **New:** BuildCLI vs CloudDev vs WSL vs VS Code — each with different auth, capabilities, persistence

**Rationale:** WorkIQ revealed 4 competing environment paths. Researchers unsure which is canonical. No official guidance.

### 4. CloudDev Elevated to "Workaround as Product"
- **Old:** CloudDev mentioned as alternative environment
- **New:** CloudDev as Universal Workaround — recommended for every issue type regardless of appropriateness

**Rationale:** Pattern emerged where CloudDev is escape hatch for broken CLI workflows, access issues, GPU priority failures. Workaround becoming the product is its own signal.

### 5. Documentation Reframed as "Actively Misleading"
- **Old:** "Documentation Gaps & Discoverability"
- **New:** "Documentation Actively Misleading" — docs outdated, following instructions leads to failures

**Rationale:** Not just gaps — docs are wrong due to fast-moving platform changes. "Followed the doc, still broken" is common pattern.

### 6. Platform Reliability Now Standalone Theme
- **Old:** Reliability issues scattered across GPU and environment themes
- **New:** "Platform Reliability & Infra Instability" — RepoSync loops, CloudDev hangs, LogCollector crashes, cluster health failures

**Rationale:** Reliability failures are distinct from resource contention or environment confusion. Worthy of standalone signal.

### 7. Tribal Knowledge Elevated to Cross-Cutting Pattern
- **Old:** "Ad-hoc Knowledge Sharing" (interview theme) + "Community Channel as Black Hole" (LOW volume)
- **New:** "Tribal Knowledge Over Docs" — Teams channel as de facto support, docs, escalation path (HIGH volume, cross-cutting)

**Rationale:** Not just knowledge sharing — Teams channel IS the documentation. High cognitive load for researchers forced into infra debugging.

## Volume Calibration

- **HIGH:** 6+ distinct threads over 2 months
- **MEDIUM:** 3-5 distinct threads
- **LOW:** 1-2 distinct threads

More precise than prior "mentioned multiple times" language.

## Sanitization Mapping

- `brix` → `BuildCLI`
- `brix-git` → `RepoSync`
- `devbox` → `CloudDev`
- `CoreIdentity` → `IdentitySync`
- `Fluent Bit` → `LogCollector`
- `cresco-penny` → `access-group`

## Implications for Other Agents

- **Apoc (Counter-Analyst):** New priority management tool signal may warrant dedicated recommendation. IdentitySync delays could be quick win if fixable.
- **Journey Mapper:** Environment confusion (4-way) and CloudDev-as-workaround patterns may inform journey map fragmentation.
- **Mouse (Analyst):** Tribal knowledge pattern reinforces interview findings. Consider highlighting Teams channel dependency in next exec summary.

## What We Learned

- WorkIQ data more granular than prior snapshot — specific failure modes vs broad categories
- Community themes should track distinct failure modes, not generic categories
- Volume levels based on thread counts more defensible than qualitative "multiple mentions"
- Platform reliability worthy of standalone theme when failures span multiple subsystems
- Sanitization must cover new tool names discovered in WorkIQ data

## Files Modified

- `dashboard/src/app/themes/page.tsx` (lines 41, 53-174)
