# Optimization goals

Start with a concrete operation and the people or agents affected by it. Preserve intended functionality, authorization boundaries and required safeguards. Treat a breach of any of these constraints as a failed candidate.

Assess correctness and recovery first. Evaluate security and transparency in their own right. Consider comprehension, discoverability, maintenance effort and resource use against the user's priorities. For example, an accurate disclosure of a file upload can justify a longer instruction. State what improves, what becomes more expensive, and what remains uncertain. Keep the original when no improvement is supported.

## Balance competing goals

Optimization balances goals that can conflict in a given operation. Compare options against the same evidence and the user's priorities. For each option, identify which goals improve, which become harder to meet, and who bears the cost. Preserve required behavior, authorization boundaries and safeguards across all options.

For example, a longer entry instruction can make a consequential side effect visible at the decision point. Evaluate the added reading alongside the risk of a reader missing the disclosure. Record the chosen option, its downside and the evidence used to verify the decision. See [conflicting checks](../evaluation/static-inspection.md#conflicting-checks).

## Optimization layers

| Layer | Optimization target |
| --- | --- |
| Semantic understanding | The model interprets the information correctly. |
| Information retrieval | The agent finds and retrieves the information it needs efficiently. |
| Task execution | The agent completes the work correctly and efficiently. |
