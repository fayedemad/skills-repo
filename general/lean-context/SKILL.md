---
name: lean-context
description: Use in spec-driven or document-heavy work to keep context small without losing quality: read what the task needs, avoid wasted reads.
---

# Lean context

Specs, plans and docs fill the context fast. Save tokens by removing waste, never by skipping context the task depends on. Quality comes first.

## Free savings (always do these)

1. After an edit succeeds, do not read the file back. Re-read only when the edit failed or the file may have changed.
2. When a tool returns a very large result, save it to a file and query the file. Do not paste it into the conversation.
3. Batch independent calls in one step, and make several edits in one call where the tool allows it.
4. Do not repeat file contents in replies. Refer to a file by name and section, and keep replies short.
5. Keep a small state file (for example STATE.md): decisions made, what is done, what is next, open questions, one line each. Update it as work completes. After the context fills or resets, read it first instead of rereading the whole spec.
6. Put each decision in one place and reference it, so later changes touch fewer lines.

## Targeted reading (use with the guardrails below)

7. Start with the outline or table of contents. To find something, search first, then read a small range around the hit.
8. If the spec has an index that says what to read for which task, use it. If a big spec has none, create a short one and keep it current.
9. For a broad sweep across many files, delegate it if your setup allows (a separate agent or a search tool) so one pass reads everything and returns the conclusion with file paths. Ask for any constraints it saw, and open the key files yourself before relying on its summary for a decision.

## Guardrails: when to read more

- Always read the decisions section and the section the task is about, plus anything they reference (contracts, schemas, shared rules).
- Read the whole document for anything cross-cutting: a consistency pass, a review, an audit, a change to a decision, or a task that touches several sections.
- If you are unsure whether a section matters, read it. A missed constraint costs more than the tokens.
- If a summary or a search result looks incomplete or contradicts something you know, read the source.
- If a rule here does not fit the task, ignore it.
