---
name: bug-triage
description: Use when something is broken, to find the root cause before fixing, instead of patching the symptom. Use it whenever the user reports a crash, error, failing test or wrong behavior, or asks for a quick workaround such as wrapping the failure in try/except.
---

# Bug triage

Fix the cause, not the symptom. A fix without a reproduction is a guess.

## Steps

1. **Reproduce.** Get the exact steps, input and error. If you cannot reproduce it, say so and ask for more detail; do not fix blind.
2. **Narrow.** Find where it goes wrong: read the error and stack trace, check recent changes, shrink the input, bisect.
3. **Hypothesize.** State one cause in a sentence and what you would see if it were true.
4. **Test the hypothesis.** Add a log, a check or a small test that proves or kills it. Change one thing at a time.
5. **Find the root cause.** Keep asking why until the answer is something you can change. Stopping at "this value is null" is usually too early.
6. **Fix.** Make the smallest change that removes the cause. Add a test that failed before and passes now.
7. **Check around it.** Look for the same mistake elsewhere, and make sure nothing nearby broke.

## Rules

- Do not add retries, catches or defaults just to hide the error.
- If two attempts fail, stop and rethink the hypothesis instead of trying a third patch.
- Report what the cause was, how you confirmed it, and what you changed. Say what is still uncertain.
