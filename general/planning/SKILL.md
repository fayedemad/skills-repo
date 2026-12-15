---
name: planning
description: Turn a goal that is not about code into a solid, actionable plan: pin down the real goal and what "done" means, gather the facts, weigh approaches, pick one, then lay out ordered steps with risks and checks. Use this whenever the user asks to plan, map out, strategize, "think this through" or "where do I start" for a launch, study plan, project or event plan, business or content plan, career or personal goal, or any other non-software goal, even if they never say the word "plan". For anything that changes code (new app, feature, refactor, migration, bug), use the technical-planning skill instead.
---

# Planning

A good plan is the shortest path from where things are to a clearly defined "done", with the dangerous parts found early instead of discovered halfway. Most bad plans fail in one of four ways: they solve the wrong problem, they rest on guesses about the current state, they skip the hard part and pad the easy parts, or they have no way to tell whether a step worked. Each phase below exists to prevent one of those.

This skill is for goals that are not about code. If the goal is to build or change software (a new app, a feature, a refactor, a migration, a bug), use `technical-planning` instead: it adds the design work (architecture, stack, data model, code design) that software needs. If a goal mixes both (a product launch that includes building the product), plan the launch here and point to a `technical-planning` document for the build.

Scale the effort to the task. A two-hour job needs a short plan in chat; a multi-week migration deserves every phase written out. Don't produce ceremony the task doesn't need.

## Phase 1: Pin down the goal

Restate the goal in one or two sentences, in terms of the outcome, not the activity ("users can reset their password without contacting support", not "build a reset page"). Then write down:

- **Done means**: concrete, checkable conditions. If you can't say how you'd verify it, the goal is still fuzzy.
- **Constraints**: deadline, budget, people, tools, things that must not change or break.
- **Out of scope**: what this plan deliberately won't do. Naming it now prevents scope creep later.

If an idea document from the `brainstorming` skill exists (an `idea-*.md` file), read it first: its concept, core features and riskiest assumptions are your starting goal, and its open questions should be answered or turned into early steps. If the user doesn't yet know what they want to do, only that they want to make something, use the `brainstorming` skill before planning.

If the goal is ambiguous in a way that changes the plan (two readings lead to different work), ask the user. Ask only about decisions that are really theirs; for anything with a sensible default, pick it and state the assumption so they can correct it.

## Phase 2: Learn the current state

Plans built on assumptions fall apart on contact. Before proposing steps, find out what's actually there:

What resources, people, money, tools, prior attempts, dependencies on others, and hard dates exist.

Separate **facts** (verified) from **assumptions** (believed). Every assumption the plan depends on is a risk; note the ones that matter most and, where cheap, verify them now.

Stop exploring when more reading wouldn't change the plan.

## Phase 3: Consider approaches, then choose

For anything non-trivial, sketch two or three genuinely different approaches (not one real option plus two strawmen). For each, a line or two on how it works, its main cost, and its main risk. Then **recommend one and say why**. The user wants a decision, not a survey; the alternatives are there so they can see the choice was considered.

Good tie-breakers: reversibility (prefer what's easy to undo), smallest blast radius, reuse of what already exists, and what gets a working result earliest.

**Check in before writing steps.** Show the user the options and your recommendation, and ask them to confirm or pick another. Every step depends on this choice, so finding a disagreement now costs one message; finding it after the full plan is written costs the whole plan. Keep the check-in short and easy to answer. Skip it only when there is one obviously right approach, or the user already said which approach they want or told you to go ahead without asking.

## Phase 4: Lay out the steps

Break the chosen approach into ordered steps. Each step should be:

- **Small and concrete**: someone could start it without asking what it means. Name files, components, people or artifacts.
- **Verifiable**: it ends with a check (a document exists, a number is reached, a date is booked, a person signs off).
- **Ordered by dependency and risk**: do the riskiest or most uncertain part early, when finding a problem is cheap. A thin end-to-end version first usually beats perfecting one layer at a time.

Mark steps that can run in parallel, and steps that are hard to reverse (payments, signed agreements, public announcements, deletions) so they get extra care.

If there are more than about ten steps, group them into milestones, each of which leaves things in a working, shippable or at least stable state and has a one-line outcome you can point to. A milestone is a heading, not a task.

## Phase 5: Risks and checks

List the few things most likely to go wrong, each with what you'd see if it happens and what you'd do (mitigation or fallback). Skip generic risks that apply to everything; keep the ones specific to this plan.

Then review the plan with fresh eyes before presenting it:

- Does finishing every step actually meet every "done" condition?
- Is any step secretly huge or vague ("implement the backend")? Split it.
- Is there an assumption that, if wrong, sinks the plan? Move its check earlier.
- Is anything in the plan out of scope? Cut it.

## By type of work

Identify what kind of work this is during Phase 1, then apply its points on top of the phases above. Each type has its own way of going wrong, and these points are the guard against it. A task can be more than one type (a migration that includes a refactor); apply each type that fits. For a type not listed, think about what failure is most likely for that kind of work and plan against it the same way.

**Launch / release**: a fixed date with many dependencies, where one late piece blocks everything.
- Work backwards from the date; find the critical path and the steps that depend on other people.
- Decide in advance what gets cut if time runs short, and what "not ready, delay" looks like.

**Learning / study plan**: plans fail by being all input and no practice.
- Every stage ends with something made or a problem solved, not just material read.
- Schedule review of earlier material, and a point to check whether the plan is working.

**Event / project with other people**: the risk is in hand-offs and unclear ownership.
- Give every step one owner and a date; confirm availability before relying on it.
- Book or confirm the hard-to-get things (venues, approvals, people's time) first.

**Business / content / growth goal**: easy to stay busy without moving the number that matters.
- Pick the one measure of success and check it at set points.
- Start with the cheapest test of the main assumption before committing money or months.

## Output format

Use this structure, trimming sections that don't apply to small tasks:

```markdown
# Plan: <short name>

**Status:** draft | approved | done | superseded by <file>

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

## Save the plan

Save the plan as a file so it outlives the conversation: `plan-<short-name>.md` in `docs/plans/` (the default layout in "Project docs" in AGENTS.md; create the folder if it is missing). Use the same short name as the idea document (`idea-habit-tracker.md` → `plan-habit-tracker.md`) so the pair is easy to find. Keep one plan per goal and weigh other approaches inside it; write a second plan only to try two approaches for real (see "One plan per change" in AGENTS.md). If the user asked for a different place or format, use that. For a small task planned in chat, offer to save it rather than doing so automatically.

Tell the user where the file is, and summarise the plan in a few lines rather than pasting it all again.

## After the plan

Let the user approve or adjust the plan before starting the work, unless they already said to go ahead. When executing:

- Follow the steps in order and run each step's check.
- Tick each step off in the plan file (`- [x]`) as it is verified, so the file always shows where things stand, even for a new session.
- If reality contradicts the plan, stop and update the plan rather than quietly improvising around it. Edit the affected steps in the file and add a dated line under `## Changes` saying what changed and why. Tell the user when the change affects scope, time or the approach they chose.

A plan is a tool, not a contract: changing it when you learn something is the point. The file just makes sure those changes are recorded.

## Related skills

- For anything that builds or changes software, use `technical-planning` instead.
- Before presenting a large or risky plan, review it with `spec-review` (its plan checks) and fix what it finds.
- If the user wants the steps turned into a detailed task list, `spec-to-tasks` goes deeper on that.
