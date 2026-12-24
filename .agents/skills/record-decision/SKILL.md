---
name: record-decision
description: Records a lasting dummy-ui architecture or product decision in docs/DECISIONS.md and updates related docs. Use when choosing UI structure, API usage, auth display, lint tooling, or reversing an earlier ADR.
---

# Record decision

An ADR (Architecture Decision Record) is a lasting project choice written in `docs/DECISIONS.md`.

## When to write an ADR

Write one when the choice will affect later work, for example:

- folder structure
- API base path or path style
- authentication method, after the user confirms it
- permission display
- lint / build tooling

Skip ADRs for small local refactors.

## Steps

1. Read `docs/DECISIONS.md`.
2. If an existing ADR already covers the choice, follow it. Do not add a duplicate.
3. Append a new section at the end of `docs/DECISIONS.md`:

```markdown
## ADR-{kebab-topic}

**Status:** Accepted

{What was decided and why. What not to do.}
```

4. Add one index row with the same slug id.
5. Update `docs/ARCHITECTURE.md` if folders, routes, or runtime changed.
6. Update the matching file in `docs/rules/` if a coding rule changed.

## Id rules

- Use `ADR-{kebab-topic}` such as `ADR-feature-folders`.
- Do not use sequential numbers.
- Do not renumber old ADRs.
- To reverse a decision, add a new ADR that supersedes the old one. Mark the old status `Superseded`.
