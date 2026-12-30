# Evidence: delegation rule

Backs: "Do it here or delegate" in `claude/CLAUDE.md` (Models and sub-agents).
Date: 28–30 Dec 2026. Claude Code 2.1.318, claude-opus-5-5 and claude-sonnet-5-5.
Charts: `page.html` (open it in a browser).

## Question

Is it cheaper for the main session to do a medium coding task itself, or to delegate it to a sub-agent on Sonnet? Does it depend on the main session's model and on how large its context already is? And does an "estimate the steps first" rule pick the cheaper option?

## Method

- One task: add a lesson with an interactive visual, tests and registration to a Next.js app (`method/task.txt`). It is about 300–700 added lines and needs test, typecheck and build to pass.
- Five ways of working:
  - **A:** the main session is on Opus and does the task itself.
  - **B:** Opus delegates to a Sonnet sub-agent.
  - **C:** Opus decides with an estimation rule (`method/arm-C.txt`).
  - **D:** the main session is on Sonnet and does the task itself.
  - **E:** Sonnet delegates to a Sonnet sub-agent.
- Two starting contexts:
  - **Small:** about 45k tokens, a fresh session.
  - **Large:** about 145k tokens. A padding session read project files, and each run forked from it with `--fork-session`, so all runs started from an identical context.
- 3 runs for each of the 10 combinations, 25 runs in all. The 5 pilot runs count as the first large-start repeat, so the large start had 15 runs and the small start 10.
- Each run used headless `claude -p` in a throwaway clone. It was reset between runs and limited to a fixed set of allowed tools.
- Cost comes from the CLI's `total_cost_usd` and `modelUsage`. Context and turns come from the session transcripts. Time is the script's wall clock, with likely network stalls removed (time above 60 s in any silent gap over 120 s).

## Results (average cost per run; the range is in `results.json`)

| | Small start | Large start |
|---|---|---|
| A. Opus does it itself | $2.45 | $4.30 |
| B. Opus delegates to Sonnet | $1.61 | $2.62 |
| C. Opus uses the rule | $1.26 | $2.46 |
| D. Sonnet does it itself | $0.75 | $1.72 |
| E. Sonnet delegates to Sonnet | $0.96 | $1.61 |

All 25 runs passed test, typecheck and build. Median growth of the main session's context was 13–39k when delegating, against 30–84k when doing the work itself.

## Conclusions

1. **With Opus as the main session, delegate.** It costs about 35–50% less, and twice as many dollars are saved at the large start.
2. **With Sonnet as the main session and a small context, do the work itself.** At the large start the two options were about even. Delegating keeps the context leaner.
3. **The estimation rule decided correctly, but its counts were wrong.** It delegated in 5 of 6 runs. It estimated 9–12 steps where the runs took 23–47 turns. So the rule in CLAUDE.md decides by the size of the work, not by counting steps.

## Limits

- One task type, two context sizes and three runs per cell. Differences under about 15% are within the spread.
- Quality was checked only as pass or fail. The diffs were not graded blind.
- Dollar figures are API prices. On a subscription they stand for usage-limit spend.

## Files

- `results.json`: one record per run, with cost and tokens by model, context, turns, delegation, checks and the estimate line from option C.
- `page.html`: the charts, as a snapshot.
- `method/`: the run script, the analysis script, the task and option prompts, and the run log. The scripts have paths from the original machine. The raw transcripts and diffs are kept outside the repo, in `C:/Users/Fayed/projects/personal/delegation-test/`.
