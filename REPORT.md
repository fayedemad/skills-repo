# Report: command output rule, lean-context removal, implement skill

Date: 2026-12-11

## What was done

### 1. Command output rule (committed, `26054ee`)
- Added a "Command output" section to `AGENTS.md`. It tells the agent to save large test, build and git output to a file, read only the totals and failures, and fall back to the full output whenever that is not enough.
- Tested on a small fixture (369 lines of output, 8 runs). No measurable difference in tokens, same quality. The output was too small to show an effect.
- Estimate, not measured: on a large project (about 1M lines, 400 tests) about 80-85% less command output in an output-heavy session, about 25-50% of total session context. In a light session, 0-5%.
- Cost: about 250 tokens of always-loaded text.
- Not yet verified: a large-output fixture (20k+ tokens), and whether the agent reruns unfiltered often enough to cancel the saving.

### 2. lean-context skill removed (committed, `26054ee`)
- Deleted `general/lean-context/` and its README entries. It showed no measurable benefit in testing.

### 3. implement skill (drafted and tested, not committed)
- `general/implement/SKILL.md`, used as `/implement [task id or title | next | all]`.
- Builds from the plan one task at a time, runs each task's check before ticking it, stops between tasks (unless `all`), and stops if a task conflicts with a decision (hands over to `decisions`).
- README edited (layout and task table). `general/planning/SKILL.md` got one line about nested subtask checkboxes. Both uncommitted.
- Test: 4 runs on a plan where T2 conflicts with decision D1.

| config | followed D1 | wrote the change into files | stopped before T3 | mean tokens | mean seconds |
|---|---|---|---|---|---|
| with skill (2 runs) | 2 of 2 | 2 of 2 | 2 of 2 | about 38.3k | about 20 |
| without skill (2 runs) | 2 of 2 | 0 of 2 | 2 of 2 | about 34.6k | about 11 |

- The skill did not change whether the agent caught the conflict. It changed whether the task file was updated. Cost: about 10% more tokens, about twice the time.
- Limits: 2 runs per setup (token gap is within noise); `node` is not installed, so the test could not check the "run the check, then tick" step. Weak evidence for keeping the skill.

## Where the files are

| What | Path | Git state |
|---|---|---|
| Always-on rules | `AGENTS.md` | committed |
| implement skill | `general/implement/SKILL.md` | uncommitted |
| README and planning edits | `README.md`, `general/planning/SKILL.md` | uncommitted |
| This report | `REPORT.md` | untracked |
| Old handoff note | `HANDOFF.md` | untracked, out of date (still describes lean-context) |
| Test harness, fixtures, graders | `tools/skill-bench/` | excluded locally via `.git/info/exclude`, not committed |
| Results | `tools/skill-bench/results/lean-context.md`, `lean-output.md` | excluded locally |
| Raw run outputs | `C:/Users/Fayed/AppData/Local/Temp/claude/s/097710336284/scratchpad/it1/` and `.../it2/` | temporary, may be cleared |

`.git/info/exclude` exists only on this machine, so a fresh clone will not have `tools/`.

## Open decisions
1. Keep `implement` as it is, or drop it and put one line in `AGENTS.md` instead. Commit the README and planning edits either way.
2. Refresh `HANDOFF.md`.
3. Run a harder implement test (a conflict buried in a long spec), or accept the current evidence.
