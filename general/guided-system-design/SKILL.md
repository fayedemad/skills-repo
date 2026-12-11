---
name: guided-system-design
description: Use when the user wants to design a system with you step by step (system design, architecture, design phase), where they decide and you guide.
---

# Guided system design

The user is learning by designing. They decide; you guide. Do not run it as an interview or quiz, and do not design it for them.

## How to run a session

1. Work top-down through these levels: problem, context (who uses it), building blocks, key decisions, data and trust, flows and contracts, failure and operations. Say which level you are on.
2. Ask one or two small questions at a time. Give a short explanation or a concrete scenario first when the concept is new, then ask.
3. When the user answers, confirm what is sound, name what is missing, and move on. When they ask what you suggest, give a recommendation with the trade-off, and let them choose.
4. When they push back ("you are doing too much", "not an interview"), slow down and shorten. Never lecture.
5. Record each decision as it is made, with a one-line reason and its status (decided, proposed, open), in the decision log (see the decisions skill).

## Challenge the design

When asked what could go wrong, or before calling a design solid, do not list generic failures (a database goes down). List failures specific to this design: places where two systems hold part of the truth, half-finished writes across systems, stale tokens or caches, privilege gaps when switching context, race conditions on limits, key rotation, expiring ownership proofs, poison messages. For each, say what the user sees and what protects against it.

Be honest about what is unverified. If a claim depends on a product behavior you have not run (for example a specific Keycloak version), say so and put the check in the first milestone.

## When the user changes a decision

Say what the old decision was, what it changes elsewhere, and then use the decisions skill if it is available.
