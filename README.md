# Skills

Reusable skills for AI coding agents. Plain markdown, not tied to one tool.

Short always-on rules are in `AGENTS.md`. Longer procedures are the skills below.

## Layout

    general/               skills that work for any project
      brainstorming/           go from a blank page to one chosen idea, written up as an idea doc
      planning/                plan a goal that is not about code
      technical-planning/      design a software change, then lay out ordered build steps
      spec-to-tasks/           split an approved spec or tech plan into small tasks
      decisions/               record decisions and keep plan, designs, diagrams and tasks in sync
      spec-review/             find gaps and contradictions in specs, designs, ideas and plans
      handoff-notes/           leave a short note for the next session
      ask-before-assuming/     ask only about decisions that are the user's
      commit-hygiene/          small focused commits and clear messages
      review/                  review code: after each milestone, the whole feature, or on request
      write-tests/             tests that fail when the code is wrong
      qa-test-planner/         QA test plans, manual test cases, regression suites, bug reports (third-party: softaworks/agent-toolkit, MIT)
      e2e-testing/             run browser tests through Playwright MCP, report pass/fail with evidence, track flaky tests (third-party: mhylle/claude-skills-collection, MIT)
      implement/               build from the plan one task at a time, or a whole milestone as a queue with a handoff note at the end (/implement [task|next|milestone|all])
      local-env/               run, reset, verify and extend a local container stack
      install-missing-tool/    detect the system, ask, install and verify a missing tool
      teachme/                 teach a concept as a saved lesson, researched when not in the chat or project (/teachme <topic>)
    claude/                Claude-only rules, copied to ~/.claude/CLAUDE.md
    specific/              skills tied to one setup, one folder per setup
      <setup>/<skill-name>/SKILL.md

## Rules

- One folder per skill, with a `SKILL.md` that starts with `name` and `description` in frontmatter.
- `name` matches the folder name, in kebab-case.
- `description` says when to use the skill, in one sentence.
- If a skill needs extra files (scripts, references), keep them in the same folder.
- A skill that only fits one project or stack goes under `specific/`. If it turns out to be reusable, move it to `general/`.

## Using a skill

Each skill is a folder with a `SKILL.md`. Tools that support the `SKILL.md` format can load the folder from their skills location. For any other tool, paste the file's contents into its instructions or reference it by path.

For always-on rules, tools that read `AGENTS.md` pick it up from the repo root. A tool with its own file name can import it (Claude Code: put `@AGENTS.md` in `CLAUDE.md`).

### How a skill gets used

- **On its own:** the agent reads each skill's `description` and loads the skill when your request matches it. Saying "brainstorm", "make a plan", "review this", "commit" or "write tests" is usually enough.
- **By name:** to be sure, name it: "use the planning skill", or `/planning` in tools that have slash commands.
- **Handed on:** skills point to each other (technical-planning → spec-review → implement → review). After one step, the agent can go on to the next. You can also ask for the next one yourself.

Skills write their results to files under `docs/`, so the work outlasts the session and the project root stays clean. The names and folders below are defaults, set once in "Project docs" in `AGENTS.md`. If a project uses other names or folders, the agent follows them. If it can't find a file, it asks you for the name, a pattern such as `docs/plans/*.md`, or the folder.

| File | Written by | Read by |
|---|---|---|
| `docs/ideas/idea-<name>.md` | brainstorming | technical-planning, planning, spec-review |
| `docs/plans/tech-plan-<name>.md` (design and build steps) | technical-planning | spec-to-tasks, spec-review, implement, review |
| `docs/plans/plan-<name>.md` (non-code goals) | planning | spec-review |
| `docs/design/design-<name>.md` (one document, high to low level; for small work the design stays in the plan) | technical-planning | spec-to-tasks, spec-review, implement |
| `docs/tasks/tasks-<name>.md`, or a folder `docs/tasks/<name>/` with one file per task and an index | spec-to-tasks | implement, or the person doing the tasks |
| `docs/features/<name>.md` (how to use, run, configure and test it) | implement | anyone using or operating the feature |
| `docs/adr/NNNN-<title>.md` (one decision per file) and `docs/adr/README.md` (index) | decisions | everything that cites a decision by id |
| `docs/lessons/NNNN-<topic>.md` and `docs/lessons/README.md` (index) | teachme | the user, to learn and review |
| `docs/HANDOFF.md` | handoff-notes | the next session, first |

A change has one plan, with other approaches compared inside it. Two plans exist only when both approaches are built and tried; the loser is marked superseded, not deleted (see "One plan per change" in `AGENTS.md`).

## Which skills for which task

Pick the row that fits the work, and skip steps that don't apply. Small work needs fewer steps.

| Task | Skills, in order |
|---|---|
| **New product or feature from scratch** (no clear idea yet) | brainstorming → technical-planning → spec-review → implement (with write-tests, and `review milestone` after each milestone) → review feature (closes the plan, commit-hygiene) |
| **New feature** (you know what you want) | technical-planning → spec-review (if big or risky) → implement (with write-tests, and `review milestone` after each milestone) → review feature (closes the plan, commit-hygiene) |
| **Enhancement to something that exists** | technical-planning (short, in chat) → implement (with write-tests, and `review milestone` after each milestone) → review feature (closes the plan, commit-hygiene) |
| **Bug fix** | reproduce it (AGENTS.md rules) → write-tests (a test that fails because of the bug) → fix → review → commit-hygiene. Use technical-planning for a bug that is large or touches many parts. |
| **Refactor** | write-tests (safety net first) → technical-planning (by-type points for refactoring) → change → review → commit-hygiene |
| **Migration or upgrade** | technical-planning (by-type points for migration) → spec-review → local-env (try it locally) → write-tests → review → commit-hygiene |
| **System design / architecture** | technical-planning → decisions |
| **Spec or requirements handed to you** | spec-review → technical-planning → spec-to-tasks (if you want tickets) |
| **Goal that is not about code** | planning |
| **Decision made or changed mid-work** | decisions (log it, then update the plan, designs, diagrams and tasks) |
| **Review someone's code or a PR** | review |
| **Small change** (a typo, a config value, a one-liner) | make it → check it → commit-hygiene. No plan needed. |

These apply at any point in a task:

| When | Skill |
|---|---|
| The request is vague, could be read two ways, or touches data, production or anything hard to undo | ask-before-assuming |
| You need to start, reset or add to the local stack, or test a new service locally | local-env |
| A command or tool is missing, or the task would change the machine | install-missing-tool |
| You want to learn a concept, pattern or decision ("teach me ...") | teachme |
| You are stopping, switching sessions, or the context is about to reset | handoff-notes (and read the note first at the start of the next session) |

### Not covered yet

Nothing here covers shipping after the PR (release, deploy, checking it after the deploy, rollback). Follow the project's own release process. After it ships, tick off the plan and set the handoff note to "done".

### Command output rule (in AGENTS.md)

AGENTS.md has a "Command output" block: save big test, build and git output to a file, read only the totals and failures, and fall back to the full output when that is not enough. It is an always-on rule, not a skill.

- **Tested:** small fixture (369 lines of output, 8 runs). No measurable difference in tokens, same quality. The output was too small to show an effect. Results are kept locally, not in the repo.
- **Estimated, not measured:** on a large project (about 1M lines, 400 tests) about 80-85% less command output in an output-heavy session, which is about 25-50% of the whole session context. In a light session, 0-5%.
- **Cost:** about 250 tokens of always-loaded text.
- **Not yet verified:** a large-output fixture (20k+ tokens), and whether the agent reruns unfiltered often enough to cancel the saving.
