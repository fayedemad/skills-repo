---
name: design-package-sync
description: Use after a design decision changes, to keep whichever parts exist (plan doc, UI designs, diagrams, task list) consistent with each other.
---

# Design package sync

A design package can have different parts depending on the project: only a plan doc; a plan and UI designs; a plan, UI designs and a task list; plus diagrams. Parts drift apart when a decision changes. Update every part that exists, in the same turn, and never say it is in sync without checking.

## Steps

1. Take inventory first. Find which parts this project has: plan or build brief (doc), UI designs (design canvas or screens), diagrams, task list or milestones, handoff files. Only sync parts that exist. Do not create a part the project does not have, and do not add UI work to a project with no UI.
2. List what the change touches. For the plan doc, walk it section by section: overview, scope, decisions, tech stack, repository layout, environment, data model, API, core flows, security, milestones, tests, open items.
3. Update the plan doc with small targeted edits (read the current text first, then replace by block or find). Add new decisions to the decisions table with a status.
4. If UI designs exist, update the screens and navigation the change touches. Read the live files first and build on them, because the live copy may have changed. Add new screens for new features, and update the screen descriptions in the plan.
5. If diagrams exist, redraw or add them when architecture or flows change. A diagram that still shows the old design counts as stale.
6. If a task list or milestones exist, update them: add tasks for new work, remove or reorder tasks the change makes obsolete, and keep a thin working slice first.
7. Verify: search the plan for terms from the old decision (old claim names, old module names, old screen counts, old milestone numbers) and fix what remains.
8. Tell the user in a few lines what changed. Give links only when asked.

## Rules

- A decision lives in one place and is referenced elsewhere, so later changes touch fewer lines.
- Record unverified assumptions in the open-items section.
- If the user asks "is everything in sync?", check first, then answer with a table of what is stale.
