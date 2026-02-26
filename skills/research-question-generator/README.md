# Customer Conversation Question Generator (Skill)

This skill helps **PMs and designers** create concise, unbiased questions for customer interviews/conversations.

It is designed for:
- Customer discovery calls
- Workflow understanding conversations
- Executive / time-crunched interviews
- Feature feedback conversations (without leading participants)

It is **not** designed for:
- Formal research protocols
- Engineering specs/requirements
- Surveys / quantitative research

---

## Skill location

Main skill:
- `skills/research-question-generator/SKILL.md`

Supporting references:
- `skills/research-question-generator/resources/question-corpus.md`
- `skills/research-question-generator/resources/good-vs-bad-patterns.md`
- `skills/research-question-generator/resources/intake-questions.md`

---

## How to use (copy/paste)

Open Copilot Chat (VS Code or GitHub) and paste:

> Please use the skill instructions from `skills/research-question-generator/SKILL.md`.  
> Start by asking me the **5 intake questions**.  
> After I answer, generate a concise **Customer Conversation Guide** with grouped questions per section.  
> Keep it short enough to use live. Include neutral alternatives appropriate for senior/time-crunched participants.  
> Avoid leading/hypothetical/jargon-heavy/double-barreled questions.  
> Do not add probes under every question.

If Copilot doesn't automatically read repo files, paste the content of `SKILL.md` into chat and then ask it to follow the instructions.

---

## How to test (recommended)

Use the testing worksheet here:
- `skills/research-question-generator/TEST-CASES.md`

Test using a **real scenario** you're preparing for (preferred). The worksheet includes:
- a template for the 5 intake answers
- a "what good looks like" checklist
- a short, structured feedback rubric (copy/paste)

---

## What "good output" looks like

A good guide:
- Is **concise** (fits the timebox; doesn't include probes under every question)
- Avoids bias patterns:
  - leading phrasing ("don't you think…", "right?")
  - hypotheticals ("would you use…")
  - double-barreled questions ("and" questions)
  - jargon-heavy language
- Gets **reality-based signal**, especially for senior participants:
  - current state ("how it works today")
  - ownership/handoffs
  - exceptions/failure modes
  - decision drivers + trade-offs
  - signals/metrics that trigger action
