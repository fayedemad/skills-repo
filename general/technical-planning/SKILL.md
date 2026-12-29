---
name: technical-planning
description: Plan any change to software before building it: decide how it is built (requirements, scale, architecture, stack, data model, interfaces, code design) to the depth the work needs, guiding the user through each key decision rather than deciding alone, then lay out ordered, verifiable build steps. Use this whenever the user wants to plan, design or think through a new app, system or service, a new feature or update, a refactor, a migration or upgrade, or a large or unclear bug, and whenever a code task is big, risky, vague or touches many parts, even if they never say "plan" or "design". Also use it to turn an idea document from brainstorming into a build plan. For goals that are not about code, use the planning skill instead.
---

# Technical planning

A technical plan answers two questions in one document: **how will this be built** (the design) and **in what order, with what checks** (the build plan). Senior engineers do both before writing code, because the design decides what the steps are, and the riskiest design decision decides which step comes first.

Technical plans usually fail in one of five ways: they solve the wrong problem, they rest on guesses about the existing code, they pick a stack or structure without saying why, they over-design a small change (or under-design a big one), or they have no way to tell whether a step worked. The phases below guard against each.

**Scale the depth to the work.** A new system gets the full design. A feature gets only what it changes. A small bug gets no design at all. Ceremony the task doesn't need is as much a failure as a missing decision.

## Phase 1: Pin down the goal and the work type

Restate the goal in one or two sentences as an outcome, not an activity ("prices from three sources show up on one page within a minute of changing", not "build a scraper"). Then write down:

- **Done means**: concrete, checkable conditions.
- **Constraints**: deadline, budget, skills, existing stack, things that must not change or break.
- **Out of scope**: what this plan deliberately won't do.

If an idea document from the `brainstorming` skill exists (`idea-*.md`), read it first. Its MVP features are the goal, its riskiest assumptions become early spikes, and its **"Left for planning"** questions must each be answered in the design. If the user doesn't yet know what to build, use `brainstorming` first.

**Identify the work type** and say it to the user in one line ("This is a feature, so I'll do a slim design focused on what changes"). The type decides which design sections to write:

| Work type | Design depth | Plan shape |
|---|---|---|
| **New system / app / service** | Full: every section in Phase 3 | Spikes → thin end-to-end slice → milestones |
| **New feature / update** | Slim: only what changes (affected modules, data, interfaces, code design) | Riskiest part first, then the rest |
| **Refactor** | Target structure and why it is better | Safety-net tests → small steps, tests green after each |
| **Migration / upgrade** | Old vs. new, compatibility, data changes | Backup → side by side → staged switchover → rollback path |
| **Bug (large or unclear)** | None, unless the fix turns into a redesign | Reproduce → root cause → failing test → fix |

A task can be more than one type (a migration that includes a refactor); apply each. Small, clear bugs don't need this skill: reproduce, fix, add a test. Use it when the cause is unknown after a first look, the fix touches many files or data, or the "fix" is really a redesign (then treat it as a refactor or feature).

If the goal is ambiguous in a way that changes the plan, ask. Ask only about decisions that are really the user's; for anything with a sensible default, pick it and state the assumption.

## Phase 2: Learn the current state

Before designing, find out what's actually there:

- **Existing code**: where the change lands, how similar things are already done, the patterns and naming in use, what tests exist, what depends on the parts you'll touch.
- **New project**: what already exists anyway (accounts, data sources, hosting, code to reuse), and the user's skills.
- **External things**: APIs, data sources, libraries. Check their real limits (rate limits, pricing, terms, auth) rather than assuming.

Separate **facts** (verified) from **assumptions** (believed). Every assumption the design depends on is a risk; verify the important ones now if it's cheap, or plan a spike for them.

Stop exploring when more reading wouldn't change the design.

## Phase 3: Design

Write only the sections the work type needs (see the table). For a feature, write each section as "what changes" against the existing system, not a full description of it. Keep each section as short as it can be while still settling the decision.

1. **Quality requirements**: who uses it and how many; scale (requests per second, data size, growth); how fast it must respond; how available it must be; security and privacy needs; running cost limit. Use rough numbers, not adjectives ("about 50 users, 10k price rows a day", not "scalable"). Design for about 10× the expected load, not 1000×.
2. **Architecture**, written from the high level down so a reader can zoom in step by step:
   - **Context**: who uses the system and which outside systems it talks to. A few lines or one small diagram.
   - **Components**: a diagram, and for each component its responsibility, what it may call, and where its state lives.
   - **How components talk**: a table with one row per link: from, to, how (function call, HTTP, queue, file), sync or async, what data is passed, and what happens if the other side fails.
   - **Key flows**: numbered steps or a sequence diagram for the main success path and for the riskiest failure path. Not one per endpoint.
3. **Stack**: for each real choice (language, framework, database, hosting, key libraries), give two or three genuine options with their main trade-off, recommend one, and say why. Prefer what the user already knows and what the project already uses unless there's a concrete reason not to. Record each choice that passes the ADR gate (below) as a decision record (a file in `docs/adr/`, see the `decisions` skill) with its options and reason. The design lists only what was chosen, with the decision id (for example "Express 5 (ADR-0001)"), never the reasons.
4. **Data model**: the main entities, their fields and relationships, the storage choice, and indexes for the queries that matter. Note what needs migrating if data already exists.
5. **Interfaces**: the contracts between components (API endpoints, function signatures, events, file formats), and every external service with its limits and failure behavior.
6. **Code design**, detailed enough that a new developer knows where every new file goes and what it may import:
   - **Folder structure**: a tree with one line of responsibility per folder and file. For existing code, show only what is new, changed or removed, and mark each.
   - **Dependency rules**: written as rules ("routes call repositories, never the reverse"; "only one file reads the environment").
   - **Module interfaces**: for each module that others call, its public functions with inputs, output and errors. Name the key abstractions (for example one interface every data source implements).
   - **Config table**: name, default, required or not, purpose. Never put secret values in the plan.
   - **Error table**: condition, result the caller sees, and which code handles it. Include retries where they apply.
   - **Logging**: what is logged and what must never be (passwords, tokens).

   For existing code, match its structure and patterns rather than inventing new ones.
7. **Testing strategy**: what gets unit tests, what gets integration tests, what is checked by hand, and what test data is needed. Name the end-to-end and acceptance tests: one for each "Done when" condition that can be automated, each milestone's demo as an automated check where practical, the tool that runs them and the folder they live in (committed with the code, never a scratch folder). Say which conditions stay manual and why.
8. **Operations**: how it's deployed, scheduled jobs, monitoring and alerts, backups, expected cost.

For a feature also cover: edge cases, errors, empty states, permissions, and whether it needs an on/off switch to ship safely.

For a refactor, describe the target structure and what gets better (what becomes easier to change or test). Behavior must not change; feature ideas found along the way go to follow-ups.

**Where the design is written.** For small work, keep the design inside the plan. For a new system, or once the Design half passes about 100 lines, write it as one document, `docs/design/design-<short-name>.md`, and link it from the plan. That one document holds everything from the high level to the low level: quality requirements, architecture (context, components, how they talk, key flows), stack, data model, interfaces, code design, testing and operations. Do not split it into several files.

The plan then keeps the goal, current state, a short design summary with the link, the list of decision ids, and the build plan. Write the design in one place only: the plan links to it and never copies it. When the code changes the design (a new folder, module or error case), update the design in the same change.

**Designs stay current, plans are history.** A design document describes one area of the system as it is now, and it changes with the code. A plan records one change and is frozen once it is `done`. So:

- A later change to an area that already has a design edits that design (or adds a section to it). It does not get a new design file. A new design file is only for a new area whose design passes about 100 lines.
- Once a project has two or more design documents, keep a one-page system overview, `docs/design/architecture.md`: the parts of the app, one line each, with a link to the design that covers it and any rules that cross areas. Add a line when a design is added.
- Never reopen a `done` plan for new work: write a new plan. A small fix needs no plan.
- When documents disagree, the code, the designs and the ADRs are the truth. A done plan is not, and is not edited to agree (add a dated line under its `## Changes` only when it misleads).
- State each number or limit once, in the design, with what it measures (for example "p95 latency of the search API, measured at the load balancer, under 300 ms"). Plans and tasks cite it instead of restating it.

**Whys live in the decision records, but only real decisions get one.** The design and the plan say what was chosen and cite the id; the options, trade-offs and reasons are written once, one file per decision in `docs/adr/`. Before writing an ADR, put the choice through this gate. **All three must hold:**

1. **It is a choice, not a requirement.** If the user asked for it, or a requirement or an earlier ADR already settles it, there is nothing to decide: it goes in the goal or the design.
2. **There are real alternatives.** At least two options a competent engineer would actually pick for this project. If you have to invent a weak option to fill the list, it is not an ADR.
3. **It is expensive to reverse.** Changing it later means migrating stored data or a format many files depend on, breaking URLs or a public contract, swapping a dependency or framework, reworking the architecture, or changing a rule the whole project follows.

"Someone might argue about it" is not enough on its own: almost anything can be argued. These are **not** ADRs, even when the user chose between options: the features of a feature (which algorithms, settings or fields it offers), defaults, thresholds and constants, UI behavior and gestures, a flag on one track or module, a choice that follows from an earlier ADR, and a spike result that confirms the plan. Write them in the design where they apply, with the reason in one line.

**Count check:** a feature usually needs 0 to 2 ADRs, and a new system a handful. If a plan has more than 3, run the gate again on each one before presenting.

### Decide with the user, not for them

The user owns the design; your job is to guide it like a senior engineer would: bring the facts, the options and a recommendation, then let them decide. There are three ways to do this. **The user picks the mode.**

**Pick the mode.** For a new system, ask at the start of Phase 3 in one short question, unless the user already said how they want to work: "Guided (we decide one question at a time) or draft (I write the full design with the trade-offs for every decision, and you review it)?" For slim designs (features, refactors, migrations), default to quick mode and say so; the user can ask for another. The user can switch modes at any point ("just draft the rest", "let's go through this part one by one"); switch, and say what that means for what's already written.

**Guided mode: one question at a time.** Best when the user wants to learn, or has strong opinions. Don't write the design ahead of the answers. Walk through the sections above in order, one decision at a time:

1. State the decision and why it matters ("the search engine decides how ranking, Arabic text and scaling work").
2. Give the facts and numbers that bear on it, from Phase 1 and 2.
3. Give two or three genuine options, each with its main strength and main cost.
4. Recommend one and say why, in terms of this project's requirements, not general popularity.
5. Stop and let the user decide. Ask at most two or three closely related decisions per turn, each easy to answer.

A section like architecture or data model is not one decision but several. Never present a finished diagram or schema for approval in this mode: every box or table carries a choice the user hasn't made, and "confirm or change" on a full picture is deciding for them. Break the section into its questions first (how the system is split into parts, how data flows between them, where each kind of data is stored and for how long, how parts talk to each other, what happens when a part fails), list them briefly so the user sees the road ahead, ask them in that order, and draw the diagram only from the answers. Nothing goes into the plan file as design until the user has decided it.

**Draft mode: full design, then review.** Best when the user wants speed or a complete picture first. Write every section of the design, but make every choice visible and reviewable rather than baked in:

- Each decision that passes the ADR gate gets its own file in `docs/adr/` with its options, the main trade-off of each, your pick and why, and status "proposed".
- Diagrams and schemas mark which boxes or tables depend on which proposed decision (for example, "Redis (ADR-0008)").
- Nothing is marked "decided" until the user has reviewed it.

Then present the decisions for review, ordered by how hard they are to change later, and grouped so the user can accept many at once and discuss only the ones they question ("accept all except ADR-0008 and ADR-0011"). Point out the two or three decisions most worth their attention. A decision they question is then discussed as in guided mode.

**Quick mode: single check-in.** For slim designs where most choices follow the existing system. Write the design, then show only the decisions that are hard to change later, with your recommendation, and ask the user to confirm or change them. Skip even this only when there is one obviously right answer, or the user already decided or told you to go ahead.

**In every mode:** record each decision that passes the ADR gate in its own file in `docs/adr/` with its reason; when the user decides, set its status to "decided". Small choices still go to the user when they are really theirs, but they are recorded as one-line notes in the design, not as ADRs (see "Whys live in the decision records"). If an answer conflicts with a requirement or an earlier decision, say so before recording it. If the user asks "why" or pushes back, explain or reconsider; that conversation is the point. Choices with an obvious default (pinned versions, env-based config) are stated as defaults in passing rather than asked; the user can still object. For a new system, start the plan file early (goal, quality requirements, decisions so far) and fill it in as decisions are made, so progress survives a new session.

No build plan until the decisions it depends on are decided: every step rests on them, so a disagreement found now costs one message.

## Phase 4: Build plan

Turn the design into ordered steps. Each step should be:

- **Small and concrete**: names the files, modules, endpoints or tables it touches; someone could start it without asking what it means.
- **Verifiable**: ends with a check (a test passes, a command outputs X, an endpoint returns Y, a page shows Z).
- **Ordered by dependency and risk**: put the most uncertain part early, while finding a problem is cheap.

Ordering rules:

- **Spikes first** for unproven assumptions (an API's real limits, a library that may not fit, whether scraping gets blocked). A spike is throwaway code with a yes/no question; write its question and what you'll do for each answer.
- **Then a thin end-to-end slice**: the smallest version where data goes all the way through every layer. Mark it. It beats perfecting one layer at a time.
- **Then widen**: more sources, more features, polish.

Per work type:

- **Refactor**: if tests don't cover the behavior being changed, adding them is step 1. Then small steps that each keep tests passing, so a break points to one change.
- **Migration / upgrade**: back up before any step that changes data; run old and new side by side where possible; switch over in stages; write the rollback for each stage.
- **Bug**: reproduce it reliably; find the real cause and check whether the same cause exists elsewhere; write a test that fails before the fix and passes after.

Mark steps that can run in parallel (∥) and steps that are hard to undo (⚠: data migrations, deletions, deploys, public releases). If there are more than about ten steps, group them into milestones that each leave the system working. A milestone is a group with a one-line demo outcome ("a user can log in and see only their own notes"), not a task. Each step's `verify:` is its acceptance criterion, so make it a command, a request or a visible result. The plan's "Done when" is the acceptance criterion for the whole goal. If a tasks file is made later, it takes over the task-level criteria (see "Plans, tasks and acceptance criteria" in AGENTS.md).

## Phase 5: Risks and review

List the few things most likely to go wrong in this plan, each with the signal you'd see and what you'd do. Skip generic risks.

Then review with fresh eyes:

- Does finishing every step meet every "done" condition?
- Is every "Left for planning" question from the idea document answered?
- Does every design decision have a reason, and does every step trace to the design?
- Is any step secretly huge ("implement the backend")? Split it.
- Is the design deeper than the work type needs? Cut it.
- Is anything out of scope? Cut it.

For a large or risky plan, run `spec-review` on it and fix what it finds before presenting.

## Output format

Trim sections that don't apply to the work type.

```markdown
# Tech plan: <short name>

**Work type:** <new system | feature | refactor | migration | bug>
**Status:** draft | approved | done | superseded by <file>

## Goal
<one or two sentences>
**Done when:** <checkable conditions>
**Out of scope:** <list>

## Current state
<key facts found; assumptions marked as such>

# Design
<In a short plan, the sections below go here. For large work they go in docs/design/design-<short-name>.md as one document, and this part is a summary of about five lines plus the link.>

## Quality requirements
## Architecture
### Context
<users, the system, outside systems it talks to>
### Components
<diagram; per component: responsibility, may call, where state lives>
### How components talk
| From | To | How | Data | If it fails |
|---|---|---|---|---|
### Key flows
<numbered steps or sequence for the main path and the riskiest failure path>
## Stack
<what was chosen, each with its decision id, for example "Express 5 (ADR-0001)". No reasons here.>
## Data model
## Interfaces
## Code design
### Folder structure
<tree, one line of responsibility per folder and file; mark new / changed / removed>
### Dependency rules
### Module interfaces
<public functions per module: inputs, output, errors>
### Config
| Name | Default | Required | Purpose |
|---|---|---|---|
### Errors
| Condition | Result | Handled by |
|---|---|---|
### Logging
## Testing strategy
## Operations

## Decisions
<ids and one-line titles, for example "ADR-0004 Auth: JWT bearer token". Options, trade-offs and reasons are in docs/adr/.>

# Build plan

## Milestone 1: <name>
**Demo:** <what works at the end, in one line>
- [ ] 1. <step> — verify: <check>
- [ ] 2. ...
(mark ⚠ irreversible, ∥ parallelizable, ★ first end-to-end slice)

## Risks
- <risk> → <signal> → <mitigation>

## Open questions
<only those that need the user's answer, each phrased to be answered quickly>

## Changes
<dated log of changes to this plan, oldest first, one line each: "- YYYY-MM-DD: ...". It says what changed in the plan and when. New modules, types and limits go in the design and choices in docs/adr/; a line here points to them, it does not hold them.>
```

For a small feature, refactor or bug, a short version is fine: goal, a few lines of "what changes", steps with checks, risks. A feature shows Context and Components only if they change, and a Folder structure that lists just the new, changed and removed files.

If the design lives in `docs/design/design-<short-name>.md`, the plan's Design half becomes a summary of about five lines plus the link.

## Save the plan

Save it as `tech-plan-<short-name>.md` in `docs/plans/` (the default layout in "Project docs" in AGENTS.md; create the folder if it is missing), using the same short name as the idea document if there is one (`idea-market-aggregator.md` → `tech-plan-market-aggregator.md`). For a feature or fix in an existing project, name it after the change (`tech-plan-price-alerts.md`). One change gets one plan: compare approaches as options inside it and record the pick as a decision record. Write a second plan only when the user wants to build and try both approaches (see "One plan per change" in AGENTS.md). If the project already keeps plans or design docs elsewhere, follow that. The design for large work goes in `docs/design/design-<short-name>.md`, in a folder created when it is first written. For a small change planned in chat, offer to save it rather than doing it automatically.

Tell the user where the file is and summarise the key decisions and the first milestone in a few lines; don't paste the whole plan again.

## After the plan

Let the user approve or adjust the plan before building, unless they already said to go ahead. Set the status to `approved` when they do, and leave setting it to `done` to the build (`implement` closes it once the work is finished). While building:

- Follow the steps in order and run each step's check.
- Tick each step (`- [x]`) once its check passes, so the file always shows where things stand, even for a new session.
- If reality contradicts the plan (a spike fails, an API behaves differently, a design choice doesn't fit), stop and update the plan instead of improvising around it: edit the affected design section and steps, add a decision record or supersede the old one, and add a dated line under `## Changes`. Tell the user when it affects scope, time or a decision they made.
- When a milestone finishes, bring the design up to date with what was built (new files, modules, types, frame kinds, limits) before ticking it. The Changes line for the milestone stays short and links to the design.

A plan is a tool, not a contract: changing it when you learn something is the point. The file makes sure those changes are recorded.

## Related skills

- `brainstorming` comes before this skill when the user doesn't know yet WHAT to build.
- `spec-review` checks the plan before presenting a large or risky one.
- `spec-to-tasks` turns the build plan into a detailed task list or tickets, if the user wants one.
- `write-tests` for steps that need tests; it ticks the step once tests pass.
- `implement` builds from the approved plan, milestone by milestone.
- `decisions` when a design decision changes later, to record it and keep the plan, diagrams and task list consistent.
- `planning` is for goals that are not about code.
