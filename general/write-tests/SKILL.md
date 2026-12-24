---
name: write-tests
description: Use when writing or improving automated tests: for new code, for a bug fix, for a refactor that needs a safety net, or when a change or a whole area has no test coverage. Use it whenever the user says add tests, write a test, cover this, improve coverage, set up testing, reproduce a bug in a test, or when a plan step needs tests, in any language or framework.
---

# Write tests

A good test fails when the code is wrong and passes when it is right, for a reason a reader can see. A test that passes no matter what gives false confidence, which is worse than no test. Everything below serves that one aim.

Scale the effort to the job: one test for a one-line fix, a test plan for a new module or an untested area.

## 1. Learn the setup

Before writing anything, look at what exists: test framework, runner command, file layout, naming, helpers, fixtures, factories, fakes, and how CI runs the tests. Match all of it. Do not add a new framework or style next to an existing one.

Once you know where tests run (step 1b), run the existing suite once before changing anything, so you know what already fails. A failure you inherit is not one you caused, and you should say so rather than fix it silently.

If the project has no tests at all, pick the standard framework for the language and stack, keep the setup minimal, add one command to run the tests, and tell the user what you chose.

## 1b. Ask where to run the tests

Before running anything, ask the user where the tests should run, because the answer changes what can be tested and what is safe to do:

- **Locally**: on this machine, with local services (a local database, containers, fakes). Fast and safe to reset; good for unit and most integration tests. If the project has a local container stack, the `local-env` skill covers starting, resetting and checking it.
- **A dev or test environment**: a shared dev, test, staging or preview server, a remote container, or CI. Closer to the real system; needed when tests depend on services, data or config that only exist there.

Offer the two options in one short question, with your recommendation based on what you saw in step 1 (for example, "local: there's a docker-compose with a test database"). Skip the question only when the answer is already known: the user said it earlier, the project's docs or agent rules say where tests run, or the task is pure logic with no outside dependencies, where local is the only sensible choice; then state where you're running them.

If they choose a dev environment:

- Ask how to reach it (URL, command, CI job) and which data the tests may use, unless the project docs already say.
- Treat it as shared: use your own test data, don't wipe or reset shared data, and clean up what you create. Ask before anything destructive or slow (load tests, migrations, bulk data).
- Never run tests against production, even if asked to "just check quickly"; point to a dev or staging environment instead.
- Don't put real credentials into tests or test files; use the environment's test accounts or secrets from its config.

If the chosen place isn't available (no local database, environment down, no access), say so and ask whether to set it up, switch, or write the tests now and run them later. Don't report tests as passing if they never ran.

## 2. Decide what to test

Test **behavior**, not implementation: what the code promises to its callers (inputs, outputs, side effects, errors), through its public interface. Tests tied to internal details break on every refactor without catching bugs.

State each behavior in one sentence before writing it ("an expired link returns 410"). If you can't, the behavior isn't clear yet; find out what it should be before testing it.

Spend effort where failure would hurt most: money, data loss, security, permissions, anything hard to undo, logic with many branches, and code that has broken before. Simple pass-through code needs little or no testing.

If a plan, spec or idea document exists, take the behaviors from its "done" conditions and checks, so the tests prove the plan was met.

## 3. Choose the level

Use the cheapest level that can catch the bug:

- **Unit**: one function or class, no real I/O. Fast; good for logic, calculations, parsing, edge cases.
- **Integration**: several parts together with real dependencies where practical (a real test database, real files). Good for queries, wiring, serialization, and anything where the bug lives *between* parts.
- **End-to-end**: the system as a user or client uses it. Slow and more fragile; keep a few for the most important flows, not for every edge case. When a plan exists, its testing strategy names them: the acceptance checks for its "Done when" conditions and the milestone demos. Put them where it says, runnable with one command, and commit them; a demo script left in a scratch folder is lost to every later check.

A healthy suite has many unit tests, a fair number of integration tests and a few end-to-end tests. Mocking a database to unit-test a query proves nothing about the query; that belongs in an integration test.

## 4. By kind of work

- **Bug fix**: write the test first and run it. It must fail for the reason the bug describes. Then fix the code and watch it pass. A test that never failed proves nothing.
- **New code**: cover the main success path, then the edges and failures below. For a feature behind a switch, test both on and off.
- **Refactor**: before touching code, make sure tests pin down the current behavior (characterization tests, even if the behavior looks odd). They must pass before and after, unchanged. If a test has to change during a refactor, behavior changed.
- **Untested legacy area**: start with a few broad tests at the public boundary that capture today's behavior, then add focused tests where you plan to change things.
- **Migration or data change**: test with realistic data, including old formats, missing fields and the largest realistic size; test that rollback works if there is one.

## 5. By kind of code

- **Pure logic**: table-driven or parameterized tests over many inputs. Property-based tests fit where a rule holds for all inputs (round-trips, sorting, totals).
- **APIs and services**: status codes, response shape, validation errors, auth (allowed, denied, not logged in), and that one caller can't see another's data.
- **Data and queries**: real test database; empty tables, duplicates, nulls, ordering, pagination edges, and transactions that fail halfway.
- **UI**: test what the user sees and does (text, roles, clicks), not component internals. Cover loading, empty, error and success states.
- **Async, jobs and concurrency**: retries, timeouts, a job running twice, two requests at once, out-of-order events. Wait on conditions, never on fixed sleeps.
- **CLI and scripts**: exit codes, output, bad arguments, missing files.

## 6. Cover the edges that break real code

After the normal case:

- empty, null, zero, one, many, very large
- duplicates and wrong order
- invalid or malicious input
- boundaries: the exact limit, one below, one above
- failures from dependencies: timeout, error, bad or partial response
- permissions: allowed, denied, not logged in
- repeated or concurrent calls, where the code can run twice
- time: time zones, end of month, leap days, daylight-saving changes, if the code touches dates

## 7. Write each test well

- One behavior per test, with a name that says what is expected ("rejects expired token"). A failure should point to the cause without reading the test body.
- Arrange, act, assert: set up, do the one thing, check the result. Assert the specific outcome, not just that nothing crashed.
- Keep setup short and visible; hide only irrelevant detail in helpers or factories.
- Don't copy the code's logic into the expected value. Use a known, hand-checked answer.

## 8. Keep tests trustworthy

- No dependence on test order, the real clock, the network, random values or shared state. Control time and randomness; fake outside services at the boundary.
- Prefer real objects over mocks where cheap. Over-mocking makes a test restate the implementation and pass even when the code is wrong.
- Each test cleans up after itself or uses isolated data, so tests can run in any order and in parallel.
- If a test is flaky, find the cause. Do not add retries or sleeps to hide it.
- Do not weaken or delete a test to make it pass unless the test itself is wrong, and then say so.

## 9. Check that the tests can fail

For important tests, prove they catch the bug: break the code on purpose (flip a condition, remove a check, return a wrong value), confirm the test fails, then restore the code. A test that still passes against broken code is testing nothing. Coverage percentage shows what ran, not what was checked, so don't treat it as the goal.

## Finish

Run the new tests and the full existing suite. Report:

- what behaviors you covered, and at which level
- what you deliberately left uncovered and why
- where they ran (locally or which environment)
- the results, including any failures that existed before you started
- anything you could not run (for example, tests that need a service you don't have)

If a plan file exists, tick the matching step only after the tests pass.
