---
name: add-language
description: Use to add a programming language (Python, Go, Rust, TypeScript, SQL, and so on) as a new lesson track in this app. Use it when the user says "add a language", "add a Python track", "teach Go here", "new language course", or "/add-language <name>". It asks which language and what the learner wants, plans the curriculum, writes the lessons, registers the track and runs the checks.
argument-hint: "[language name]"
---

# Add a language track

A language is a normal lesson track with `group: 'language'`. Everything about how lessons, visuals, quizzes and flashcards work is already built; this skill is the checklist for filling it in. Read `docs/features/learning-tracks.md` once for the overview, and `content/javascript/` (the finished example) for the feel.

## Rules that decide the approach

- **Only JavaScript runs in the browser** (a Web Worker, see `docs/adr/0003-*`). Exercises and `{{try:name}}` snippets are always executed as JavaScript. So for any other language:
  - show code in fenced blocks (` ```python `): read-only, with the normal code styling;
  - do **not** use `{{exercise:...}}` or `{{try:...}}` markers and leave `needsExercises` off in the registry;
  - instead of exercises give a "Predict the result" quiz with a `code` field (it shows the code and asks what it prints), plus "write this yourself" prompts in the text that the learner runs in their own editor or REPL;
  - say so once in the track blurb ("code is read-only here; run it on your machine").
- A TypeScript track is the one exception: its lessons may use runnable snippets only when the code is also valid JavaScript after removing types. Say so in the lesson.
- Every lesson still needs a **visual** (the content test requires `{{viz}}`, `{{widget}}` or `{{diagram}}`), a quiz of 4 or more questions and one interview line.

## Step 1: ask, then plan

Ask (one short message, offer defaults): which language and version; who the learner is (new to programming, or knows another language: which); the goal (interviews, a job, a hobby); how many lessons (default 12 to 14). Do not start writing before the curriculum is agreed.

Curriculum template, fill each part with lessons that fit the language (about 3 to 4 lessons per part):

1. **Foundations**: how the language runs (compiled, interpreted, VM), values and types, control flow, functions, collections, strings.
2. **Core**: the things the language is known for (for example ownership in Rust, goroutines in Go, the GIL and iterators in Python), errors, modules and packages, tooling (build, test, formatter).
3. **Advanced**: concurrency model, memory and performance, standard-library tour, idioms and common mistakes.
4. **Interview**: the most-asked questions of that language, with snippets to predict.

Save the agreed list as a short table in the plan's folder if the user wants it tracked (`docs/plans/`), otherwise just keep it in the conversation.

## Step 2: files to create or change

| What | Where |
|---|---|
| Registry entry | `lib/tracks.ts`: add `t('<id>', { title, icon, blurb, kind: 'lessons', group: 'language', contentDir: '<id>' })` to `TRACKS` (id is lowercase, no spaces). Add `needsExercises: true` only for JavaScript-runnable tracks. Add `hidden: true` while drafting (the track is built and reachable by URL but absent from the menu, home and the main flashcard decks); remove it when the track is ready. |
| Lessons | `content/<id>/NN-<slug>.md`, `n` runs 1, 2, 3... in file order, slugs unique |
| New visuals | `lib/viz/<id>.ts` exporting a `Record<string, VizDef>`, spread into `VIZ` in `lib/viz/index.ts`. Build with `picker`, `numbers`, `text` from `lib/viz/helpers.ts`; frames use the kinds in `lib/viz/types.ts` (array, tree, graph, linear, list, buckets, grid, timeline, eventloop, multi). Generators are pure and have a bounded frame count. |
| New widgets | a `'use client'` component in `components/widgets/`, registered in a plain record file (not the client file) that `components/widgets/index.tsx` spreads, like `components/widgets/js.tsx` |
| Visual tests | `tests/viz-<id>.test.ts` for each generator (final state, frame bound) |
| Flashcards | nothing to do: `lib/cards.ts` builds one deck per track from the lesson `qq`/`qa` and quiz questions. |
| Menu, home, Tracks page | nothing to do: they list the registry; `group: 'language'` puts the track under "Languages". |
| Docs | add the track to `README.md` and `docs/features/learning-tracks.md` (the "built so far" line) |

If you only need a first working version, reuse an existing visual (`{{viz:call_stack}}` works as a stand-in for any "stack of calls" idea) and replace it later. Visuals can reuse generic ones where they fit (for example `bubble_sort`, `call_stack`, the stack/queue and tree frames), but prefer a visual that shows the language's own idea (ownership moves, goroutine scheduling, list vs generator).

## Step 3: the lesson template

```markdown
---
n: 1
slug: how-it-runs
title: How Python runs your code
qq: One-sentence interview question this lesson answers?
qa: The short model answer (2 to 3 sentences). This becomes a flashcard.
quiz:
  - q: What does this print?
    code: |
      x = [1, 2, 3]
      y = x
      y.append(4)
      print(x)
    options: ["[1, 2, 3]", "[1, 2, 3, 4]", "An error"]
    answer: 1
    explain: Why the answer is right, in one or two sentences.
  # 4 or more questions, at least 2 "predict the result" ones with `code`
---
### Problem
Start from a situation that hurts (a bug, a surprise, a slow program).

### Fix
The idea or feature that solves it, explained in small steps with a short snippet.

{{viz:name}}

### Try it
(JavaScript tracks: {{exercise:id}} and {{try:name}}. Other languages: a "write this yourself, then compare" prompt and a fenced answer.)

### Trade-offs
- When it helps, when it costs, what to use instead.

**Interview line:** one sentence the learner can say out loud.

### Check yourself
{{quiz}}
```

Rules: problem first, then the fix, then trade-offs, exactly one `**Interview line:**`. `{{quiz}}` must appear once if there are quiz questions. In YAML, quote any option or text that contains `:`, `[`, `#` or starts with a quote (`options: ["[1, 2, 3]", "An error"]`). Marker names use letters, digits and underscores (no hyphens). Keep the code snippets correct: run them in the real language before writing the expected output (the learner will).

## Step 4: checks (all must pass)

```
npm test          # content test validates every lesson of every track, including the new one
npm run typecheck
npm run build     # note the lesson page first-load size; over 250 kB is a warning (ADR-0021)
```

Then open `/tracks/<id>/` and two lessons in a browser (or headless Edge as in earlier milestones): no console errors, the visual steps to its last frame, the quiz scores. For a JavaScript-runnable track also run one exercise and one `{{try}}` snippet.

## Step 5: finish

Update `docs/HANDOFF.md` if the project uses one. Ask before committing. If this skill itself changed during the work, show the change and ask whether to sync it to the skills repo (`specific/`); never copy without a yes, and never commit or push without a separate yes.
