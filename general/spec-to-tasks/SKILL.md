---
name: spec-to-tasks
description: Use when an approved spec, design or feature description needs to become an ordered list of small, verifiable tasks. Use it whenever the user asks for a task breakdown, work plan, backlog, tickets or "what do we build first", even if they do not say "tasks".
---

# Spec to tasks

Turn a spec into tasks someone can pick up and finish without rereading everything.

## Steps

1. Read the spec and its decisions. If the user says it is approved, treat it as approved. If it clearly is not, say what is unsettled.
2. Find the gaps: missing behavior, unclear limits, undefined errors. Sort them in two groups. A blocking gap changes which tasks exist or how they depend on each other (for example, whether login already exists). Ask about blocking gaps, one short list. A non-blocking gap only changes a detail (a limit value, a status code). Do not stop for these: pick a sensible default, write it into the task as an assumption, and list it under open questions. The user needs a plan they can react to, not a questionnaire.
3. Split the work into tasks that each change one thing and can be checked on their own. If a task needs "and" in its title, split it.
4. Give each task:
   - a short title and an id
   - the spec section it comes from
   - acceptance criteria that can be checked (a command, a request, a visible result)
   - dependencies on other tasks
5. Order by dependency, then by risk: put the uncertain or foundational work early.
6. Mark the first task that gives a working end-to-end slice, even if rough.

## Output

One tasks file with a table of contents. Keep tasks short; link to the spec instead of copying it. Every spec requirement should map to at least one task. Say which ones do not, and why.
