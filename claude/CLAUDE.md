@C:/Users/Fayed/projects/personal/skills-repo/AGENTS.md

Never add Co-Authored-By lines, "Generated with Claude Code" footers, or any other mention of AI or Claude in commit messages, PR descriptions, or code comments.

## Keeping my skills repo in sync

Repo: C:/Users/Fayed/projects/personal/skills-repo (ignore any other clone of it).

- After changing a skill in ~/.claude/skills that is also in the repo, or this file, or a file in ~/.claude/agents, show me what changed and ask whether to sync it. Never sync without a yes.
- For a new skill, ask whether it belongs in the repo (general/ or specific/).
- Rules any AI tool can follow go in the repo's AGENTS.md. Claude-only rules go in claude/CLAUDE.md there and in ~/.claude/CLAUDE.md. AGENTS.md is imported above, so ask before editing it too.
- A yes to sync does not mean commit or push. Ask separately.
- If the two copies already differ, show me the difference and ask which one wins.
- Leave ~/.claude/skills/synced alone; claude.ai manages it.

## Models and sub-agents

Delegate only when the task is big enough to be worth it: a sub-agent starts from zero and costs extra. Do quick things yourself.

| Work | Who does it |
|---|---|
| Talking with me, decisions, small edits | main session |
| Planning and design (technical-planning, planning, decisions) | Opus: the main session when it runs on Opus, otherwise a sub-agent on Opus |
| Searching: many files, long logs, web research (for example for teachme) | sub-agent on Haiku |
| Implementing an agreed plan step, writing tests | sub-agent on Sonnet |
| Reviewing a change | main session while its context is small or medium; a sub-agent on Sonnet when the context is large; Opus only for very risky changes (data loss, security, money) or when I ask |
| Hard bugs | sub-agent on Opus with fresh context |

Give each sub-agent a self-contained brief, and check its result before reporting it as done.

### Do it here or delegate

Before work that is more than a few small edits, say in one line whether you will do it here or delegate it, and why, so I can overrule it. Decide by the size of the work and the main session's model, not by counting steps: step estimates come out 3 to 4 times too low.

- Main session on Opus: delegate to a sub-agent on Sonnet when the work means writing about 5 or more files or running a full test, typecheck and build cycle. It costs about 35 to 50% less, and the saving grows with the main session's context.
- Main session on Sonnet, early in a session (context around 50k): do it here. Delegating to another Sonnet costs more.
- Main session on Sonnet with a large context (around 150k): either costs about the same. Delegate to keep the context lean.

Evidence: evidence/delegation-rule/ in the skills repo.
