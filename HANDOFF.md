# Handoff

Written 2026-12-11 from the state shown by the commands below. Replace this file next time, do not append.

## Goal
Keep the skills repo small and useful (13 skills in `general/`), and test each skill before trusting it. Next: the user wants to create another skill and test it the same way `lean-context` was tested. The skill was not named yet, so ask which one first.

## State of the repo
- Branch `main`, 3 commits ahead of the remote, nothing pushed (push only when asked).
- Uncommitted, left for the user to decide: `general/lean-context/SKILL.md` (rewritten), `README.md` (a lean-context row and a tools/ layout line), `HANDOFF.md` (this file) and the new untracked `tools/skill-bench/` (test harness, about 116 KB).
- Last committed: `0044b5c` file-name fallback, `f5795f2` README usage guide, `6d1e6a5` merged decision-log and design-package-sync into `decisions`, spec-to-tasks into `planning`.
- No Python or Node on this machine. `python` is a Store stub, so skill-creator's scripts (aggregate, viewer, description loop) cannot run. Shell scripts were used instead.

## Done (verified by what ran)
- 15 skills merged to 13. Checked: no references left to the removed names, and every skill's `name` matches its folder.
- README has a "how to use / which skills for which task" guide. AGENTS.md has a "Finding project files" rule (ask the user for the name, pattern or folder when a file cannot be found).
- `lean-context` benchmarked (fresh subagent per run, 3 iterations, about 30 runs). Results are in `iteration-1/benchmark.md` (path below):
  - Old version: no measurable difference in tokens or quality versus no skill.
  - First rewrite: worse than no skill on the trim task (cut 20% and 0% versus 94%) because "ask first" applied to everything.
  - Fixed rewrite (what is in the working tree): cuts 94-95% of what loads every session, same as no skill, and keeps required rules. It costs about 33 more description tokens per session (36 to 69) and about 580 more tokens when loaded.

## In progress
Nothing half done. The `lean-context` question is open: keep the rewrite, or revert to the committed original (`git checkout general/lean-context/SKILL.md README.md`). My recommendation was to revert or keep it as a normal skill, not always-on, because it showed no measurable benefit.

## Known gaps
- Not tested: whether skill descriptions make a skill load on real requests; real `/context` numbers; MCP tool-list savings (probably the biggest cost).
- The "trap" task (a buried IBAN-masking rule) was missed in about 1 run in 5 with or without the skill. The skill's guardrail did not prevent it.
- Sample sizes are small (2 to 5 runs per setup). Treat differences under about 10% as noise.
- Nothing covers shipping after a PR (release, deploy, rollback), and there is no debugging skill. Suggested earlier: one `shipping` skill, debugging as 3 lines in AGENTS.md, and a process map in AGENTS.md. The user said to keep things as they are for now.

## Next
1. Ask the user which skill to create next, and what it should do and when it should trigger.
2. Draft it in `general/<name>/SKILL.md` (frontmatter `name` matching the folder, a short description with trigger phrases).
3. Test it the way `lean-context` was tested: a fixture project, 3 tasks, with the skill and without, 2+ runs each, fresh subagent per run, graded by script from the output files, not from the agents' reports. Include a task that can fail.
4. Keep the description short: it loads every session.
5. Decide the `lean-context` question above, then commit only when asked.

## Decisions
- No new skills unless a test shows a real gap. The user does not want many skills.
- Skills load by description. Always-on guidance goes in AGENTS.md or CLAUDE.md, kept short.
- Commit messages carry no mention of AI or tools (user's global rule). Stage files by name.

## Open questions
- Which skill should be created next?
- Keep, revert or drop the rewritten `lean-context`?
- The harness is now in `tools/skill-bench/`. Commit it, or keep it local?

## Pointers
- Benchmark harness (in the repo, uncommitted): `tools/skill-bench/`. Read its README first; it explains how to test a skill and has fixtures, graders, `new-run.sh`, `summarize.sh` and `results/lean-context.md`.
- Raw run outputs from the first benchmark (temporary, may be cleared): `C:\Users\Fayed\AppData\Local\Temp\claude\s\610132811943\scratchpad\lean-context-bench\iteration-N\`
  - `iteration-N/<task>/<config>/run-K/outputs/project`: each run's result.
- Skill-writing guide: the `skill-creator` skill (the scripts need Python, which is not installed).
- Rules for this repo: `AGENTS.md`. Skill layout and how to use skills: `README.md`.
