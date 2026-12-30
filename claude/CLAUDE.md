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

## Models

The general sub-agent rules are in AGENTS.md ("Sub-agents"). Its model tiers map to: strongest = Opus, mid-tier = Sonnet, cheapest = Haiku.

- Planning and design (technical-planning, planning, decisions): the main session when it runs on Opus, otherwise a sub-agent on Opus.
- Reviews: Opus for very risky changes (data loss, security, money), a feature's final review, or when I ask; otherwise Sonnet.

### Do it here or delegate

Decide by the size of the work and the main session's model, not by counting steps: step estimates come out 3 to 4 times too low.

- Main session on Opus: delegate to a sub-agent on Sonnet when the work means writing about 5 or more files or running a full test, typecheck and build cycle. It costs about 35 to 50% less, and the saving grows with the main session's context.
- Main session on Sonnet, early in a session (context around 50k): do it here. Delegating to another Sonnet costs more.
- Main session on Sonnet with a large context (around 150k): either costs about the same. Delegate to keep the context lean.

Evidence: evidence/delegation-rule/ in the skills repo.
