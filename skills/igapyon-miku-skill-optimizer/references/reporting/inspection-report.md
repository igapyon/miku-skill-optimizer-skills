# Skill inspection report

Fill one row per perspective. Use **Finding**, **No issue observed**, **Not assessed**, or **Not applicable**. Give a reason for gaps in coverage. Cite each finding using a file and line, a trace, or a test result. Mark expected benefits as estimates until measured.

## Target and scope

- Skill, revision or snapshot:
- Requested operation and constraints:
- Step 1a source evidence and static checks:
- Step 1b baseline operations, conditions and observed results, or reason for skipping:
- Models and reasoning effort actually used:

## Summary

<Most important findings and recommended order of work.>

## Static inspection coverage

For a broad review include all six sections. For a focused review list the selected checks and exclusions, and omit unrelated sections. Count each selected checklist row once, qualifying repeated names by document. Derive counts from the evidence below. Selected must equal Pass + Finding + Unverified + N/A. Excluded checks do not count as N/A.

| Checklist section | Selected | Pass | Finding | Unverified | N/A |
| --- | ---: | ---: | ---: | ---: | ---: |
| Document structure and representation | | | | | |
| README.md and SKILL.md | | | | | |
| Execution and disclosures | | | | | |
| Wording, maintenance and automation | | | | | |
| Protection mechanisms | | | | | |
| Evidence and evaluation | | | | | |
| Total | | | | | |

### Check evidence

| Section and check | Unit or scope | Result | Evidence or reason | Improvement opportunity and verification |
| --- | --- | --- | --- | --- |
| | | | | |

Record results per unit. Group identical results only when every check and its evidence remain identifiable. For a check spanning several units, count Finding if any unit has a confirmed gap, otherwise Unverified if evidence is missing, otherwise Pass if any unit applies, otherwise N/A. Retain all unverified units and reasons even when the aggregate is Finding. A Pass may still have an improvement opportunity.

## Findings by perspective

Summarize the check evidence by perspective. Cite the corresponding checks. Preserve unresolved gaps as Not assessed when no finding is established, or mention them alongside confirmed findings. Distinguish optional improvements from defects.

| Perspective | What to inspect | Status and evidence | Proposed improvement and verification |
| --- | --- | --- | --- |
| Understanding | Purpose, activation, scope, terminology and instructions. | | |
| Discoverability | Reference routing, search results and access to exceptions. | | |
| Execution and reliability | Outputs, contracts, failure detection, recovery and preservation of required behavior. | | |
| Security | Permissions, trust boundaries and protective defaults. | | |
| Transparency | Documented file, process, network and tool effects, code provenance and consistency with implementation. | | |
| Maintainability | Duplication, sources of truth and effort to update and verify. | | |
| Efficiency | Instruction size, runtime tokens, file reads, tool calls, elapsed time and rework when evidence is available. | | |

## Conflicting checks and tradeoffs

| Checks in tension | Affected operation and evidence | Binding requirements | Options, affected parties and preferred choice | Downside and verification |
| --- | --- | --- | --- | --- |
| | | | | |

For each option identify who benefits and who bears added effort or risk. Record material conflicts found during inspection. If the scope revealed none, state the scope checked.

## Verification limits

<State what was inspected statically, what ran, and what remains unverified. Identify any runtime claims that need a comparison.>
