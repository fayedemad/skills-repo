---
name: decisions
description: Use when a choice is made or changed in design or implementation work, to record what was decided and why in one decision log, and to update every part of the design package (plan doc, UI designs, diagrams, task list) that the decision touches. Use it whenever the user says "we decided", "let's go with", "record this", "write down the decision", "change that to", "is everything in sync?", or reports the outcome of a meeting or discussion.
---

# Decisions

If nobody writes a decision down, it gets lost between sessions and argued again. If it changes and only some documents get updated, the documents stop agreeing. This skill covers both: record the decision once, then update everything that depends on it.

## 1. Record it in one place

Keep one log file in the project: `docs/DECISIONS.md` by default (see "Project docs" in AGENTS.md). Look for an existing one first, under other names and folders too (the project root, `adr/`, a decisions section in the plan). If there is none, create it at the default place. If several files could be the log, ask which one it is. Each decision is written there only. Plan docs, handoff notes and task lists cite its id and do not repeat it.

    ### D-012 Use a queue between intake and processing
    Status: decided | proposed | superseded by D-020
    Date: 2026-01-15
    Options: direct call (simple, blocks intake); queue (decouples, one more part); batch job (cheap, slow)
    Choice: queue
    Why: intake must stay fast when processing is slow
    Affects: intake API, worker, retry policy

Rules:

1. Log a decision when it is made, not later. If the user decides in conversation, write it down in the same turn.
2. Give the reason in one line. Without a reason, nobody can fairly reconsider the decision later.
3. Record who decided. A proposal of yours stays "proposed" until the user confirms it.
4. Do not change past entries. To change a decision, add a new entry and mark the old one "superseded by D-xxx".
5. Check the log before suggesting something. If it was already decided or rejected, say so and give the id.
6. Keep entries short. The log holds the outcome. The discussion belongs somewhere else.
7. If the project already keeps decisions somewhere else (an ADR folder, a decisions table in the plan), use that instead of starting a second log.

## 2. When a decision changes, sync what depends on it

A design package can have different parts depending on the project: only a plan doc; a plan and UI designs; a plan, UI designs and a task list; plus diagrams. Update every part that exists in the same turn. Do not say they are in sync until you have checked.

1. List the parts first: plan or build brief, UI designs (design canvas or screens), diagrams, task list or milestones, handoff note. Sync only the parts that exist. Do not create a part the project does not have, and do not add UI work to a project with no UI.
2. Start from the new entry's "Affects" line, then go through the plan doc section by section (overview, scope, tech stack, repository layout, environment, data model, API, core flows, security, milestones, tests, open items) to find everything the change touches.
3. Update the plan doc with small targeted edits. Read the current text first, then replace by block or by search. Replace any wording that restates the old decision with the new id.
4. If UI designs exist, update the screens and navigation the change touches. Read the live files first and build on them, because someone may have changed them. Add screens for new features and update the screen descriptions in the plan.
5. If diagrams exist, redraw or add the ones whose architecture or flows changed. A diagram that still shows the old design is out of date.
6. If a task list or milestones exist, add tasks for new work and remove or reorder tasks the change makes obsolete. Keep a thin working slice first.
7. Check your work: search every part for terms from the old decision (old names, old module names, old screen counts, old milestone numbers) and fix what is left.
8. Tell the user in a few lines what changed. Give links only when asked.

## Other rules

- Record unverified assumptions as open items, not as decisions.
- If the user asks "is everything in sync?", check before you answer, then answer with a table of what is out of date.
