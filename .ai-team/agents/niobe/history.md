# History — Niobe

## Project Context
- **Project:** ThickLens — UX Research Command Center
- **Owner:** Chip Baker
- **Stack:** Next.js dashboard with Tailwind CSS, static export
- **Description:** Dashboard visualizing qualitative UX research data from interview summaries
- **Dashboard pages:** Overview, Interviews, Theme Heatmap, Evidence Explorer, Hypotheses, Opportunities, UX Insights, Presentation, Slide Scripts, Design Ideas, Guides
- **Key files:** `dashboard/src/app/layout.tsx` (nav), `dashboard/src/app/*/page.tsx` (pages)

## Learnings

### 2025-01-07: First Dashboard Audit — Baseline Established

**Task:** Comprehensive UX audit of 11 dashboard pages (Overview, Interviews, Themes, Evidence, Hypotheses, Opportunities, UX Insights, Presentation, Slide Scripts, Design Ideas, Guides)

**Key Findings:**
- **Overall quality:** Strong consistency across most pages. Core patterns (page headers, card styling, quote blocks, badges) are well-established.
- **Primary issues:** Minor inconsistencies in heading sizes, one broken page (Presentation Script), accessibility gaps (missing focus styles, ARIA attributes), and a few color deviations (blue backgrounds on UX Insights).
- **Severity breakdown:** 1 critical (broken page), 7 medium (consistency/semantic), 12 low (polish/a11y gaps)

**Established Conventions:**
1. **Typography scale:** H1 = text-2xl font-bold, H2 = text-lg font-semibold, H3 = text-xs uppercase, body = text-sm
2. **Orange accent color** for primary actions, active states, and highlights
3. **Severity colors:** Red (critical), Orange (high), Yellow (moderate), Gray (low)
4. **Card pattern:** White bg + gray-200 border → hover to orange-300 border + shadow-md
5. **Quote blocks:** Orange left border (border-l-2 border-orange-400), italic text, small attribution
6. **Filter chips:** Rounded-full, px-3 py-1.5, gray-100 inactive / orange-500 active
7. **Badges:** Small type labels use px-1.5 py-0.5 text-[10px], Teams = purple, Interview = orange
8. **Spacing:** mb-8 after page description, space-y-6 for sections, gap-4 or gap-6 for card grids
9. **Slideout panels:** Fixed right (w-[420px]), white bg, border-left, backdrop overlay
10. **Tables:** White bg, rounded-lg, gray-50 header row, gray-100 borders for body rows

**Accessibility Gaps Identified:**
- Most interactive elements lack focus styles (need `focus:ring-2 focus:ring-orange-500`)
- Toggle buttons lack `aria-expanded` and `aria-controls`
- Some hover states have no keyboard-accessible equivalent
- Color contrast is generally good but not systematically verified

**Anti-Patterns to Avoid:**
- Don't use text-3xl for H1 (breaks consistency)
- Don't embed large emojis in semantic tags like `<h1>`
- Don't use blue backgrounds for content sections (orange or gray only)
- Don't mix badge sizing (type badges vs filter chips have different sizes)

**Action Taken:**
- Documented conventions in `.ai-team/decisions/inbox/niobe-dashboard-conventions.md`
- Categorized all findings by severity (critical → medium → low)
- Identified reusable patterns for future agents to follow

**Next Steps:**
- Fix critical issue: Presentation Script page appears broken/empty
- Standardize H1 styling across Guides page (remove text-3xl + emoji inside tag)
- Add focus styles to interactive elements across dashboard
- Change UX Insights recommendation section from blue to gray/orange background

