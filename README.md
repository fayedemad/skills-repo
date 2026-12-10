# Skills

Reusable skills for AI coding agents. Plain markdown, not tied to one tool.

Short always-on rules are in `AGENTS.md`. Longer procedures are the skills below.

## Layout

    general/               skills that work for any project
      brainstorming/           go from a blank page to one chosen idea, written up as an idea doc
      planning/                turn a goal into an ordered, checkable plan saved as a plan doc
      guided-system-design/    step-by-step system design where the user decides
      design-package-sync/     keep plan, UI designs, diagrams and tasks consistent
      lean-context/            keep context small in spec-driven work
      decision-log/            record decisions, reasons and what they affect
      spec-to-tasks/           turn an approved spec into small verifiable tasks
      spec-review/             find gaps and contradictions in specs, designs, ideas and plans
      handoff-notes/           leave a short note for the next session
      ask-before-assuming/     ask only about decisions that are the user's
      commit-hygiene/          small focused commits and clear messages
      review-checklist/        review code changes for bugs and risks
      write-tests/             tests that fail when the code is wrong
      local-env/               run, reset, verify and extend a local container stack
      install-missing-tool/    detect the system, ask, install and verify a missing tool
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
