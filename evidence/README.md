# Evidence

Measurements that back a specific rule or skill in this repo. One folder per piece of evidence. Each folder has a `README.md` that says which rule or skill it backs, and gives the question, method, results, conclusions and limits. Next to it go the data and the scripts that would let someone rerun the test.

When a rule or skill depends on evidence, it names the folder (for example "Evidence: evidence/delegation-rule/"). If a rule changes against its evidence, update or retire the evidence in the same change.

| Folder | Backs | Date | Finding |
|---|---|---|---|
| [delegation-rule](delegation-rule/README.md) | `claude/CLAUDE.md`, "Do it here or delegate" | 2026-12-30 | With Opus as the main session, delegating to Sonnet cost 35–50% less; with Sonnet and a small context, doing the work itself was cheapest. |
