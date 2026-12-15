---
name: spec-to-tasks
description: Use when an approved spec, tech plan (tech-plan-*.md), design or feature description needs to become an ordered list of small, verifiable tasks or tickets. Use it whenever the user asks for a task breakdown, backlog, tickets, issues or "what do we build first", even if they do not say "tasks". It does not design or plan: if there is no settled design yet, use technical-planning first.
---

# Spec to tasks

Turn a spec or tech plan into tasks someone can pick up and finish without rereading everything.

Where it fits: `brainstorming` decides what to build, `technical-planning` decides how and in what order, and this skill breaks that order into tickets. It is optional: for a solo project, the checkboxes in a tech plan are often enough. Use it when the work is shared, tracked in an issue tracker, or a plan step is too big to do in one sitting.

If the input is a `tech-plan-*.md`, its design sections (in the plan, or in the `docs/design/design-<name>.md` it links to) are the spec and its build plan steps are the starting order: split each step into tasks, keep its milestone grouping and its ⚠, ∥ and ★ marks, and link each task to its step. A milestone stays a heading with its one-line demo outcome; it is not a task. Don't reopen decisions in the decision records (`docs/adr/`); if one looks wrong, say so and suggest updating the plan first.

## Steps

1. Read the spec and its decisions. If the user says it is approved, treat it as approved. If it clearly is not, say what is unsettled.
2. Find the gaps: missing behavior, unclear limits, undefined errors. Sort them in two groups. A blocking gap changes which tasks exist or how they depend on each other (for example, whether login already exists). Ask about blocking gaps, one short list. A non-blocking gap only changes a detail (a limit value, a status code). Do not stop for these: pick a sensible default, write it into the task as an assumption, and list it under open questions. The user needs a plan they can react to, not a questionnaire.
3. Split the work into tasks that each change one thing and can be checked on their own. If a task needs "and" in its title, split it.
4. Give each task:
   - a short title and an id
   - the spec section it comes from
   - acceptance criteria that can be checked (a command, a request, a visible result). Once a tasks file exists, these are the only task-level criteria: the plan step keeps a one-line verify and points here, and a step's tasks together must cover that verify
   - dependencies on other tasks
5. Order by dependency, then by risk: put the uncertain or foundational work early.
6. Mark the first task that gives a working end-to-end slice, even if rough.

## Output

One tasks file, `tasks-<short-name>.md` in `docs/tasks/` (the default layout in "Project docs" in AGENTS.md), using the same short name as the plan or spec it comes from, with a table of contents. Keep tasks short; link to the spec instead of copying it. Group tasks under their milestone headings, each with its demo outcome. Every spec requirement should map to at least one task. Say which ones do not, and why. Tick the tasks as they pass; tick the plan step when all its tasks are ticked.
