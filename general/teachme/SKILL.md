---
name: teachme
description: Teach the user a concept, pattern, tool or decision as a saved lesson file they can come back to. The topic can be something already in the conversation or project (a decision, an option that was weighed, a term used in a design, a piece of code) or something new, which is researched first. Use it whenever the user says "teach me", "/teachme", "I don't know X", "explain X so I learn it", "I want to understand why we chose X", or asks what a term in a plan, design or decision means and wants to learn it rather than get a one-line answer.
argument-hint: "<topic, or a reference to something in the chat or project>"
---

# Teach me

The user wants to **learn** the topic, not just get an answer: understand the idea, the problem it solves, how it works, where it breaks, and when to pick something else. Write it as a lesson file they can reread, and keep the chat reply short.

Lessons go wrong in three ways: they explain the idea in the abstract with no link to anything the user is working on, they state things that are not true (guessed versions, invented APIs, made-up sources), or they bury the user in everything there is to know. Each step below guards against one of these.

## 1. Find what the topic refers to

The argument may name a topic outright ("teach me CQRS") or point at something ("teach me the thing you chose for indexing", "teach me option 2", "teach me ADR-0014"). Resolve it in this order and stop at the first that fits:

1. **The conversation**: a decision, option, term, diagram or code discussed recently. "The indexing thing" means whatever indexing approach was just discussed.
2. **The project docs**: decision records (read `docs/adr/README.md` first, then only the file you need), the design document, the plan, the idea document. Find them by the "Project docs" rules in AGENTS.md.
3. **The project code**, if the topic is about how something here works.
4. **Nothing local**: a new topic. Research it (step 3).

If the reference could mean two different things, ask one short question naming both. Otherwise say in one line what you understood ("Teaching: the 'needs indexing' marker from ADR-0016").

## 2. Check for an existing lesson

Read `docs/lessons/README.md` (the lesson index), if it exists. If a lesson already covers the topic, extend or correct that file instead of writing a second one, and say so. If the new topic builds on an existing lesson, link to it rather than re-explaining.

## 3. Gather facts, research when needed

- **From the conversation or project:** use the real context: the decision's options and reasons, the project's numbers and constraints, its actual code. This is what makes the lesson stick.
- **Research when** the topic isn't in the conversation or project, or the lesson needs facts that may be outdated or that you are not sure of: library APIs and versions, product limits, pricing, current best practice, quotes, figures.
  - Delegate the searching to a sub-agent on the cheap, fast search model your instructions name (on Claude: Haiku). Give it a self-contained brief: the topic, the angle the user needs, what to bring back (key facts, each with its source URL, and anything the sources disagree on), and to read the pages rather than answer from memory.
  - For a broad or contested topic that needs many sources compared, use the `deep-research` skill if it is available.
  - Check what comes back before using it: drop claims without a source, and prefer official docs and primary sources over blog posts.
- Never invent a source, a URL, an API, a version or a number. If something could not be verified, say so in the lesson.

## 4. Write the lesson

Write for this user at their level: plain words, every term defined the first time it appears, short paragraphs, concrete examples from their project wherever possible. Use this structure, dropping sections that don't fit the topic:

```markdown
# Lesson N: <topic>

**Where it comes from:** <the decision, design section, code or question that led here, linked>
**Other names you'll see:** <synonyms, related pattern names>

## The one-sentence idea
## The problem it solves
<the naive approach first, then the concrete real-world ways it fails>
## How it works
<step by step; a small diagram, SQL or code sketch where it helps, marked as a sketch>
<a table mapping each real-world problem to what happens with this approach>
## Words worth learning
<the 2–4 terms that unlock further reading, each defined in plain words>
## The tricky parts
<where it breaks or gets subtle, and how to handle each>
## How you'll know it's working
<what to measure or check, and when to worry>
## How it compares to the alternatives
<a short table; and when this is NOT the right tool>
## Check yourself
<4–6 questions that test understanding, not recall>
<details><summary>Answers</summary> ... </details>
## Further reading
<only real, verified sources: official docs, well-known books, search terms to use>
```

Keep it as long as the topic needs and no longer. A small topic can be a page. If the topic is too big for one lesson, write the part the user needs now and list the follow-up lessons at the end.

## 5. Save it and link it

- Save as `docs/lessons/NNNN-<short-topic>.md` (numbered in learning order, `0001`, `0002`, ...). Create the folder when the first lesson is saved. If there's no project folder (a general question outside any project), ask where to save it.
- Add one line to `docs/lessons/README.md`, creating it if missing: `- [0003](0003-redis-job-queues.md) Redis job queues: retries, rate limits, workers`.
- If the lesson explains a decision or design section, add a `Lesson:` line to that decision record, or a link next to the design section, so the two find each other. Change nothing else in them.

## 6. Reply briefly

In chat: the lesson's one-sentence idea, two or three lines on what the lesson covers, and the file path. Don't paste the lesson. Offer to quiz the user or go deeper on a part.

## Rules

- Teaching doesn't change decisions. If writing the lesson shows that a decision looks wrong (a fact it rests on is false, a better option was missed), say so plainly and suggest revisiting it with the `decisions` skill; don't edit the decision yourself.
- Separate what is verified from what is your judgment.
- Don't search the web for what the conversation or project already answers; do search for what you'd otherwise be guessing.
