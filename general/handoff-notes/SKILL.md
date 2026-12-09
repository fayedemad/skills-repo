---
name: handoff-notes
description: Use at the end of a session or before context resets, to write a short note so a fresh session can continue without rereading everything. Use it whenever the user says they are stopping, done for the day, switching sessions, or asks for a summary of where the work stands for later.
---

# Handoff notes

The next session starts with nothing. Leave it what it needs and no more.

## Write the note

Put it in one file (for example HANDOFF.md or STATE.md), replacing the old note, not appending forever. Keep it under a page:

- **Goal:** one line on what the work is for.
- **Done:** what is finished and verified.
- **In progress:** what is half done, and the exact state it was left in.
- **Next:** the next steps in order, starting with the very next action.
- **Decisions:** the key choices made, each with a one-line reason, or an id from the decision log.
- **Open questions:** what is waiting on the user or on information.
- **Pointers:** files and commands the next session needs, with paths.

## Rules

1. Be concrete: file names, commands, error messages. "Fix the bug" is useless; "login test fails at auth_test.py:40 because the token expires" is useful.
2. Separate what is verified from what is assumed.
3. Do not paste large content. Point to it.
4. At the start of a session, read this note first, then read only what the next step needs.
5. When the work is finished, say so and clear the next steps.
