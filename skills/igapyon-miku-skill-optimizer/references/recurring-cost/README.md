# Reduce recurring execution cost

Reduce the cost of recurring Agent Skill operations while preserving expected behavior and quality.

Compare representative operations before and after a change. Include verification and recovery in the comparison when they are part of completing the operation.

- Context consumption
- Token consumption
- File reads
- Tool calls
- Execution time
- Incorrect actions and rework

## Cost categories

| Cost | What it covers |
| --- | --- |
| Non-use cost | Cost of recognizing and selecting the skill before activation, including when it is not selected. |
| Use cost | Cost of reading instructions and references and carrying out the operation. |
| Quality cost | Cost of prevention, appraisal, and failure (PAF). |

## Evaluation metrics

| Metric | What to evaluate |
| --- | --- |
| Instruction Size | Size of `SKILL.md` in bytes. |
| Context Consumption | Total input tokens across the full run. Report cached input tokens separately when available. |
| Execution Cost | Tool calls, file reads, elapsed time, and output tokens across the full run. |
| First-pass Success | Share of runs that produce a verified correct result on the first attempt, before any retry or correction. |
| Recovery | Whether failures are detected, their effects are contained, and an authorized correction yields a verified result. |
| Behavioral Preservation | Whether every required behavior is preserved in the baseline and candidate comparison. |

## Existing design principles

| Principle | Current approach |
| --- | --- |
| Prevention, appraisal, and failure (PAF) | Evaluate the cost of preventing errors through instructions, checking results, and responding to failures. |
| Common Ground | Shorten explanations with standard terms that the intended model applies reliably. |
| Least Collaborative Effort | Reduce total effort, including the work needed to resolve misunderstandings. |
| Progressive Disclosure | Keep routine guidance at hand and direct the agent to additional material when needed. |
| Deterministic Processing | Consider scripts for repeatable, deterministic steps and verify the savings in execution traces. |
| Behavioral Preservation | Preserve activation conditions, prohibitions, exact values, exceptions, and output contracts. |
| Comparative Trials | Compare the baseline and candidate in independent sessions under equivalent conditions. |
| No Change | Keep the baseline when the comparison does not demonstrate improvement. |

## Optimization layers

| Layer | Optimization target |
| --- | --- |
| Semantic understanding | The model interprets the information correctly. |
| Information retrieval | The agent finds and retrieves the information it needs efficiently. |
| Task execution | The agent completes the work correctly and efficiently. |

## Optimization techniques

| Technique | Target |
| --- | --- |
| Common Ground | Use knowledge the intended model can reliably apply. |
| Compaction | Reduce redundant information. |
| Semantic Structuring | Make semantic relationships explicit. |
| [Retrieval-aware Structuring](../retrieval-design/README.md#retrieval-aware-structuring) | Organize information around how agents search for and retrieve it. |
| [Semantic Line Structuring](../retrieval-design/README.md#semantic-line-structuring) | Align units of meaning with the lines returned by search. |
| [Retrieval-aware JSON Formatting](../retrieval-design/README.md#retrieval-aware-json-formatting) | Retrieve complete JSON records through line-based search. |
| Semantic Metadata | Describe the document's role, purpose, and scope. |
| Representation Optimization | Choose the representation that fits the information and its use. |
| Progressive Disclosure | Load information in stages as needed. |
| Separation of Concerns | Separate instructions, data, and processing. |
| Deterministic Automation | Implement deterministic operations in code. |

Semantic Structuring, Semantic Metadata, and separation into structured data apply [Representation Optimization](../skill-design/README.md#representation-optimization).

Evaluate techniques together by the total cost of completing an operation correctly. Use PAF to account for prevention, appraisal, and failure. Apply Least Collaborative Effort to account for the work of both the user and the agent, including resolving misunderstandings and rework.

## Optimization methods

- **Compaction** reduces the amount of text needed to convey the same information.
- **Normalization** standardizes notation and the way equivalent requirements are expressed and organized.
- **Refactoring** improves the skill's internal structure while preserving its behavior.
- **Progressive Disclosure** makes detailed information available when an operation needs it.
- **Automation** moves deterministic operations into scripts.

## Semantic Structuring

Choose a form that reflects the semantic relationships in the information. See [Semantic Structuring](../skill-design/README.md#semantic-structuring).
