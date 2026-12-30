---
name: implement
description: Use to build from an approved plan or task list, one task at a time, checking each before moving on. Use it when the user says implement, build, "do task 3", "next task", "continue the plan" or "/implement". Optional argument - a task id or title, "next" (default), "milestone" (optionally with a plan and a name or number), or "all". Also use it for "implement milestone 2", "implement price-alerts milestone 2", "do the next milestone" and "continue".
argument-hint: "[task id or title | next | milestone [plan] [name or number] | all]"
---

# Implement

Build from `tech-plan-*.md`, `plan-*.md` or `tasks-*.md` one task at a time, so the file always shows where the work stands. Find the file by the rules in AGENTS.md ("Project docs"); plans are in `docs/plans/` and task lists in `docs/tasks/` by default. If there is no plan and the work is more than a small change, offer `technical-planning` first. For a one-line change, skip all of this and just make it and check it.

## Pick the work

First choose the plan, by "Which plan and milestone" in AGENTS.md ("Project docs"): the plan named in the argument, else the one the handoff note names, else the only approved plan with unticked steps, else ask; with no answer, the approved plan changed most recently, said before any code is touched. Milestone numbers and task ids belong to one plan, so name both in every report, handoff note and commit message: "price-alerts M2", "price-alerts T05".

Then read where the work stands. With a tasks folder, read its index (`docs/tasks/<name>/README.md`) and nothing else to pick the work: it holds every task's box and every milestone's status. Open a task file only for the task you are about to build. With a single tasks file, that file is the index; with no tasks file, the plan's steps are.

Then the work inside that plan:

- No argument or `next`: the first unticked task whose dependencies are ticked.
- A task id or title: that task. If its dependencies are not done, say so and ask whether to do them first.
- `milestone`, `milestone <name or number>`, or "the next milestone": every unticked task of that milestone, as a queue (see below). With no name, the first milestone that has an unticked task.
- `all`, or several milestones named together: every remaining task of those milestones, as an orchestrated run (see "Orchestrated run"), milestone after milestone.

If the argument matches nothing or several tasks, list the candidates and ask.

## The queue

For `milestone` and `all`, build the queue before touching code:

1. List the milestone's unticked tasks and put them in order: dependencies first, then the ones marked ∥ or ★ as the plan says, then by risk. A task whose dependency is in another milestone that is not done blocks the queue: say so.
2. Show the queue in one short list (ids, titles, order) and the milestone's demo outcome, then start. Do not wait for approval unless something is unclear or blocked.
3. Run the tasks one after another with the steps in "For each task". After each task, print what is left ("Queue: T05, T06, T07 left"). The index is the real queue: a task is out of the queue when its box in the index is ticked, so a stopped queue resumes from the first unticked task there.
4. Stop the queue at the first failure that two attempts did not fix, a conflict with the plan or a decision, a question only the user can answer, or when context is running low. At a stop, leave the exact state in the task file and the handoff note, and say how to resume.
5. Sub-agents: each one starts from zero and pays a fixed start-up cost (system prompt, tools, rules) before it reads a line of the task, so give them work worth that cost.
   - **Small tasks** (about an hour or less, a few files): build them in the main session, or send consecutive small tasks to **one** sub-agent as a batch it works through in order, ticking each in the index as it passes. Never one sub-agent per small task.
   - **Large tasks**, including independent tasks (∥) that are large and alike, such as batches of lessons: **one** sub-agent for the milestone, working through them in order. Split them between several sub-agents only when the user asks, or when the work does not fit one agent's context; say so before launching.
   - Every brief is self-contained: the task files as the spec, and the exact design sections and code files to read, so the agent does not explore. Ask it to save test output to a file and report only the totals and failures.
   - Check each result before ticking it.

## Orchestrated run

For `all` or several milestones. The main session orchestrates and keeps its own context small: it does not write the code, it briefs, checks and decides. Model names below are for Claude Code; other tools use their nearest equivalents.

1. At the start, show the milestones in order with their demo outcomes, and ask once whether to commit after each milestone, and separately whether to push. Without a yes, leave the changes uncommitted.
2. For each milestone, in order:
   - **Build.** One sub-agent (Sonnet) builds the whole milestone from a self-contained brief: the task files as the spec, the design sections and code files to read, the project's check commands, and any setup the handoff note names (for example a scratch build folder or a browser-test helper). It follows "For each task" and steps 1 and 3 of "Finish a milestone", ticks tasks in the index as they pass, saves test output to files, and reports what it changed, the check totals, what it could not verify, and any question it could not settle. One milestone, one build sub-agent: split a milestone between several only when the user asks, or when it does not fit one agent's context, and say so before launching.
   - **Verify.** The main session reruns the project's checks itself (exit codes and totals, not full output) and spot-reads the diff. It never ticks a milestone on a report alone.
   - **Review.** A fresh sub-agent that did not write the code runs `review milestone <plan> <number>` on the diff: Sonnet by default, Opus for risky changes (data loss, security, money).
   - **Decide.** The main session settles the findings. A blocker goes back to a build sub-agent with the finding as its brief, then Verify and Review again for that fix. A question only the user can answer stops the run. Then the main session checks the design against the code (step 3 of "Finish a milestone"), rewrites the handoff note, commits and pushes as agreed in step 1, and starts the next milestone.
3. Sub-agents cannot ask the user. A sub-agent that hits a question reports it and stops; the main session asks the user, or decides when the answer is not the user's to give.
4. Stop the run as in step 4 of "The queue". The handoff note is rewritten after every milestone, so a stopped run resumes from the first unticked task in the index.
5. A project rule of "one milestone per session" means one milestone per build sub-agent in an orchestrated run. The main session may run several milestones while its own context stays small; when it grows large, stop at the next milestone boundary and hand off.
6. After the last milestone, run `review feature <plan>` with a fresh sub-agent on Opus for the whole-change review; the main session settles its findings with the user.

## Start of a milestone

Before the first task of a milestone, or after a gap since the last session:

1. Read the handoff note (`docs/HANDOFF.md`) if there is one. Treat it as a claim, not a fact.
2. Check reality against it: version control state, and the project's test, type-check and build commands. If they disagree with the note (failing checks, files no one mentioned, work by another session), say so and ask before continuing.
3. If the previous milestone's demo was never verified, say so and offer to verify it first. If its review was not done (the handoff note says so), run `review milestone` for it first.

## For each task

1. Read the task, its acceptance criteria (the task's own, or the plan step's `verify:` when there is no tasks file) and any decision it cites (open that file in `docs/adr/`; read the index only to find one). If the plan links a design document (`docs/design/design-<name>.md`), read only the parts the task touches: the folder structure, dependency rules and module interfaces for the code you will add or change. Read nothing else until the task needs it.
2. If the task is vague or the criteria cannot be checked, ask one short question (`ask-before-assuming`). Do not guess at something that is the user's to decide.
3. Make the smallest change that meets the criteria. Put new files where the design's folder structure says and follow its dependency rules. Work through its subtasks (nested checkboxes) in order. Follow `write-tests` when the task adds or changes behavior.
4. Run the task's check, and the existing tests for what you touched. Report what you ran and the result.
5. Tick the task only after the check passes, in the index (the tasks folder's `README.md`, or the single tasks file). That box is the task's status; do not keep a second status in the task file. When a tasks file is used, also tick the plan step once all its tasks are ticked. Set the milestone's status line to `in progress` when its first task is ticked. If it fails, fix it. After two failed attempts, stop and rethink the cause (AGENTS.md).
6. Say in one or two lines what changed and what comes next.

## When to stop

- **Between tasks:** for a single task or `next`, stop and wait for the user's OK. For a queue (`milestone` or `all`), keep going until the queue is empty or a stop rule in "The queue" applies.
- **The plan is wrong, or a task contradicts a decision:** stop. Do not work around it. Record the change with `decisions` and update the plan, the design and the tasks, then continue.
- **The task needs something outside scope** (a new dependency, a schema change, touching data or production): ask first.

## Docs

For a new feature that people use or operate, create `docs/features/<name>.md` from `feature-doc-template.md` (next to this file) before or with the first task, and keep it current as tasks finish. It is a usage and operation doc: how to use, run, configure and test it. Contracts stay in the design and reasons in the ADRs; link to them. Skip it for tiny or internal-only changes. If a task changes behavior that a doc describes, update that doc in the same change (see "Docs" in AGENTS.md). If the code adds or changes a folder, module, interface, config entry or error that the design describes, update the design in the same change.

## Finish a milestone

When the last task of a milestone is ticked:

1. Verify the milestone, not only its tasks. Write the demo check as an automated end-to-end test where the plan's testing strategy says so (`write-tests`), in the project, not a scratch folder; where it cannot be automated, write the manual steps in the feature doc. Then run the project's full checks, including the earlier end-to-end tests, and the milestone's demo outcome (open the pages or run the commands, and look for errors). Report what passed and what you did not verify. Tick the plan steps that are now complete, and set the milestone's status line in the index to `done, demo verified <date>` (or `done, demo not verified` with the reason).
2. Run `review milestone <plan> <number>`. The milestone is not finished until its blockers are fixed; the other findings go into the handoff note as that skill says.
3. Check the design against the code: every file, module, type, config entry and limit the milestone added or changed is in the design document (and a new area is in `docs/design/architecture.md`, if there is one). Fix the design before going on; a fact that is only in the plan's Changes log is a gap.
4. Rewrite the handoff note (`handoff-notes`). It must say which plan and milestone finished or, if not finished, the exact state, what was verified and how, the review's findings left, gaps, decisions, and **Next: the first task of the next milestone, with its plan and file path**.
5. Ask whether to commit, and separately whether to push. Never do either unasked. In an orchestrated run, use the answers given at its start.
6. **Stop here**, unless this is an orchestrated run, which goes on to its next milestone. Do not start the next milestone in the same session when the project's rules say one milestone per session (AGENTS.md or the handoff note). Otherwise ask whether to continue. End with: "Start a new session and run /implement milestone."

## When the work is done

When every step of the plan is ticked, run `review feature <plan>`. It reviews the whole change, settles the findings with the user, brings the docs in line, sets the plan to `done`, and handles commit and handoff. Do not set the plan to `done` here.
