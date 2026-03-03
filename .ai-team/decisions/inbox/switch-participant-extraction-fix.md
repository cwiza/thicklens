# Decision: Strict Metadata-Only Participant Extraction

**Date:** 2026-03-03
**Author:** Switch (Data Visualizer)
**Status:** IMPLEMENTED

## Problem
Heatmap displayed a spurious column called "described" that didn't correspond to any real interview participant. Investigation revealed participant names were being extracted from prose text instead of metadata fields.

## Root Cause
The `extractParticipant()` function in `dashboard/src/lib/interviews.ts` used overly permissive regex patterns:
- `/Interviewee[:\s]*\**\s*([A-Z]...)/i` matched "The interviewee walked through end-to-end..." from prose
- `/Participant\s*\**[:\s]*(?!Role)([A-Z]...)/i` matched "The participant describes their role..." from response summaries
- Both allowed zero colons via `[:\s]*`, causing matches on non-metadata text

This resulted in participant names like:
- "walked through end" (from Avi.md)
- "described their end" (from Shengji.md)
- "described moving off Orange to" (from Yufan.md)

When displayed in the heatmap, `p.split(" ")[0]` showed "described" as a column header.

## Solution
Rewrote extraction to match ONLY markdown metadata fields with exact format requirements:

```typescript
// Format: - **Participant Name:** Value
const participantNameMeta = content.match(/-\s*\*\*Participant\s+Name:\*\*\s*(.+)/i);

// Format: - **Interviewee:** Value  
const intervieweeMeta = content.match(/-\s*\*\*Interviewee:\*\*\s*(.+)/i);

// Format: - **Interview ID:** Value
const idMatch = content.match(/-\s*\*\*Interview\s+ID:\*\*\s*(.+)/i);
```

**Key constraints:**
1. Must start with `- **` (markdown metadata list item with bold)
2. Colon must be INSIDE bold markers: `**Name:**` not `**Name**:`
3. Extraction priority: Participant Name → Interviewee → Interview ID → Title parens → Filename fallback

## Impact
- Heatmap now correctly displays 9 participant columns: Avi Arora, Elsie Nallipogu, Fuhui Fang, Shengjie Ma, Shubham Tripathi, Vu Le, Wen Xiao, Yufan Huang, teamschat 210
- No spurious "described" or other prose-derived columns
- All participants extracted from proper metadata fields
- Build passes cleanly (25/25 pages generated)

## Files Changed
- `dashboard/src/lib/interviews.ts` — Rewrote `extractParticipant()` function

## Lessons
- **Never use `[:\s]*` in metadata extraction** — it matches zero colons, allowing prose matches
- **Markdown format matters** — Interview files use `**Field:** Value`, not `**Field**: Value`
- **Test extraction early** — Prose text often contains similar patterns to metadata
- **Prefer specific over general** — Match the full markdown structure, not just field names
