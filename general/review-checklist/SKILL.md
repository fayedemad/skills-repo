---
name: review-checklist
description: Use to review code changes (a diff, branch, pull request or file) for bugs and risks before they merge. Use it whenever the user asks to review, check, look over or approve code, including your own just-written changes.
---

# Review checklist

A review exists to find what the author missed. Reading code and agreeing with it finds almost nothing, so look for how it breaks.

## Before reading the code

1. Find out what the change is meant to do (the request, ticket or PR description). You cannot judge correctness without the intent.
2. Read the whole diff first, then the code around it. A line that looks fine alone is often wrong in context.
3. If you wrote the code in this session, review it as a stranger would: start from the diff and the intent, not from your memory of why you wrote it.

## What to look for, in this order

1. **Correctness:** does it do what was asked? Trace one normal input through it, then the edges: empty, null, zero, one, many, very large, duplicates, wrong type, wrong order.
2. **Failure paths:** what happens when a call fails, times out, or returns something unexpected? Are errors handled, reported, or silently swallowed? Is anything left half done?
3. **Concurrency and state:** shared state, races, retries that run twice, operations that must be atomic.
4. **Security:** untrusted input reaching a query, command, path or page; missing permission checks; secrets in code or logs; data returned that the caller should not see.
5. **Tests:** is the new behavior tested, including a failure case? Would the tests fail if the code were wrong, or do they pass regardless?
6. **Fit:** does it match the surrounding code and conventions? Does it break callers or contracts elsewhere? Search for other users of anything that changed.
7. **Clarity:** names, dead code, surprising behavior that needs a comment. This comes last because it matters least.

## Report

- Lead with a verdict: ready, ready after small fixes, or needs rework.
- List findings by severity: **blocker** (wrong or unsafe), **should fix**, **nit**. For each, give the file and line, what is wrong, how it fails (a concrete input or situation), and a suggested fix.
- Only report what you can explain. If you are unsure, say it is a question, not a defect.
- Say what you did not check (for example, "did not run the code").
- Do not pad with praise or style opinions. If nothing is wrong, say so plainly.
