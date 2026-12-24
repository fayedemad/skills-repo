---
name: spec-review
description: Use to review a spec, PRD, requirements list, design, idea document or plan before building, finding contradictions, gaps, vague wording, untestable requirements, hidden assumptions and risky steps. Use it whenever the user asks to review, check, sanity-check, critique or poke holes in a spec, design, idea or plan, even if they only paste the requirements or a rough outline.
---

# Spec review

Mistakes are cheapest to fix on paper. A review's job is to find, before anyone builds, every place where the document would let two people build different things, or let the team build the wrong thing. Review the document, not the author. Findings must be specific and fixable.

## 1. Know what kind of document it is

Different documents fail in different ways. Read the whole thing first, then identify it and add the matching checks from section 3:

- **Idea document** (e.g. `idea-*.md`): is the idea worth building and clear enough to plan?
- **Spec / PRD / requirements**: is the behavior fully and testably described?
- **Design / architecture**: will this structure work, at this scale, with these constraints?
- **Plan** (e.g. `plan-*.md`, or the build plan half of a `tech-plan-*.md`): will these steps, in this order, actually reach "done"? For a tech plan, also review its design half as a design (in the plan, or in the `docs/design/design-<name>.md` it links to): does every decision have a record with a reason in `docs/adr/`, does the depth fit the work type, and is every "Left for planning" question from the idea document answered?

- **Docs set** (a plan, its design and ADRs together, or "is everything in sync?"): compare every number, limit, name, file path and status across them, the project's AGENTS.md and the handoff note. Flag a limit stated with two different baselines or units, facts that only exist in a plan's Changes log, an ADR that still says "recommended" after it was decided, and project rules that point to one plan or design when there are several.

Also find the goal behind the document (its own summary, a linked idea or ticket, or the user). Every check below is ultimately against that goal.

## 2. Core checks (every document)

1. **Contradictions**: two places that say different things about the same behavior, name, number, limit or flow, including the same limit measured two ways (for example "p95 under 300 ms at the load balancer" in one place and "300 ms in the browser" in another).
2. **Gaps**: inputs, states, errors, permissions or limits that are never described. Ask "what happens when..." for empty, huge, duplicate, concurrent, unauthorized, offline and failed cases, and for the first-time and returning user.
3. **Vague wording**: "fast", "secure", "simple", "user-friendly", "as needed", "etc.", "should". Each needs a number, an example, or a testable statement.
4. **Untestable requirements**: if no one could tell whether it is met, it is not a requirement yet. Suggest the check that would make it testable.
5. **Hidden assumptions**: things it relies on but never states (a service is always up, ids are unique, clocks agree, users have accounts, data is clean). Flag the ones that would sink it if wrong.
6. **Scope**: features with no stated reason, goals with no feature behind them, and anything that quietly grows the work.
7. **Consistency with what exists**: names, data and behavior that conflict with the current system or with other documents (idea, spec, plan, earlier decisions).

## 3. Extra checks by document type

**Idea document**
- Is the problem real and specific, and is the target user specific enough to find?
- Is the core feature set the minimum that delivers the value, or is the MVP bloated?
- Are the riskiest assumptions named, with a cheap way to test each?
- Are the open questions real and answerable, and are any missing?

**Spec / PRD**
- Every user-facing flow has a success path, error paths and empty states.
- Every rule names who it applies to and what happens at its limits.
- Non-functional needs are stated with numbers: performance, scale, availability, privacy, accessibility, where they matter.
- Each requirement could become a test.

**Design / architecture**
- Each part has a clear job, and how parts talk (APIs, events, data) is defined.
- Failure of each dependency is handled: timeouts, retries, partial failure, data consistency.
- It holds up at the expected scale and has a story for growth beyond it.
- Security: trust boundaries, auth, secrets, data exposure.
- Alternatives were considered, and the trade-offs of the chosen one are stated.
- It can be built in stages and changed later without rewriting everything.

**Plan**
- Finishing every step actually meets every "done" condition.
- Each step is small, concrete and has a check; none is secretly huge ("build the backend").
- Order makes sense: dependencies first, riskiest and most uncertain parts early.
- Irreversible steps (data changes, deletions, deploys, announcements) are marked and have a backup or rollback.
- Testing and review are part of the steps, not left for the end.

## 4. Report

Order findings by how much they would hurt if built wrong. Use this structure:

```markdown
**Overall:** ready to build | ready after fixes | needs another pass
<one or two sentences on the biggest issue>

### Must fix
1. **<section or line>** — <what is wrong>. Risk: <what goes wrong if built as written>.
   Fix: <suggested wording or the question to settle>.

### Should fix
...

### Questions for the author
- <decisions only the author or user can make>

### Sound
- <sections that are clear and complete, briefly>
```

- Be specific: quote or point to the exact place, and give a fix or a question, not just "unclear".
- Separate defects from questions. If something might be intended, ask rather than declare it wrong.
- Say plainly which sections are sound, so the author knows what not to touch.
- Do not edit the document unless asked. If asked to apply fixes, change only what the findings cover and list what you changed.
