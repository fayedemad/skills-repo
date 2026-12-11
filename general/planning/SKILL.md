---
name: planning
description: Turn a goal into a solid, actionable plan before doing the work: pin down the real goal and what "done" means, gather the facts, weigh approaches, pick one, then lay out ordered steps with risks and checks. Use this whenever the user asks to plan, make a plan, map out, strategize, figure out how to approach, "think this through", "where do I start", or wants a roadmap, migration plan, project plan, launch plan, study plan, rollout plan, task breakdown, backlog or tickets, and whenever a task is big, risky, vague or touches many parts, even if the user never says the word "plan". Works for code and non-code goals alike.
---

# Planning

A good plan is the shortest path from where things are to a clearly defined "done", with the dangerous parts found early instead of discovered halfway. Most bad plans fail in one of four ways: they solve the wrong problem, they rest on guesses about the current state, they skip the hard part and pad the easy parts, or they have no way to tell whether a step worked. Each phase below exists to prevent one of those.

Scale the effort to the task. A two-hour change needs a short plan in chat; a multi-week migration deserves every phase written out. Don't produce ceremony the task doesn't need.

## Phase 1: Pin down the goal

Restate the goal in one or two sentences, in terms of the outcome, not the activity ("users can reset their password without contacting support", not "build a reset page"). Then write down:

- **Done means**: concrete, checkable conditions. If you can't say how you'd verify it, the goal is still fuzzy.
- **Constraints**: deadline, budget, tech stack, things that must not change or break.
- **Out of scope**: what this plan deliberately won't do. Naming it now prevents scope creep later.

If an idea document from the `brainstorming` skill exists (an `idea-*.md` file by default; if you can't find one but the user mentions an idea, ask for its name or folder), read it first: its concept, core features and riskiest assumptions are your starting goal, and its open questions should be answered or turned into early steps. If the user doesn't yet know what they want to do, only that they want to make something, use the `brainstorming` skill before planning.

If the goal is ambiguous in a way that changes the plan (two readings lead to different work), ask the user. Ask only about decisions that are really theirs; for anything with a sensible default, pick it and state the assumption so they can correct it.

## Phase 2: Learn the current state

Plans built on assumptions fall apart on contact. Before proposing steps, find out what's actually there:

- For code: read the relevant files, find where the change lands, how similar things are already done, what tests exist, what depends on the parts you'll touch.
- For non-code: what resources, people, prior attempts, and hard dates exist.

Separate **facts** (verified) from **assumptions** (believed). Every assumption the plan depends on is a risk; note the ones that matter most and, where cheap, verify them now.

Stop exploring when more reading wouldn't change the plan.

## Phase 3: Consider approaches, then choose

For anything non-trivial, sketch two or three genuinely different approaches (not one real option plus two strawmen). For each, a line or two on how it works, its main cost, and its main risk. Then **recommend one and say why**. The user wants a decision, not a survey; the alternatives are there so they can see the choice was considered.

Good tie-breakers: reversibility (prefer what's easy to undo), smallest blast radius, reuse of what already exists, and what gets a working result earliest.

**Check in before writing steps.** Show the user the options and your recommendation, and ask them to confirm or pick another. Every step depends on this choice, so finding a disagreement now costs one message; finding it after the full plan is written costs the whole plan. Keep the check-in short and easy to answer. Skip it only when there is one obviously right approach, or the user already said which approach they want or told you to go ahead without asking.

## Phase 4: Lay out the steps

Break the chosen approach into ordered steps. Each step should be:

- **Small and concrete**: someone could start it without asking what it means. Name files, components, people or artifacts.
- **Verifiable**: it ends with a check (a test passes, a command outputs X, a page shows Y, a person signs off).
- **Ordered by dependency and risk**: do the riskiest or most uncertain part early, when finding a problem is cheap. A thin end-to-end version first usually beats perfecting one layer at a time.

Mark steps that can run in parallel, and steps that are hard to reverse (data migrations, deletions, public announcements, deploys) so they get extra care.

If there are more than about ten steps, group them into milestones, each of which leaves things in a working, shippable or at least stable state.

## Phase 5: Risks and checks

List the few things most likely to go wrong, each with what you'd see if it happens and what you'd do (mitigation or fallback). Skip generic risks that apply to everything; keep the ones specific to this plan.

Then review the plan with fresh eyes before presenting it:

- Does finishing every step actually meet every "done" condition?
- Is any step secretly huge or vague ("implement the backend")? Split it.
- Is there an assumption that, if wrong, sinks the plan? Move its check earlier.
- Is anything in the plan out of scope? Cut it.

## By type of work

Identify what kind of work this is during Phase 1, then apply its points on top of the phases above. Each type has its own way of going wrong, and these points are the guard against it. A task can be more than one type (a migration that includes a refactor); apply each type that fits. For a type not listed, think about what failure is most likely for that kind of work and plan against it the same way.

**Refactoring**: behavior must not change, so the plan is built around proving it didn't.
- Before touching code, check that tests cover the behavior being refactored; if not, adding them is the first step.
- Change in small steps that each keep the tests passing, so a break points to one small change.
- No new features or behavior fixes mixed in; note them as separate follow-ups.

**New module**: design how it connects before building the inside, because the connections are the expensive part to change later.
- Define what it offers to other code and what it depends on, and confirm that with the user if it shapes other work.
- Match the structure, naming and patterns of the existing modules.

**Bug fix**: understand before fixing, or the fix may only hide the symptom.
- Reproduce the bug and find the real cause; check whether the same cause shows up elsewhere.
- Add a test that fails before the fix and passes after, so the bug can't quietly return.

**Migration / upgrade**: assume something will go wrong partway through.
- Have a way to undo it, and back up data before any step that changes it; mark those steps irreversible.
- Run old and new side by side where possible, and switch over in stages rather than all at once.

**New feature**: think past the happy path, since that's where most feature bugs live.
- Cover edge cases, errors, empty states and permissions.
- Decide whether it needs an on/off switch to ship safely or roll out gradually.

## Output format

Use this structure, trimming sections that don't apply to small tasks:

```markdown
# Plan: <short name>

## Goal
<one or two sentences> 
**Done when:** <checkable conditions>
**Out of scope:** <list>

## Current state
<key facts found; assumptions marked as such>

## Approach
<recommended approach and why; alternatives considered in a line each>

## Steps
1. <step> — verify: <check>
2. ...
(milestones as subheadings if long; mark ⚠ irreversible and ∥ parallelizable)

## Risks
- <risk> → <signal> → <mitigation>

## Open questions
<only the ones that need the user's answer, each phrased so it can be answered quickly>
```

For anything bigger than a quick task, write steps as Markdown checkboxes (`- [ ] 1. <step> — verify: <check>`) so progress can be ticked off in the file, and add a short `## Changes` section at the end (empty at first) to log changes to the plan.

## From an approved spec: a task backlog

When the input is already an approved spec, design or feature description and the user wants a task breakdown, backlog, tickets or "what do we build first", skip the approach phase (the spec already chose one) and turn the spec into tasks someone can pick up and finish without rereading everything.

1. Read the spec and its decisions. If the user says it is approved, treat it as approved. If it clearly is not, say what is still unsettled.
2. Find the gaps: missing behavior, unclear limits, undefined errors. A **blocking** gap changes which tasks exist or how they depend on each other (for example, whether login already exists). Ask about those in one short list. A **non-blocking** gap changes only a detail (a limit value, a status code). Don't stop for these: pick a sensible default, write it into the task as an assumption, and list it under open questions. The user needs a plan they can react to, not a questionnaire.
3. Split the work into tasks that each change one thing and can be checked on their own. If a task needs "and" in its title, split it.
4. Give each task a short title and an id, the spec section it comes from, acceptance criteria that can be checked (a command, a request, a visible result), and its dependencies.
5. Order by dependency, then by risk: put uncertain or foundational work early. Mark the first task that gives a rough working end-to-end slice.
6. Map every spec requirement to at least one task. Say which ones don't map to any task, and why.

Tasks may have nested checkboxes for subtasks; `implement` ticks them in order.

Write it as one tasks file with a table of contents (`tasks-<short-name>.md`, saved like the plan below). Keep tasks short and link to the spec rather than copying it.

## Save the plan

Save the plan as a file so it outlives the conversation: `plan-<short-name>.md` in the current project or working folder, next to the idea document if one exists (under `docs/` if that folder exists). Use the same short name as the idea document (`idea-habit-tracker.md` → `plan-habit-tracker.md`) so the pair is easy to find. If the user asked for a different place or format, use that. If the project already keeps plans under another name or folder, follow that; if you can't tell, ask before saving. For a small task planned in chat, offer to save it rather than doing so automatically.

Tell the user where the file is, and summarise the plan in a few lines rather than pasting it all again.

## After the plan

Let the user approve or adjust the plan before starting the work, unless they already said to go ahead. When executing:

- Follow the steps in order and run each step's check.
- Tick each step off in the plan file (`- [x]`) as it is verified, so the file always shows where things stand, even for a new session.
- If reality contradicts the plan, stop and update the plan rather than quietly improvising around it. Edit the affected steps in the file and add a dated line under `## Changes` saying what changed and why. Tell the user when the change affects scope, time or the approach they chose.

A plan is a tool, not a contract: changing it when you learn something is the point. The file just makes sure those changes are recorded.

## Related skills

- Before presenting a large or risky plan, review it with `spec-review` (its plan checks) and fix what it finds.
- When a step involves writing tests, follow `write-tests`; its finish step ticks the plan's checkbox once tests pass.
- When a step or milestone is done, review the change with `review-checklist`, which checks it against this plan's step and scope.
- When a choice is made while planning, or a decision changes mid-plan, record it and sync the other documents with `decisions`.
