---
name: spec-review
description: Use to review a spec, requirements list or design before building, finding contradictions, gaps, vague wording and untestable requirements. Use it whenever the user asks to review, check, sanity-check or poke holes in a spec, PRD or design, even if they only paste the requirements.
---

# Spec review

Review the document, not the author. Findings must be specific and fixable.

## What to check

1. **Contradictions:** two places that say different things about the same behavior, name, limit or flow.
2. **Gaps:** inputs, states, errors, permissions or limits that are never described. Ask "what happens when..." for empty, huge, duplicate, concurrent, unauthorized and failed cases.
3. **Vague wording:** "fast", "secure", "user-friendly", "as needed". Each needs a number or a testable statement.
4. **Untestable requirements:** if no one could tell whether it is met, it is not a requirement yet.
5. **Hidden assumptions:** things the design relies on but never states (a service is always up, ids are unique, clocks agree).
6. **Scope:** features with no stated reason, or goals with no feature behind them.

## How to report

Read the whole document first. Then list findings ordered by how much they would hurt if built wrong. For each: where it is, what is wrong, and a suggested fix or the question to settle. Separate must-fix from nice-to-have. Say plainly if a section is sound. Do not edit the spec unless asked.
