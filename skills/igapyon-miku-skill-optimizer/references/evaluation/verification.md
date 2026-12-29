# Verify an optimization

Record the starting revision and relevant local changes or file digests. Keep competing candidates isolated. Test the smallest set of cases that would expose a loss.

| Change | Evidence |
| --- | --- |
| JSON layout | Parse both versions and compare values. For whitespace-only changes also compare tokens outside insignificant whitespace. |
| Front matter | Parse YAML, check required fields, values and activation boundaries. |
| File move or link | Resolve inbound links, anchors and packaged paths. |
| Documentation | Trace examples and claims to implementation, including indirect effects. |
| Script | Compare arguments, output, exit status, changed files and side effects in an isolated fixture. |
| Instructions | Check exact obligations, activation and non-activation, ordinary results and relevant failure paths. |

Use [comparative trials](trials.md) for competing candidates, consequential behavior changes or measured runtime claims. Keep expected outcomes away from the agent under test. Record unavailable evidence as unverified. A shorter file establishes a size change only.
