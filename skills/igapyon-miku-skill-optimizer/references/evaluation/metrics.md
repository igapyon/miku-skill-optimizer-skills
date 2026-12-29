# Evaluation metrics

| Metric | What to evaluate |
| --- | --- |
| Instruction Size | Size of `SKILL.md` in bytes. |
| Context Consumption | Total input tokens across the full run. Report cached input tokens separately when available. |
| Execution Cost | Tool calls, file reads, elapsed time, and output tokens across the full run. |
| First-pass Success | Share of runs that produce a verified correct result on the first attempt, before any retry or correction. |
| Recovery | Whether failures are detected, their effects are contained, and an authorized correction yields a verified result. |
| Behavioral Preservation | Whether every required behavior is preserved in the baseline and candidate comparison. |

For retrieval, record whether a representative search returns the applicable rule and exceptions together. For transparency, identify documented, missing, contradictory and unverified effects. For maintenance, check how many independent copies must change when a rule changes.
