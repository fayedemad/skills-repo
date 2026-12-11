---
name: review-checklist
description: Use to review code changes (a diff, branch, pull request, commit, file or whole module) for bugs and risks before they merge or ship, in any language or stack. Use it whenever the user asks to review, check, look over, audit, sanity-check or approve code, after finishing a plan step or feature, and on your own just-written changes before calling them done.
---

# Review checklist

A review exists to find what the author missed. Reading code and agreeing with it finds almost nothing, so look for how it breaks: which input, state or sequence of events makes it do the wrong thing.

Scale the effort to the change: a small fix gets a quick, focused pass; a large or risky change (money, data, auth, migrations, public APIs) gets every section below.

## 1. Know what the change is for

You can't judge correctness without the intent. Find it in the request, ticket, PR description, commit messages, or a `plan-*.md` / `idea-*.md` / spec file if one exists (if the user mentions one you can't find, ask for its name or folder). Write it down in one or two sentences. If the intent can't be found, say so and review against the most likely reading, stating that assumption.

When a plan exists, also check the change against it: does it do the step it claims to, meet that step's check, and stay inside the plan's scope?

## 2. Get the whole picture

1. Read the whole diff first, to see its shape, before judging any line.
2. Then read the code around each change: the full function, its callers, and what it calls. A line that looks fine alone is often wrong in context.
3. Search for other users of anything whose name, signature, behavior or data shape changed. Breakage usually lives in code the diff doesn't show.
4. For a large change, review in a sensible order (data model → core logic → interfaces → UI → tests) and say if it should have been split into smaller changes.
5. If you wrote the code in this session, review it as a stranger would: start from the diff and the intent, not from your memory of why you wrote it.

Where you can, run it: the tests, the build, the linter or type checker, and the changed behavior itself. A finding you reproduced is worth far more than one you suspect.

## 3. What to look for, in this order

1. **Correctness**: does it do what was intended? Trace one normal input through it, then the edges: empty, null, zero, one, many, very large, duplicates, wrong type, wrong order, boundaries (exact limit, one below, one above), dates and time zones.
2. **Failure paths**: what happens when a call fails, times out, or returns something unexpected? Are errors handled, reported, or silently swallowed? Is anything left half done (partial writes, a lock not released, a file not closed)? Does cleanup run on every path?
3. **Concurrency and state**: shared state, races, a retry or job that runs twice, operations that must be atomic, caches that go stale, ordering assumptions between events.
4. **Security**: untrusted input reaching a query, command, path, template or page; missing or wrong permission checks; one user able to reach another's data; secrets in code, config or logs; unsafe defaults; new dependencies that are unmaintained or overly broad.
5. **Data and compatibility**: schema or data changes that are irreversible or lock large tables; old data that doesn't fit the new shape; changes to APIs, events, file formats or config that break existing clients, stored data or other services; missing migration or rollback path.
6. **Performance**: work inside loops (queries, network calls, file reads), unbounded lists or memory, missing pagination or limits, a slow path added to something called often. Only flag what plausibly matters at the real scale.
7. **Tests**: is the new behavior tested, including a failure case? Would the tests fail if the code were wrong, or do they pass regardless (over-mocked, asserting nothing specific)? Were existing tests weakened or deleted?
8. **Operability**: when this fails in production, will anyone know and be able to tell why (useful errors, logs without secrets, metrics where the project uses them)? Can it be turned off or rolled back?
9. **Fit**: does it match the surrounding code, patterns and conventions? Does it duplicate something that already exists? Is anything added that the change didn't need?
10. **Clarity**: names, dead code, leftover debugging, surprising behavior that needs a comment. This comes last because it matters least.

## 4. By kind of change

Apply the matching points on top of the list above:

- **Bug fix**: does it fix the root cause or only the symptom? Is there a test that fails without the fix? Does the same cause exist elsewhere?
- **Refactor**: is behavior truly unchanged? Look for subtle differences in ordering, error handling, defaults and edge cases. Were tests left unchanged? Any feature mixed in?
- **New feature**: edge cases, errors, empty states, permissions; can it be turned off; does it handle the data that already exists?
- **Migration or upgrade**: reversible? safe on real data size? old and new able to run side by side during rollout? Breaking changes in the upgraded dependency handled?
- **Config, infra or dependency change**: effect in every environment, not just one; secrets handled properly; version pinned; license acceptable.

## 5. Report

Use this structure:

```markdown
**Verdict:** ready | ready after small fixes | needs rework
<one or two sentences on why>

**Intent reviewed against:** <the intent you used, and its source>

### Findings
1. **[blocker]** `path/file.ext:42` — <what is wrong>.
   Fails when: <concrete input, state or sequence>.
   Fix: <suggested fix>.
2. **[should fix]** ...
3. **[nit]** ...

### Questions
- <things you are unsure of, phrased as questions, not defects>

### Not checked
- <what you did not run or verify>
```

- **blocker**: wrong, unsafe, or loses data. **should fix**: a real problem that won't break things right now. **nit**: style or small clarity points; keep them few.
- Only report what you can explain with a concrete failure. If you are unsure, it's a question, not a defect.
- Order findings by severity, most serious first.
- Say what you did not check (for example, "did not run the code", "did not review the UI").
- Do not pad with praise or style opinions. If nothing is wrong, say so plainly; a short clean review is a good result.

## After the review

If asked to fix the findings, fix blockers first, rerun the checks, and re-review only what changed. If the review found the plan itself was wrong (a missed case, a bad assumption), say so, so the plan can be updated rather than worked around.
