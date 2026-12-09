---
name: verify-before-done
description: Use before saying work is finished, to run the checks and report exactly what was and was not verified. Use it whenever you are about to say done, fixed, working or ready, and whenever the user asks "is it done", "does it work" or "can I ship this".
---

# Verify before done

"Done" means checked, not written. Do the check, then report honestly.

## Before saying done

1. Run what proves it: the tests, the build, the linter, or the app itself for a change users see. Read the output, do not assume.
2. Check the original request again. Does the result do what was asked, including the edge cases that were mentioned?
3. Check what else the change could affect, and run those tests too.
4. If you cannot run a check (no environment, no access), say so.

## How to report

- State what you ran and the result, in a line or two.
- If something failed, say so with the relevant output. Do not report partial success as success.
- If a step was skipped or only partly checked, name it.
- Separate "verified" from "I believe, but did not test".
- When it is done and checked, say that plainly without hedging.

## Rules

- Never claim a test passes without running it.
- Do not weaken or delete a test to make it pass unless the test is wrong, and then say so.
- Leave the workspace clean: remove temporary files you created.
