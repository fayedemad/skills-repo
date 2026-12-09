---
name: spec-to-tasks
description: Use when an approved spec or design needs to become an ordered list of small, verifiable tasks.
---

# Spec to tasks

Turn a spec into tasks someone can pick up and finish without rereading everything.

## Steps

1. Read the spec and its decisions. Do not start until the spec is approved. If it is not, say what is unsettled.
2. List gaps before planning: missing behavior, unclear limits, undefined errors. Ask the user about each. Do not fill them with guesses.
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
