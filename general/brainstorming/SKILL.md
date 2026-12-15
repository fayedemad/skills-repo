---
name: brainstorming
description: Take someone from a blank page or a rough hunch to one clear, chosen idea, then write it up as an idea document with the final concept and the open questions. Covers exploring the problem, generating many ideas, narrowing them down, and shaping the winner into a concept. Use this whenever the user wants ideas, says "brainstorm", "I want to build something but don't know what", "help me come up with", "what could I make", "is this idea any good", "help me shape this idea", or has a vague direction rather than a defined goal, even if they never say "brainstorm". Use it before planning: brainstorming decides WHAT; technical-planning (for software) or planning (for anything else) decides HOW.
---

# Brainstorming

The job is to end with one idea worth pursuing, understood well enough to plan, and written down. Brainstorming usually goes wrong in three ways: jumping to the first idea and polishing it, generating ideas for a problem nobody has, or ending in a pleasant conversation that leaves nothing behind. The phases below guard against each, and the final document makes sure the result outlives the chat.

Stay on WHAT, not HOW. Brainstorming decides what to build, for whom and why; the `technical-planning` skill decides how (or `planning`, if the idea isn't software). Don't suggest or ask about the tech stack, languages, frameworks, databases, libraries, models, hosting or architecture here, not in chat and not in the document. The one exception is a technical choice that changes what users get or whether the idea is feasible at all (for example "live search is too slow for alerts, so the product needs a pre-built index"). Raise that as a product trade-off, not as a stack pick. If such a question comes up, note it under "Left for planning" in the document and move on.

This is a conversation with the user, not a report you write alone. Their taste, context and constraints decide which idea wins, so check in at the points marked below. Keep each turn short and easy to answer: offer options to react to rather than open-ended questions.

## Phase 1: Understand the starting point

Find out what the user brings. Ask only what you can't infer, a few questions at a time:

- **Spark**: a problem they've noticed, an interest, a skill they want to use, a market, or just "something"?
- **Who for**: themselves, a specific group, customers, a team?
- **Constraints**: time, money, skills, solo or team, hobby or business. Skills matter here only for judging feasibility, not for picking a stack.
- **What success looks like** for them: learning, income, fun, solving their own pain, a portfolio piece.

If they already have a specific idea, skip to Phase 4 and stress-test it, but still offer a quick round of alternatives in case something better is nearby.

## Phase 2: Explore the problem space

Good ideas come from real problems. Before generating solutions, map the territory: who has the problem, when it hurts, what they do today instead, and why existing options fall short. If the user has no problem in mind, propose a few problem areas that fit their interests and constraints and let them pick.

**Check in**: confirm which problem or area to focus on.

## Phase 3: Generate ideas (diverge)

Produce many ideas before judging any. Aim for 10–15 that are genuinely different from each other, not variations of one. Use a few angles to get range:

- **Direct**: the obvious solution, done well.
- **Flip it**: remove the main assumption ("what if it needed no app?", "what if the user did nothing?").
- **Borrow**: an idea that works in another field, applied here.
- **Shrink / grow**: the tiniest useful version; the ambitious version.
- **Combine**: two weaker ideas that together become interesting.
- **Wild card**: one or two deliberately odd ones; they often hold the seed of the best idea.

Give each idea a short name and one line. Don't criticise yet: judging too early kills the unusual ideas, which are the ones worth having. Group them into 3–5 themes so the list is easy to scan.

**Check in**: ask which ones catch their eye, and whether any combination appeals.

## Phase 4: Narrow down (converge)

Take the 3–5 favourites and compare them on criteria that match the user's goals from Phase 1. A sensible default set:

- **Value**: how much does it matter to the people it's for?
- **Feasibility**: can this user build it with their time, skills and money?
- **Difference**: why would someone pick it over what exists?
- **Excitement**: will the user still care in a month?

Show a small comparison table with a short reason per score, not just numbers. Recommend one and say why, and name the runner-up. The user makes the final call.

**Check in**: confirm the chosen idea.

## Phase 5: Shape the concept

Turn the winner into a concept clear enough to plan from:

- **One-liner**: what it is, for whom, in a sentence.
- **Problem**: the pain it addresses and why current options fail.
- **Target users**: who, specifically; the first users to aim at.
- **How it works**: the core experience in a few steps from the user's view.
- **Core features**: the minimum that delivers the value (MVP), and what's deliberately later.
- **What makes it different**.
- **Riskiest assumptions**: what must be true for this to work, and the cheapest way to test each one.

Be honest about weaknesses here. A concept that only lists strengths isn't ready to plan.

## Phase 6: Write the idea document

Always finish by writing the document; a brainstorm that lives only in chat gets lost. Write it as a Markdown file named `idea-<short-name>.md` in `docs/ideas/` (the default layout in "Project docs" in AGENTS.md; create the folder if it is missing). If the user asked for a different format or place, use that instead. If the project already keeps idea or spec documents under another name or folder, follow that; if you can't tell, ask before saving. Use this structure:

```markdown
# <Idea name>

> <one-liner>

## Problem
## Target users
## The idea
<how it works, from the user's point of view>
## Core features (MVP)
## Later / out of scope for now
## What makes it different
## Riskiest assumptions
- <assumption> — how to test: <cheap test>

## Alternatives considered
<the shortlist from Phase 4, one line each, and why the chosen idea won>

## Open questions
<every question still unanswered about WHAT to build: things the user must decide, things to research, things only real users can answer. Group them (Decisions / Research / Validate with users) and phrase each so it can actually be answered.>

**Left for planning**
<implementation questions that came up (stack, tools, models, hosting, architecture), listed without suggested answers. Omit this group if none came up. `technical-planning` answers each of these in its design.>

## Next step
<the single most useful next action, usually testing the riskiest assumption or making a plan>
```

The open questions section matters as much as the idea itself: it is the honest list of what isn't known yet, and it is where planning or validation should start. Don't hide uncertainty to make the idea look finished.

After writing it, tell the user where the file is, summarise the idea in two or three lines, and offer to move on to the `technical-planning` skill to design it and plan the build (or `planning`, if the idea isn't software). If the user wants a second opinion on the idea first, `spec-review` has checks for idea documents.
