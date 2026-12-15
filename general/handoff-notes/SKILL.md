---
name: handoff-notes
description: Use at the end of a session or before context resets, to write a short note so a fresh session can continue without rereading everything. Use it whenever the user says they are stopping, done for the day, switching sessions, or asks for a summary of where the work stands for later. Also use it to refresh an existing note after changes that touch what it records.
---

# Handoff notes

The next session starts with nothing. Leave it what it needs and no more.

## 1. Check reality before writing
A note written from memory goes stale. Run the checks first and write what they show:
- Version control: current branch, uncommitted files, commits not yet pushed.
- The project's test, build or smoke commands, if cheap. Record what passed and when.
- Anything running that the next session depends on (containers, servers, background jobs).
- Read the existing note. Compare each line with what you just found. Fix or delete lines that are no longer true.

## 2. Write the note
Put it in one file, `docs/HANDOFF.md` by default (see "Project docs" in AGENTS.md), replacing the old note, not appending forever. Look for an existing note first, under any name or folder (for example `STATE.md`, or a note in the project root). If there is none, create it at the default place. If several files could be the note, ask which one it is. Keep it under a page:

- **Goal:** one line on what the work is for.
- **State of the repo:** branch, unpushed commits, uncommitted files, running services, which checks last passed.
- **Done:** what is finished and verified, with the command or test that showed it.
- **In progress:** what is half done, and the exact state it was left in.
- **Known gaps:** what is untested, skipped or deviates from the plan, and why.
- **Next:** the next steps in order, starting with the very next action.
- **Decisions:** the key choices made, each with a one-line reason, or its id from the decision log (see `decisions`).
- **Open questions:** what is waiting on the user or on information.
- **Pointers:** files and commands the next session needs, with paths.

## 3. Keep it current
When later work changes anything the note records (status, a verified item, a gap, a decision, a remote, a tool), re-read the note and update it in the same piece of work.

## 4. Make the next session read it
The project's always-loaded instructions (for example CLAUDE.md or AGENTS.md) should say: "At session start, read the handoff note first." If that line is missing, suggest adding it.

## Rules

1. Be concrete: file names, commands, error messages. "Fix the bug" is useless; "login test fails at auth_test.py:40 because the token expires" is useful.
2. Separate what is verified from what is assumed.
3. Do not paste large content. Point to it.
4. At the start of a session, read this note first, then read only what the next step needs.
5. When the work is finished, say so and clear the next steps.
