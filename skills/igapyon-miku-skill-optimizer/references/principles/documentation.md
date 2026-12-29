# Explaining a skill

## Order of explanation

Organize a user-facing explanation so readers can understand the skill from its purpose through its technical details.

| Order | Element | What the reader learns |
| --- | --- | --- |
| 1 | Purpose | Why the skill exists. |
| 2 | Value | What the user gains from using it. |
| 3 | Scope | What the skill covers and excludes. |
| 4 | Behavior | What the skill does. |
| 5 | Usage | How to use the skill. |
| 6 | Details | Technical specifications and constraints. |

## README.md and SKILL.md roles

| Aspect | README.md | SKILL.md |
| --- | --- | --- |
| Primary audience | Humans and generative AI. | Generative AI. |
| Purpose and value | Explain them fully. | State them concisely. |
| Design philosophy | Explain background and rationale. | Include what is needed for execution decisions. |
| Usage | Include concrete examples. | Give the minimum instructions needed. |
| Security | Explain security in detail. | State operations and their purposes concisely. |

## Document–Implementation Consistency

Trace each public example from the activation condition to the actual command, arguments, output, exit status and effects. Compare README promises with SKILL.md, front matter, agent configuration, script headers and implementation. Resolve relative links from their containing files and check anchors in the distributed copy.

Correct omissions and stale descriptions within scope. If an implementation appears to exceed the intended authority, report the discrepancy and its evidence before treating that behavior as intended. Mark unknowns explicitly. See [external interactions](../security/external-interactions.md).
