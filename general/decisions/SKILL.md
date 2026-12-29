---
name: decisions
description: Use when a choice is made or changed in design or implementation work, to record what was decided and why as one decision record per decision, and to update every part of the design package (plan doc, UI designs, diagrams, task list) that the decision touches. Use it whenever the user says "we decided", "let's go with", "record this", "write down the decision", "change that to", "is everything in sync?", or reports the outcome of a meeting or discussion.
---

# Decisions

If nobody writes a decision down, it gets lost between sessions and argued again. If it changes and only some documents get updated, the documents stop agreeing. This skill covers both: record the decision once, then update everything that depends on it.

## 1. Record it in one place

One decision, one file: `docs/adr/NNNN-<short-title>.md`, numbered 0001, 0002 and so on (see "Project docs" in AGENTS.md). Next to them keep an index, `docs/adr/README.md`, with one line per decision, for example `- [0004](0004-auth-jwt.md) Auth: JWT bearer token (decided)`. Read the index to find a decision and open only the files you need, so a long history stays cheap. Add the new line to the index in the same turn.

Look for an existing log first, under other names and folders too (a `DECISIONS.md`, `adr/`, `docs/decisions/`, a decisions section in the plan). A project that already has one keeps it; offer once to move it into `docs/adr/` and do not move it without a yes. If there is none, create `docs/adr/` at the default place. If several places could be the log, ask which one it is. Each decision is written in its own file only. Plans, designs, handoff notes and task lists cite its id (`ADR-0004`) and do not repeat it.

    # ADR-0012 Use a queue between intake and processing
    Status: decided | proposed | superseded by ADR-0020 | retired (not a real decision, see <design>)
    Date: 2026-01-15
    Options: direct call (simple, blocks intake); queue (decouples, one more part); batch job (cheap, slow)
    Choice: queue
    Why: intake must stay fast when processing is slow
    Affects: intake API, worker, retry policy
    Supersedes: ADR-0009 (only when it replaces one)

Rules:

1. Log a decision when it is made, not later. If the user decides in conversation, write it down in the same turn.
2. Give the reason in one line. Without a reason, nobody can fairly reconsider the decision later.
3. Record who decided. A proposal of yours stays "proposed" until the user confirms it.
4. Do not rewrite a past decision. To change one, add a new file and mark the old one "superseded by ADR-xxxx" in its Status line and in the index. The Status line is the only thing you edit in an old file.
   An existing record that fails the test in rule 7 (a feature detail or a requirement, not a real decision) is retired, not deleted or renumbered, because other documents link to it. Set its Status to "retired (<date>): not an architectural decision. The choice and its reason are in <design or plan link>. Before: <old status>", move its one-line reason into that design if it is not already there, mark it `retired` in the index, and stop citing it as a decision in designs. Retire only with the user's yes.
5. Check the index before suggesting something. If it was already decided or rejected, say so and give the id.
6. Keep each file short, under about 25 lines. It holds the outcome. The discussion belongs somewhere else.
7. Write an ADR only when all three hold: (a) it is a choice, not a requirement (if the user asked for it, or a requirement or earlier ADR settles it, it goes in the goal or design); (b) there are at least two options a competent engineer would really pick, not a weak option invented to fill the list; (c) it is expensive to reverse (stored data or a widely used format, URLs or a public contract, a dependency or framework, the architecture, a project-wide rule). "Someone might argue about it" alone is not enough. Feature contents (algorithms, settings, fields), defaults and thresholds, UI behavior, a flag on one module, a choice that follows from an earlier ADR, and a spike that confirms the plan are not ADRs, even when the user picked between options: they go in the design as a one-line note where they apply. When the user reports a decision that fails this test, record it as that note and say so in one line.
8. When the user decides, the record says only what was chosen: drop "recommended" or "proposed" from its headings. The Status line alone carries the state.
9. If the project already keeps decisions somewhere else (a `DECISIONS.md`, an ADR folder with its own numbering, a decisions table in the plan), use that instead of starting a second log.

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
