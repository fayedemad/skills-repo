---
name: review
description: Review code changes for bugs and risks, and settle what happens to the findings. Three modes - `milestone` (end of each milestone, called by implement), `feature` (after a plan's last milestone - whole-change review, fixes, docs in line, plan closed, handoff), or a target (a diff, branch, pull request, commit, file or module) for a review on request. Use it whenever the user asks to review, check, look over, audit, sanity-check or approve code, says "wrap up", "finish the feature" or "is it ready to ship", when implement finishes a milestone or a plan, and on your own just-written changes before calling them done, in any language or stack. Documents (specs, plans, designs) go to spec-review instead.
argument-hint: "[milestone [plan] [number] | feature [plan] | diff, branch, PR, commit or files]"
---

# Review

A review exists to find what the author missed. Reading code and agreeing with it finds almost nothing, so look for how it breaks: which input, state or sequence of events makes it do the wrong thing. A review is finished only when every finding has an outcome: fixed, deferred on purpose, or dropped with a reason.

## Pick the mode

- `milestone [plan] [number]`: the end of one milestone. `implement` calls it.
- `feature [plan]`: after the last milestone of a plan. It closes the feature.
- Anything else: a review on request of what is named (a diff, branch, pull request, commit, files). With no argument, the uncommitted changes; if there are none, ask what to review.

For `milestone` and `feature`, choose the plan and milestone by "Which plan and milestone" in AGENTS.md ("Project docs"). Name both in everything you write: "price-alerts M2", never a bare "M2".

## How every review works

1. **Intent.** Find what the change is for: the plan step and its `verify:`, the tasks' criteria, the pull request description, the commit messages, the request. Write it in one or two sentences. If it cannot be found, say so and review against the most likely reading.
2. **Scope.** Review exactly the change: for a milestone, its commits and files (the task files, the handoff note and `git log` show which); for a feature, everything since the plan was approved. Leave out work from other sessions that happens to be in the working tree.
3. **Who reviews.** Review it yourself, in the main session, while its context is small or medium: the code, plan and test results are already loaded, so nothing is read twice. Make up for not having fresh eyes by reviewing adversarially: for each change, look for the input or sequence that breaks it, and question your own earlier choices. Use a sub-agent only when:
   - the context is large (near compaction) or this session has none of the change loaded: a sub-agent on **Sonnet**;
   - the change is very risky (data loss, security, money, an irreversible step ⚠), or the user asks: a sub-agent on **Opus**.

   A sub-agent gets a tight, self-contained brief: the diff itself, the intent, only the design sections and ADRs the diff touches, `checklist.md` (next to this file) and the report format below. Tell it not to open other files unless a finding needs it, and not to rerun the full test suite when the main session just ran it (give it the result). Check every finding it returns before you report it.
4. **Run the tests, do not write them.** Run the full suite, including the end-to-end and acceptance tests the plan names. A missing or weak test is a finding; it is fixed through `write-tests`, not written during the review.
5. **Look.** Follow `checklist.md`: get the whole picture, look for problems in its order, check the business logic against the rules, the UI only if the change has one (otherwise skip it and do not mention it), then the points for the kind of change. Scale the effort to the change. Where you can, run it: tests, build, type checker, and the changed behavior itself.
6. **Verify each finding.** Read the code or reproduce it. Drop what does not hold up. If you are unsure, it is a question, not a defect.
7. **Rank.** **blocker**: wrong, unsafe, loses data, breaks a criterion, a design rule or a decided ADR. **should fix**: a real problem that will not break things now. **nit**: style or small clarity points; keep them few.

## Fixing findings (every mode)

- Fix blockers first. For a bug, first write a test that fails because of it (`write-tests`), then fix it.
- Do not weaken or delete a test to make it pass unless the test is wrong, and then say so. After two failed attempts at one finding, stop and rethink its cause.
- After the fixes, run the checks again and re-review only what the fixes changed. Run a second full review only when a fix rewrote a module or changed an interface.
- If the review shows the plan or a decision was wrong (a missed case, a bad assumption), say so and update them with `decisions`; do not work around them.

## Mode: milestone

Run after the milestone's demo is verified.

- Scope: this milestone's diff only. Check it against its tasks' criteria, the design's dependency rules and the ADRs the tasks cite. Go through the whole checklist on that diff.
- Who: by step 3 of "How every review works". A shared module, a ★ milestone or a diff of a few hundred lines is not by itself a reason for a sub-agent.
- Tests: if `implement` just ran the full suite on the same code, reuse that result instead of running it again.
- Blockers are fixed now. The milestone is not finished until they are.
- Should-fix findings and nits are not fixed now unless the user asks. List them in the handoff note under "Review findings left (<plan> M<n>)", so `review feature` picks them up.
- If context is too low to review, say so in the handoff note; the review becomes the first step of the next session, before any new task.
- Then hand back to `implement` (design check, handoff, commit).

## Mode: feature

Run when every step of the plan is ticked.

1. **Ready?** Every step is ticked in the plan and the last milestone's demo was verified; with a tasks file, every task is ticked in its index and every milestone's status line there says `done, demo verified`; the project's checks pass now. If not, stop and say what is left.
2. **Review the whole change.** Who reviews: by step 3 of "How every review works". Run every acceptance and end-to-end test; a "Done when" condition with no automated check, and no stated reason to stay manual, is a finding. Start from the "Review findings left" lists in the handoff notes and the plan's Changes log. Do not review each milestone line by line again. Weight the review toward what no single milestone shows: business logic end to end (`checklist.md` section 3), security across the parts and their trust boundaries, how the milestones fit together, whether every "Done when" condition is met, the design's rules and the decided ADRs, and anything beyond the plan's scope.
3. **Let the user decide.** Show all findings in one list, each with a suggested outcome: **fix now** (blockers, cheap should-fixes), **follow-up** (real but outside this feature, or too big now), **won't fix** (with a one-line reason). Fix nothing the user did not choose, and drop nothing quietly.
4. **Fix** the chosen findings (see "Fixing findings"), then run all the checks and the feature's demo again.
5. **Bring the docs in line.** The design matches the code (files, modules, interfaces, config, errors, limits). `docs/design/architecture.md` lists the area, if the project keeps one. The usage doc (`docs/features/<name>.md`) exists for a feature people use, and the README if it lists features. ADR statuses are right. No number, name or path is stated differently in two documents (the docs-set check in `spec-review`).
6. **Close the plan.** Add a dated line under `## Changes` (reviewed, findings fixed, follow-ups). Write each follow-up as one line in `docs/backlog.md` (date, what, why, link to the plan). Set the plan's status to `done`. From here it is history; new work gets a new plan.
7. **Commit and hand off.** Ask before committing (`commit-hygiene`, files staged by name), and separately before pushing or opening a pull request. Rewrite the handoff note (`handoff-notes`): the feature is closed, what was verified and how, what was not, the follow-ups, what comes next.
8. **Learn from it.** If a kind of finding has come up before in this project, suggest a rule for the project's AGENTS.md or a change to the skill that let it through; ask before adding it. Offer `teachme` once for a decision or concept the user may want to understand better.

## Mode: on request

Review the target, report, and fix only when asked. If the change belongs to a plan, also check it against the plan's step and scope.

## Report

```markdown
**Verdict:** ready | ready after small fixes | needs rework
<one or two sentences on why>

**Reviewed:** <mode, plan and milestone if any, the diff range or files> against <the intent and its source>

### Findings
1. **[blocker]** `path/file.ext:42` — <what is wrong>.
   Fails when: <concrete input, state or sequence>.
   Fix: <suggested fix>.
2. **[should fix]** ...
3. **[nit]** ...

### Questions
- <things you are unsure of, as questions>

### Not checked
- <what you did not run or verify>
```

- Order findings by severity. Only report what you can explain with a concrete failure.
- Do not pad with praise or style opinions. A short clean review is a good result.
- After fixes, report each finding's outcome (fixed, deferred, won't fix), the checks you ran and their results.
- `feature` mode ends with: findings by outcome, the checks after the fixes, the docs that changed, what was committed, and what was not verified.

## Related skills

- `implement` calls `review milestone` at the end of each milestone and `review feature` when the plan is done.
- `spec-review` reviews documents (specs, plans, designs) before building; this skill reviews code.
- `write-tests` for the failing test behind each bug fix.
- `decisions` when a finding changes a decision or the plan.
- `commit-hygiene` and `handoff-notes` at the end of `feature` mode.
