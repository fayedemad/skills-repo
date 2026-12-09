---
name: decision-log
description: Use when a choice is made in design or implementation work, to record what was decided, why, and what it affects, so it is not re-debated later. Use it whenever the user says "we decided", "let's go with", "record this", "write down the decision" or reports the outcome of a meeting or discussion.
---

# Decision log

Decisions get lost between sessions and then get re-argued. Keep one log, one entry per decision, short.

## Where

One file (for example DECISIONS.md) in the project. Create it if missing. Other documents reference an entry by its id instead of repeating it.

## Entry format

    ### D-012 Use a queue between intake and processing
    Status: decided | proposed | superseded by D-020
    Date: 2026-01-15
    Options: direct call; queue; batch job
    Choice: queue
    Why: intake must stay fast when processing is slow
    Affects: intake API, worker, retry policy

## Rules

1. Log a decision when it is made, not later. If the user decides in conversation, write it down in the same turn.
2. Record the reason in one line. A decision without a reason cannot be revisited fairly.
3. Mark who decided. Proposals made by you stay "proposed" until the user confirms.
4. Never edit history. To change a decision, add a new entry and mark the old one superseded.
5. Before suggesting something, check the log. If it was already decided or rejected, say so and cite the id.
6. Keep entries small. Long discussion belongs elsewhere; the log holds the outcome.
