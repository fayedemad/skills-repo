---
name: ask-before-assuming
description: Use when deciding whether to ask the user or proceed with a default, to ask only about decisions that are really theirs. Use it whenever a request is vague, could be read two ways, or touches data, production systems or anything hard to undo.
---

# Ask before assuming

Too many questions slow the user down; wrong guesses cost more. Pick by the cost of being wrong.

## Ask first when

- the choice changes the user's data, money, accounts or public content, or is hard to undo
- the choice is a product or design decision only the user can make
- the request has two readings that lead to different work
- earlier answers or the existing project contradict what you are about to do

## Proceed with a default when

- the choice is small, reversible, and easy to change later
- the project already shows the convention (naming, structure, style): follow it
- the user already decided it earlier: check the notes, do not ask again

## How to ask

1. Ask one question at a time unless several are tightly linked.
2. State your recommendation and the trade-off, so the user can answer "yes" or "no".
3. Offer two or three concrete options, not an open question.
4. Never ask what you can find out by reading the code, files or notes.

## When you proceed

Say the assumption in one line ("I assumed X, tell me if not") so it can be corrected cheaply. Record it if it matters later.
