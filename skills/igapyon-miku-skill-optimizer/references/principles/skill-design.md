# Agent Skill design principles

- Give the model instructions for decisions it needs to make.
- Provide facts and values the model needs as data.
- Delegate deterministic operations to programs.
- Keep explanations brief when the intended model can reliably apply what it already knows.
- Defer details until an operation needs them.

## SKILL.md design principles

| Principle | Requirement |
| --- | --- |
| Minimality | Keep the text to the minimum needed to use the skill. |
| Comprehensibility | Make the skill's purpose and scope clear. |
| Discriminability | Make it clear when to use the skill and when to leave it inactive. |
| Discoverability | Provide a direct route to the details needed for each operation. |

Place detailed procedures, theoretical background, concrete examples, and exception handling in `references/` as needed. Link to the relevant reference from the point in `SKILL.md` where the detail becomes necessary.

Reduce the size of `SKILL.md` at the source without relying on optimizations provided by a particular harness.
