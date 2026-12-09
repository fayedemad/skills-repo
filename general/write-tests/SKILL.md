---
name: write-tests
description: Use when writing or improving automated tests: for new code, for a bug fix, or when a change has no test coverage. Use it whenever the user says add tests, write a test, cover this, or reproduce a bug in a test.
---

# Write tests

A good test fails when the code is wrong. A test that passes no matter what gives false confidence, which is worse than no test.

## Steps

1. Look at the existing tests first: framework, file layout, naming, helpers and fixtures. Match them. Do not add a new test framework.
2. State the behavior to test in one sentence ("an expired link returns 410"). Test behavior through the public interface, not internal details that change on refactoring.
3. For a bug fix, write the test first and run it. It must fail for the reason the bug describes. Then fix the code and watch it pass. A test that never failed proves nothing.
4. Cover the normal case, then the edges that break real code:
   - empty, null, zero, one, many, very large
   - duplicates and wrong order
   - invalid or malicious input
   - boundaries (the exact limit, one below, one above)
   - failures from dependencies (timeout, error, bad response)
   - permissions (allowed, denied, not logged in)
   - concurrency or repeated calls, where the code can be called twice
5. One behavior per test, with a name that says what is expected. A failure should point to the cause without reading the test body.
6. Arrange, act, assert: set up, do the one thing, check the result. Assert the specific outcome, not just that nothing crashed.

## Keep tests trustworthy

- No dependence on test order, the clock, the network, random values or shared state. Control time and randomness; fake outside services.
- Prefer real objects over mocks where cheap. Over-mocking makes a test restate the implementation.
- Do not copy the code's logic into the expected value. Use a known, hand-checked answer.
- If a test is flaky, find the cause. Do not add retries or sleeps to hide it.
- Do not weaken or delete a test to make it pass unless the test itself is wrong, and then say so.

## Finish

Run the new tests and the existing ones. Report what you covered, what you left uncovered and why, and the results.
