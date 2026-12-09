# Skills

Reusable skills for working with Claude.

## Layout

    general/               skills that work for any project
      guided-system-design/    step-by-step system design where the user decides
      design-package-sync/     keep plan, UI designs, diagrams and tasks consistent
      lean-context/            keep context small in spec-driven work
    specific/              skills tied to one setup, one folder per setup
      <setup>/<skill-name>/SKILL.md

## Rules

- One folder per skill, with a `SKILL.md` that starts with `name` and `description` in frontmatter.
- `name` matches the folder name, in kebab-case.
- `description` says when to use the skill, in one sentence.
- If a skill needs extra files (scripts, references), keep them in the same folder.
- A skill that only fits one project or stack goes under `specific/`. If it turns out to be reusable, move it to `general/`.

## Using a skill

Copy the skill's folder into your skills location, or add it as a skill from its `SKILL.md`.
