---
name: technical-planning
description: Plan any change to software before building it: decide how it is built (requirements, scale, architecture, stack, data model, interfaces, code design) to the depth the work needs, then lay out ordered, verifiable build steps. Use this whenever the user wants to plan, design or think through a new app, system or service, a new feature or update, a refactor, a migration or upgrade, or a large or unclear bug, and whenever a code task is big, risky, vague or touches many parts, even if they never say "plan" or "design". Also use it to turn an idea document from brainstorming into a build plan. For goals that are not about code, use the planning skill instead.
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
2. **Architecture**: the main components, what each is responsible for, how data flows between them (sync or async, push or pull, scheduled or on demand), and where state lives. Add a simple diagram for anything with more than two components.
3. **Stack**: for each real choice (language, framework, database, hosting, key libraries), give two or three genuine options with their main trade-off, recommend one, and say why. Prefer what the user already knows and what the project already uses unless there's a concrete reason not to. Record each choice in the decisions table.
4. **Data model**: the main entities, their fields and relationships, the storage choice, and indexes for the queries that matter. Note what needs migrating if data already exists.
5. **Interfaces**: the contracts between components (API endpoints, function signatures, events, file formats), and every external service with its limits and failure behavior.
6. **Code design**: folder and module layout; layers and which way dependencies point; the key abstractions (for example one interface every data source implements); error handling and retries; configuration and secrets; logging. For existing code, match its structure and patterns rather than inventing new ones.
7. **Testing strategy**: what gets unit tests, what gets integration tests, what is checked by hand, and what test data is needed.
8. **Operations**: how it's deployed, scheduled jobs, monitoring and alerts, backups, expected cost.

For a feature also cover: edge cases, errors, empty states, permissions, and whether it needs an on/off switch to ship safely.

For a refactor, describe the target structure and what gets better (what becomes easier to change or test). Behavior must not change; feature ideas found along the way go to follow-ups.

**Check in before writing the build plan.** Show the user the key decisions (architecture, stack, data model, anything hard to change later) with your recommendation, and ask them to confirm or change them. Every step depends on these, so a disagreement found now costs one message. Keep it short and easy to answer. Skip the check-in only for slim designs with one obviously right answer, or when the user already decided or told you to go ahead.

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

Mark steps that can run in parallel (∥) and steps that are hard to undo (⚠: data migrations, deletions, deploys, public releases). If there are more than about ten steps, group them into milestones that each leave the system working.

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

## Goal
<one or two sentences>
**Done when:** <checkable conditions>
**Out of scope:** <list>

## Current state
<key facts found; assumptions marked as such>

# Design

## Quality requirements
## Architecture
<components, data flow, diagram>
## Stack
## Data model
## Interfaces
## Code design
<layout, layers, key abstractions, errors, config, logging>
## Testing strategy
## Operations

## Decisions
| # | Decision | Chosen | Alternatives | Why | Status |
|---|---|---|---|---|---|

# Build plan

## Milestone 1: <name>
- [ ] 1. <step> — verify: <check>
- [ ] 2. ...
(mark ⚠ irreversible, ∥ parallelizable, ★ first end-to-end slice)

## Risks
- <risk> → <signal> → <mitigation>

## Open questions
<only those that need the user's answer, each phrased to be answered quickly>

## Changes
<dated log of changes to this plan>
```

For a small feature, refactor or bug, a short version is fine: goal, a few lines of "what changes", steps with checks, risks.

## Save the plan

Save it as `tech-plan-<short-name>.md` in the project (under `docs/` if that folder exists), next to the idea document if there is one, using the same short name (`idea-market-aggregator.md` → `tech-plan-market-aggregator.md`). For a feature or fix in an existing project, name it after the change (`tech-plan-price-alerts.md`). If the project already keeps plans or design docs elsewhere, follow that. For a small change planned in chat, offer to save it rather than doing it automatically.

Tell the user where the file is and summarise the key decisions and the first milestone in a few lines; don't paste the whole plan again.

## After the plan

Let the user approve or adjust the plan before building, unless they already said to go ahead. While building:

- Follow the steps in order and run each step's check.
- Tick each step (`- [x]`) once its check passes, so the file always shows where things stand, even for a new session.
- If reality contradicts the plan (a spike fails, an API behaves differently, a design choice doesn't fit), stop and update the plan instead of improvising around it: edit the affected design section and steps, update the decisions table, and add a dated line under `## Changes`. Tell the user when it affects scope, time or a decision they made.

A plan is a tool, not a contract: changing it when you learn something is the point. The file makes sure those changes are recorded.

## Related skills

- `brainstorming` comes before this skill when the user doesn't know yet WHAT to build.
- `spec-review` checks the plan before presenting a large or risky one.
- `spec-to-tasks` turns the build plan into a detailed task list or tickets, if the user wants one.
- `write-tests` for steps that need tests; it ticks the step once tests pass.
- `review-checklist` after a step or milestone, to check the change against its step and the plan's scope.
- `decisions` when a design decision changes later, to record it and keep the plan, diagrams and task list consistent.
- `planning` is for goals that are not about code.
