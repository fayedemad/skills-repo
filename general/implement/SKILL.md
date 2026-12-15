---
name: implement
description: Use to build from an approved plan or task list, one task at a time, checking each before moving on. Use it when the user says implement, build, "do task 3", "next task", "continue the plan" or "/implement". Optional argument - a task id or title, "next" (default), or "all".
argument-hint: "[task id or title | next | all]"
---

# Implement

Build from `tech-plan-*.md`, `plan-*.md` or `tasks-*.md` one task at a time, so the file always shows where the work stands. Find the file by the rules in AGENTS.md ("Project docs"); plans are in `docs/plans/` and task lists in `docs/tasks/` by default. If there is no plan and the work is more than a small change, offer `technical-planning` first. For a one-line change, skip all of this and just make it and check it.

## Pick the task

- No argument or `next`: the first unticked task whose dependencies are ticked.
- A task id or title: that task. If its dependencies are not done, say so and ask whether to do them first.
- `all`: the remaining tasks in order, one after the other.

If the argument matches nothing or several tasks, list the candidates and ask.

## For each task

1. Read the task, its acceptance criteria (the task's own, or the plan step's `verify:` when there is no tasks file) and any decision it cites (open that file in `docs/adr/`; read the index only to find one). If the plan links a design document (`docs/design/design-<name>.md`), read only the parts the task touches: the folder structure, dependency rules and module interfaces for the code you will add or change. Read nothing else until the task needs it.
2. If the task is vague or the criteria cannot be checked, ask one short question (`ask-before-assuming`). Do not guess at something that is the user's to decide.
3. Make the smallest change that meets the criteria. Put new files where the design's folder structure says and follow its dependency rules. Work through its subtasks (nested checkboxes) in order. Follow `write-tests` when the task adds or changes behavior.
4. Run the task's check, and the existing tests for what you touched. Report what you ran and the result.
5. Tick the task, and its subtasks, only after the check passes. When a tasks file is used, also tick the plan step once all its tasks are ticked. If it fails, fix it. After two failed attempts, stop and rethink the cause (AGENTS.md).
6. Say in one or two lines what changed and what comes next.

## When to stop

- **Between tasks:** stop and wait for the user's OK, unless they said `all` or "keep going". With `all`, stop at the first failure, conflict or question.
- **The plan is wrong, or a task contradicts a decision:** stop. Do not work around it. Record the change with `decisions` and update the plan, the design and the tasks, then continue.
- **The task needs something outside scope** (a new dependency, a schema change, touching data or production): ask first.

## Docs

For a new feature that people use or operate, create `docs/features/<name>.md` from `feature-doc-template.md` (next to this file) before or with the first task, and keep it current as tasks finish. It is a usage and operation doc: how to use, run, configure and test it. Contracts stay in the design and reasons in the ADRs; link to them. Skip it for tiny or internal-only changes. If a task changes behavior that a doc describes, update that doc in the same change (see "Docs" in AGENTS.md). If the code adds or changes a folder, module, interface, config entry or error that the design describes, update the design in the same change.

## When the work is done

Set the plan's status line to `done`. Offer `review-checklist` on the whole change, then `commit-hygiene`. Do not commit unless asked. If a handoff note exists, update it (`handoff-notes`).
