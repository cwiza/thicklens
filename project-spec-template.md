# Project Spec & Definition of Done
### Discovery / 0-to-1 Template — Sr. UX Designer

---

## 1. Project Context

**Project name:**
**Date started:**
**My role on this project:**
**Stage:** [ ] Day 1 / Discovery  [ ] Mid  [ ] Late

**Problem statement (1–2 sentences):**
> What are we trying to figure out or build, and for whom?

**What success looks like at the end of this phase:**
> What does leadership or the team need to be able to decide or do next?

---

## 2. Constraints & Knowns

**Design system status:**
> [ ] Full token access  [ ] Partial (list what I have below)  [ ] Defining from scratch

**Known tokens / variables:**
| Token type | Value or source | Status |
|---|---|---|
| Color | | Known / TBD |
| Typography | | Known / TBD |
| Spacing | | Known / TBD |
| Border radius | | Known / TBD |
| Other | | Known / TBD |

**Accessibility standard in effect:**
> [ ] WCAG AA  [ ] WCAG AAA  [ ] Not yet defined  [ ] Other: ___

**Repo / file location:**

**Who I'm handing off to (or who picks this up next):**

---

## 3. What I'm Building This Phase

List the components, screens, or artifacts I expect to produce:

| Artifact | Purpose | AI-generated? | States needed |
|---|---|---|---|
| | | Y / N | default, empty, error, loading |
| | | Y / N | |
| | | Y / N | |

---

## 4. AI Usage Log

Track what was generated vs. designed so handoff reviewers know where to scrutinize.

| Component / section | Tool used | What AI produced | What I changed | Notes |
|---|---|---|---|---|
| | | | | |
| | | | | |

---

## 5. Security Check

Run this before committing or handing off — especially for AI-generated code or components. AI output looks complete, which means security gaps hide in plain sight.

**Project data type(s) in play this phase:**
> [ ] Public / no auth  [ ] User auth / login  [ ] PII / personal data  [ ] Internal / admin

---

### Data Exposure
- [ ] No PII or sensitive data visible in the UI that shouldn't be (check labels, placeholder text, error messages, and URL params)
- [ ] Error messages don't expose system internals, stack traces, or field names that reveal data structure
- [ ] AI-generated mock data doesn't contain real names, emails, phone numbers, or realistic-looking credentials

### Forms & Input
- [ ] All form inputs have validation defined — not assumed ("the backend will handle it" is not a plan at spec stage)
- [ ] Password fields use correct input type and don't expose value
- [ ] No autofill on sensitive fields that shouldn't retain data (SSN, card numbers, etc.)
- [ ] Submission states are designed: what happens on success, failure, and timeout — not just the happy path

### Auth & Access
- [ ] If the flow includes auth, error states don't confirm whether a username or email exists (generic "invalid credentials" pattern)
- [ ] Role-based access assumptions are called out explicitly — don't assume who can see what
- [ ] Admin or internal views are clearly scoped and not accidentally accessible from public flows

### AI-Generated Code Specifics
- [ ] No hardcoded API keys, tokens, or credentials anywhere in generated code — search for `key`, `token`, `secret`, `password`, `Bearer` before committing
- [ ] No `console.log` statements printing sensitive data left in generated output
- [ ] Dependencies or packages suggested by AI are checked — AI sometimes references outdated or deprecated packages with known vulnerabilities
- [ ] Any AI-generated authentication logic has been reviewed by a developer — do not ship auth flows based solely on AI output

### Flags for Handoff
- [ ] Any security assumption made during this phase is documented and handed off explicitly — not implied
- [ ] Areas where security requirements are still undefined are called out (don't let them travel silently into the next phase)

---

## 6. Definition of Done

Work through this before calling something ready to hand off or commit.

### Visual & Spec Fidelity
- [ ] Component matches spec intent (not just "close enough visually")
- [ ] No hardcoded colors or spacing — all values trace to known tokens or are flagged as TBD
- [ ] Reviewed at required breakpoints (or flagged if not applicable this phase)

### Accessibility
- [ ] Color contrast checked (don't assume the AI passed your standard)
- [ ] Interactive elements are keyboard navigable (or flagged for later phase)
- [ ] Labels, roles, alt text are present and meaningful — not placeholder values

### Design System Fit
- [ ] Used existing patterns before creating new ones
- [ ] Naming is consistent with the project or system conventions
- [ ] No accidental duplicate components created

### States
- [ ] Default state designed
- [ ] Empty state addressed (or explicitly deferred — note why)
- [ ] Error state addressed (or explicitly deferred)
- [ ] Loading state addressed (or explicitly deferred)

### Handoff Readiness
- [ ] AI-generated copy has been reviewed — no lorem ipsum or AI placeholder text shipping
- [ ] Layer / file structure is clean enough that someone else can navigate it
- [ ] AI usage log (Section 4) is filled in
- [ ] Outstanding unknowns are called out explicitly — not buried or implied

---

## 7. Handoff Note

*Fill this out when the phase ends. Drop it in the repo README or Figma cover page.*

**What this phase produced:**

**Key decisions made and why:**

**What's still unknown or deferred:**

**What the next phase needs to resolve:**

**AI tools used:** (list tools — e.g. Claude, v0, Figma Make, Cursor)
