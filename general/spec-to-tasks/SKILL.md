---
name: spec-to-tasks
description: Use when an approved spec, tech plan (tech-plan-*.md), design or feature description needs to become an ordered list of small, verifiable tasks or tickets. Use it whenever the user asks for a task breakdown, backlog, tickets, issues or "what do we build first", even if they do not say "tasks". It does not design or plan: if there is no settled design yet, use technical-planning first.
---

# Spec to tasks

Turn a spec or tech plan into tasks someone can pick up and finish without rereading everything.

Where it fits: `brainstorming` decides what to build, `technical-planning` decides how and in what order, and this skill breaks that order into tickets. It is optional: for a solo project, the checkboxes in a tech plan are often enough. Use it when the work is shared, tracked in an issue tracker, or a plan step is too big to do in one sitting.

If the input is a `tech-plan-*.md`, its design sections (in the plan, or in the `docs/design/design-<name>.md` it links to) are the spec and its build plan steps are the starting order: map the steps to tasks (merge small adjacent steps of the same milestone into one task, and split a step only when it is too big for one sitting), keep its milestone grouping and its ⚠, ∥ and ★ marks, and link each task to its step. A milestone stays a heading with its one-line demo outcome; it is not a task. Don't reopen decisions in the decision records (`docs/adr/`); if one looks wrong, say so and suggest updating the plan first.

## Steps

1. Read the spec and its decisions. If the user says it is approved, treat it as approved. If it clearly is not, say what is unsettled.
2. Find the gaps: missing behavior, unclear limits, undefined errors. Sort them in two groups. A blocking gap changes which tasks exist or how they depend on each other (for example, whether login already exists). Ask about blocking gaps, one short list. A non-blocking gap only changes a detail (a limit value, a status code). Do not stop for these: pick a sensible default, write it into the task as an assumption, and list it under open questions. The user needs a plan they can react to, not a questionnaire.
3. Split the work into tasks, each about one sitting of work (a few hours to a day) that changes one thing and can be checked on its own.
   - Split when the parts could be done, checked or handed off separately. Keep them together when they are one change (a registry and the loader that reads it). An "and" in a title is a hint to look, not a rule.
   - **Batch items of one kind.** When several items are the same kind of thing built the same way (lessons, question banks, endpoints of one kind, rules or checks, translations, similar migrations), make one task per batch of about 3 to 5, with a checklist of the items inside it, even when each item has its own acceptance criteria: put those criteria in its checklist line. Do not make one task per item. Note in the task that its items can be split between people.
   - **Keep the count readable.** Aim for no more tasks than plan steps: a plan of about 20 steps usually gives 10 to 20 tasks. More tasks than steps means you are splitting too fine: batch or merge.
   - **Show the list before writing.** Before writing any task file, show the proposed list (id, title, the plan steps each covers) with the count, and let the user merge or split. Write the files only after they agree. Skip this only when the user already set the granularity.
4. Give each task:
   - a short title and an id
   - the spec section it comes from
   - acceptance criteria that can be checked (a command, a request, a visible result). Once a tasks file exists, these are the only task-level criteria: the plan step keeps a one-line verify and points here, and a step's tasks together must cover that verify
   - dependencies on other tasks
5. Order by dependency, then by risk: put the uncertain or foundational work early.
6. Mark the first task that gives a working end-to-end slice, even if rough.

## Output

**Layout.** Default: one tasks file, `tasks-<short-name>.md` in `docs/tasks/` (the default layout in "Project docs" in AGENTS.md), using the same short name as the plan or spec it comes from, with a table of contents. If the user asks for one file per task, or the tasks will become separate tickets, write a folder instead: `docs/tasks/<short-name>/` holding a `README.md` index and one file per task, `T<NN>-<slug>.md`. What the user asks for now wins over the default. If it is unclear which they want, ask once.

- **Index (`README.md`):** the only place that records status. A table of contents, tasks grouped under milestone headings with each demo outcome, a status line under each milestone heading (`Status: todo`, `in progress`, or `done, demo verified <date>`), one checkbox line per task linking to its file (with the ∥ and ★ marks, the plan step and its dependencies), the spec coverage notes, and the assumptions and open questions. Anyone asking "where are we?" reads this file only.
- **Task file:** what to build, not whether it is done. Title with id, milestone, plan step(s), depends on (links to other task files), spec link, a short "What", a "Checklist" of items if it is a batch, and "Acceptance criteria". No status line. Ids follow build order.
- A task is done when its acceptance criteria pass (for a batch, every item in its checklist). Tick its box in the index; the checklist items in the task file may be ticked as working notes, but the index box is what counts. When the last task of a milestone is ticked and its demo is verified, set that milestone's status line to `done, demo verified <date>`.

Keep tasks short; link to the spec instead of copying it. Group tasks under their milestone headings, each with its demo outcome. Every spec requirement should map to at least one task. Say which ones do not, and why. Tick the tasks as they pass; tick the plan step when all its tasks are ticked. In the single-file layout the tasks file is its own index: the same milestone status lines and task checkboxes live there, and there is no separate `README.md`.

Before writing, check the count against step 3 (no more tasks than plan steps, unless a step had to be split) and check that every plan step is covered by at least one task.
