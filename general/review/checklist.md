# Review checklist

What to look at in a code review, used by every mode of the `review` skill. Scale the effort to the change: a small fix gets a quick, focused pass; a large or risky change (money, data, auth, migrations, public APIs, a shared core module) gets every section.

## 1. Get the whole picture

1. Read the whole diff first, to see its shape, before judging any line.
2. Then read the code around each change: the full function, its callers, and what it calls. A line that looks fine alone is often wrong in context.
3. Search for other users of anything whose name, signature, behavior or data shape changed. Breakage usually lives in code the diff doesn't show.
4. For a large change, review in a sensible order (data model → core logic → interfaces → UI → tests) and say if it should have been split into smaller changes.
5. If you wrote the code in this session, review it as a stranger would: start from the diff and the intent, not from your memory of why you wrote it.

When a plan exists, check the change against it: does it do the step it claims to, meet that step's check, follow the design's dependency rules, respect the decided ADRs, and stay inside the plan's scope?

## 2. What to look for, in this order

1. **Correctness**: does it do what was intended? Trace one normal input through it, then the edges: empty, null, zero, one, many, very large, duplicates, wrong type, wrong order, boundaries (exact limit, one below, one above), dates and time zones.
2. **Failure paths**: what happens when a call fails, times out, or returns something unexpected? Are errors handled, reported, or silently swallowed? Is anything left half done (partial writes, a lock not released, a file not closed)? Does cleanup run on every path?
3. **Concurrency and state**: shared state, races, a retry or job that runs twice, operations that must be atomic, caches that go stale, ordering assumptions between events.
4. **Security**: untrusted input reaching a query, command, path, template or page; missing or wrong permission checks; one user able to reach another's data; secrets in code, config or logs; unsafe defaults; new dependencies that are unmaintained or overly broad.
5. **Data and compatibility**: schema or data changes that are irreversible or lock large tables; old data that doesn't fit the new shape; changes to APIs, events, file formats or config that break existing clients, stored data or other services; missing migration or rollback path.
6. **Performance**: work inside loops (queries, network calls, file reads), unbounded lists or memory, missing pagination or limits, a slow path added to something called often, bundle size over the design's limit. Only flag what plausibly matters at the real scale.
7. **Tests**: is the new behavior tested, including a failure case? Would the tests fail if the code were wrong, or do they pass regardless (over-mocked, asserting nothing specific)? Were existing tests weakened or deleted?
8. **Operability**: when this fails in production, will anyone know and be able to tell why (useful errors, logs without secrets, metrics where the project uses them)? Can it be turned off or rolled back?
9. **Fit**: does it match the surrounding code, patterns and conventions? Does it duplicate something that already exists? Is anything added that the change didn't need?
10. **Clarity**: names, dead code, leftover debugging, surprising behavior that needs a comment. This comes last because it matters least.

## 3. Business logic

Check the rules, not only the code. Take them from the plan, spec, design or tasks.

- **Every rule is built**: each rule and "Done when" condition has code that implements it. Trace each one through the code, not just through one test.
- **No invented rules**: nothing does more, less or differently than the spec says (an extra limit, a silent default, a skipped case).
- **Numbers**: calculations, rounding, units, currencies, time zones and limits match the spec exactly, including at the boundaries.
- **States**: every state change is allowed by the rules; no impossible state can be reached, and nothing gets stuck in a state with no way out.
- **Who may do what**: roles and permissions behave as specified for each kind of user, including the ones the spec forgets (anonymous, admin, the owner of the data).
- **Words match behavior**: labels, messages and docs say what the code actually does.

## 4. UI and accessibility (only when the change has a UI)

If the change touches no screen, page or component a person sees, skip this section completely and leave it out of the report, including "Not checked".

- **States**: empty, loading, error, partial and very long content all show something sensible.
- **Keyboard**: everything works without a mouse; focus is visible and moves in a sensible order; dialogs trap and return focus.
- **Labels and contrast**: controls have labels, images have text alternatives, and text is readable in every theme.
- **Sizes**: small screens and zoom do not break the layout or hide controls.
- **Feedback**: every action shows that it happened or why it failed.

## 5. By kind of change

Apply the matching points on top of the list above:

- **Bug fix**: does it fix the root cause or only the symptom? Is there a test that fails without the fix? Does the same cause exist elsewhere?
- **Refactor**: is behavior truly unchanged? Look for subtle differences in ordering, error handling, defaults and edge cases. Were tests left unchanged? Any feature mixed in?
- **New feature**: edge cases, errors, empty states, permissions; can it be turned off; does it handle the data that already exists?
- **Migration or upgrade**: reversible? safe on real data size? old and new able to run side by side during rollout? Breaking changes in the upgraded dependency handled?
- **Config, infra or dependency change**: effect in every environment, not just one; secrets handled properly; version pinned; license acceptable.
