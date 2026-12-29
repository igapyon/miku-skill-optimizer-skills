# Static inspection checklist

## How to use this checklist

Inventory the entry points, operations, documents, scripts, data, dependencies and existing tests in scope. Apply each check to the relevant unit. On a broad inspection account for every row. On a focused inspection state the selected scope and what remains outside it.

For each item record the document and line, operation, or trace supporting the result. Use **Pass** when the evidence satisfies the criterion, **Finding** for a concrete gap, **Unverified** if evidence is missing, and **Not applicable** with a reason when the item does not apply. A heading or file's presence alone does not establish a pass. Assign each finding to the relevant report perspective and cite the checklist row by name.

Apply three questions to each relevant check:

1. **Conformance** — Does the evidence satisfy the requirement?
2. **Optimization opportunity** — Even for a Pass, could another representation, mechanism or workflow improve this operation? Record supported opportunities separately from defects. A possible alternative alone is no reason to fail a check.
3. **Tradeoff** — Compare the alternative with keeping the baseline. Use [conflicting checks](#conflicting-checks) for material conflicts.

Use the [report coverage table](../reporting/inspection-report.md#static-inspection-coverage) to reconcile results with the selected checks. Count named checks in the six inspection sections below. The conflict examples and design map are guidance, not additional checks.

## Document structure and representation

| Check | What to inspect and how to judge it |
| --- | --- |
| H1 | Identify the document's purpose from its title and opening. Flag competing top-level titles if they obscure that purpose. |
| H2 | Scan headings alone. Confirm each main topic or workflow stage can be located and headings describe their content. |
| H3 and deeper | Check parent-child meaning and skipped levels. Retain nesting that expresses real scope. |
| Prose and paragraphs | Use prose for rationale, background and cause and effect. Check each paragraph for a coherent subject. |
| Bullet lists and indentation | Each peer bullet should be an independent item. Nested items should depend on their parent. |
| Numbered lists | Trace the steps in order and confirm prerequisites, transitions and completion conditions are visible. |
| Tables and decision tables | Check column labels, complete mappings, overlapping conditions, precedence and exceptions. If rows are searched individually, verify a row remains usable by itself. |
| Emphasis | Scan bold text and verify it identifies real priority, without hiding required conditions in surrounding prose. |
| Code blocks and literals | Distinguish commands, examples and data. Confirm the boundaries and preserve exact values where spelling matters. |
| Semantic Metadata | Parse front matter against the intended format. Check purpose, nature, scope and prerequisites where relevant. Remove unused fields and redundant prose only when their information is represented adequately. |
| Representation Optimization | Identify who or what consumes the information and for which decision. Check if prose, hierarchy, a list, table, metadata, structured data or code fits that use. |
| Format conversion | Inspect prose for independent requirements, ordered steps, branching conditions and topic boundaries. Try bullets, numbered steps, decision tables or headings on a representative passage. Also try prose for unnecessary structure. Compare clarity and retrieval while preserving scope, order, exceptions and precedence. |
| JSON and schema | Locate exact values, allowed values, mappings and I/O contracts shared by agents and tools. Check the authoritative source and existing schema or tests. Consider moving prose values into shared JSON when both consumers could use it directly. Check whether constraints can be validated mechanically. |
| Semantic Line Structuring | Search representative terms. Each retrieved line should contain a usable unit of meaning, include the condition and action where relevant, and keep independent rules on separate lines. |
| Retrieval-aware Structuring | Compare whole-section reading with actual search excerpts. Check headings, file boundaries, term choices and relevant local links. Flag missing context and redundant reads. |
| Retrieval-aware JSON Formatting | For line-retrieved JSON, check if a complete record fits on one line with its search key and related data. Check outer hierarchy and inspect actual search hits for excessive length or truncation. Try smaller records only if they retain context and preserve the data structure. For a whitespace-only change, verify parsed values and non-whitespace tokens. |
| Packaged references | Resolve links and anchors from their source, and check that files needed at runtime are included in the distributed layout. |

Sources for these checks are [representation](../techniques/representation.md), [retrieval](../techniques/retrieval.md), and [verification](verification.md).

## README.md and SKILL.md

| Document | Check | Evidence to look for |
| --- | --- | --- |
| README.md | Readability and explanation order | A first-time reader and an agent can find purpose, value, scope, behavior, usage and technical details in that order. Record a reason when another order better serves the reader. |
| README.md | Purpose, value and rationale | The opening states the problem and what the user gains. The background explains decisions that affect use. |
| README.md | Scope and examples | Scope and exclusions are clear. Representative examples give the prerequisites, action and expected result. |
| README.md | Security and transparency | Explain external operations and side effects in enough detail for a user to decide whether to run the skill. |
| SKILL.md | Minimality | Measure the source file in bytes. Identify which text supports activation or execution decisions and which detail could be linked. Count source reductions independently of harness features. |
| SKILL.md | Comprehensibility | The purpose, scope and workflow are clear at a glance. Each step states what to do and when to proceed. |
| SKILL.md | Discriminability | The description distinguishes requests that should activate the skill from nearby requests that should leave it inactive. |
| SKILL.md | Discoverability | A decision point links directly to the reference needed there and makes clear when to read it. |
| SKILL.md | Security and transparency | State consequential operations, their purpose and conditions at the decision point, with direct links for details. |
| Both | Consistency | Trace each public example through front matter, agent configuration, instructions and implementation. Compare purpose, scope, activation, arguments, output, exit status, effects and disclosures. |

See [explanation order and roles](../principles/documentation.md) and [SKILL.md design principles](../principles/skill-design.md#skillmd-design-principles).

## Execution and disclosures

Trace each relevant entry point from its trigger through the commands, scripts and tools it invokes, including indirect operations. For each applicable row, compare the implementation with the skill instructions, README, script header and referenced contracts. Record the source location, discrepancy and proposed correction. Mark effects that depend on unavailable implementations or runtime configuration as unverified.

| Check | What to verify |
| --- | --- |
| Purpose, value, trigger and scope | Why the operation runs, what scripting gains, when it runs, and which targets and inputs it can affect. |
| Code provenance | Where bundled, generated, inline and external code comes from. Distinguish runnable instructions from examples. Check that dynamic generation or execution is disclosed in SKILL.md and README.md. |
| Script self-description | Read each bundled script in isolation. From its opening and usage information identify purpose, invocation, scope and side effects. Compare with the code. Flag missing header explanations even if the README supplies them. |
| Documentation placement | Check the README inventory, value, usage and contracts against every script. Check SKILL.md for purpose, use conditions and important effects. For generated and inline code verify local explanations, including why dynamic execution is needed. For external scripts check the local contract and link available authoritative documentation. |
| Execution contract | Entry point, runtime, dependencies, arguments, working directory, input and output formats, exit codes and partial results. |
| File and directory I/O | What is read, created, changed or deleted. Include path resolution, temporary files, retained artifacts and cleanup. |
| Process execution | Executables, argument sources, working directory and indirect effects of launched commands. |
| Network I/O | Service or destination selection, protocol, applicable HTTP methods, data sent, trigger and remote state changes. Check the communication disclosure in SKILL.md and README.md. |
| Browser, MCP and connected tools | Site, application, service or server, operation, data entered or retrieved and state changes. Include UI automation, other services and execution environments. Determine actual effects independently of tool names and HTTP methods. Include the account or authority used when relevant. |
| Permissions and sensitive data | Required permissions, approval conditions, credential source and handling, and whether logs or artifacts retain sensitive data. |
| Secrets in documentation | Inspect examples, commands, headers, references and sample output for exposed credentials or sensitive values. Report locations without reproducing secrets. Use placeholders in proposed corrections. |
| Failure and recovery | Effects of partial failure, cleanup, retry conditions and how uncertain external writes are checked before retrying. |
| Explicit absence | For each bundled, generated, inline and external script, check for an explicit absence statement for each unused capability (file I/O, network I/O, process execution). For generated and inline code also require a statement when no temporary file is created. Unknown effects remain unverified. |

See [code execution](../security/code-execution.md) and [external interactions](../security/external-interactions.md) for documentation requirements. Report confirmed omissions and inconsistencies under Transparency, permission findings under Security, and failure handling under Execution and reliability.


## Wording, maintenance and automation

| Check | What to inspect and how to judge it |
| --- | --- |
| Common Ground | Look for explanations that reliable shared terminology could replace. Identify terms assumed familiar. Check their intended meaning in context and find a definition for local or ambiguous terms. Use a runtime check if reliable interpretation is in doubt. |
| Compaction | Locate repeated rules. Compare scope, timing, action, exceptions and effect before proposing a merge. Preserve distinct obligations and exact literals. |
| Normalization | Trace inconsistent names and formats to their definitions. Consolidate equivalents and retain distinct states and externally mandated spelling. |
| Refactoring | Trace each affected entry point, error path and recovery branch to its authoritative rule. |
| Progressive Disclosure | Check that triggers, restrictions and routine decisions appear at the point of use. Follow a rare path to its detailed instructions. Note any extra lookups. |
| Separation of Concerns | Identify what requires judgment, what is shared data and what can be deterministic. Trace consumers to a single authoritative definition where useful. |
| Maintenance effort | Trace a representative rule change. Count independently maintained copies that must change, identify their locations and compare with a shared definition. Distinguish generated copies from manual edits. |
| Deterministic Automation | Find repeated deterministic steps and any existing helper or validator. Check input, contract, mutation guard, recovery and full-operation cost before proposing a new helper. |

Sources are [skill design](../principles/skill-design.md), [text techniques](../techniques/text.md), and [automation](../techniques/automation.md).

## Protection mechanisms

| Check | What to inspect and how to judge it |
| --- | --- |
| Economy of Mechanism and Reduced Complexity | Trace the protection path. Identify extra layers, duplicated guards and assumptions that make review difficult. |
| Fail-safe Defaults and Protective Defaults | Trace missing approval, invalid target and failure branches. Confirm the protected action stays blocked where authorization or a precondition is missing. |
| Complete Mediation | Trace each entry and retry path to the relevant authorization check, including indirect operations. |
| Open Design and Clear Abstractions | Predict purpose, target and effects from the interface and compare with the actual operation. Check that a reviewer can understand protection boundaries and interfaces from the design and implementation. Identify behavior that depends on secrecy of design or unclear inputs. |
| Separation of Privilege | Identify sensitive actions where additional independent conditions are feasible and warranted. For required conditions, identify where each is enforced and whether a single input bypasses both. |
| Least Privilege | Compare requested permissions, paths, accounts and operations against those required for each task. |
| Least Common Mechanism and Domain Separation | Trace shared mutable state, caches, credentials and working areas across trust boundaries. Identify sharing that could be removed or narrowed. Check that one domain cannot affect another beyond the documented interface. |
| Psychological Acceptability | Walk through defaults, prompts and failure messages as a user. Check whether the safe action is easy to recognize and take without bypassing controls. Check that the requested decision, effects and recovery action can be understood. |
| Minimal Trusted Elements | Identify components, configurations and dependencies trusted for protection. For each, ask whether it can be removed from the trusted set or given a narrower role without losing protection. |
| Compositional Trustworthiness | Check that each boundary and delegated permission still holds when they are combined. |
| Commensurate Rigor | Match review and proposed tests to consequences. Record which controls can only be established through runtime verification. |

See the [security principles](../security/principles.md). Apply the execution checks to each script category and each applicable operation. For script documentation, also check the purpose, value and responsibility of the script and the division of detail between SKILL.md, README.md, script header and reference.

## Evidence and evaluation

| Check | What to inspect and how to judge it |
| --- | --- |
| Baseline identity | Record revision and local changes or digests for all relevant artifacts. Check the model policy and record the actual model and effort for each phase, including any deviation. |
| Behavioral preservation | List required triggers, exclusions, values, commands, outputs, authority boundaries and recovery behavior. Map each material requirement to a check. |
| Verification method | Choose an assertion or source comparison where possible. Use independent runtime trials for claims that depend on actual agent behavior. Record skipped checks. |
| Scope of trial | Select representative normal, boundary and failure cases. Use equivalent conditions and separate fixtures. Keep expected results out of the agent input. |
| Observations and costs | Record instruction bytes and available input, cached input, output, tool calls, reads, time and rework. Report verified first-attempt successes over total trials, detected failures, verified recoveries without unintended changes and escaped defects separately when available. Report unmeasured values. |
| Inspection cost and coverage | Allow the reads and tokens needed for adequate evidence. Separate inspection effort from recurring target costs. Before proposing a shorter inspection, identify what evidence and coverage it would retain or lose. |
| Total cost | Include selection cost even when the skill is not used. Account for reading and execution, and use PAF for prevention, appraisal and failure. Include user and agent effort through correction and final verification. Count each expense once. |

See [verification](verification.md), [trials](trials.md), [metrics](metrics.md), [cost](cost.md), and the [model policy](../model-policy/README.md).

## Conflicting checks

When checks favor different choices, record both findings. For each conflict cite the affected operation and evidence, the binding requirements, feasible choices, who benefits and who bears each added cost or risk, the preferred choice and its downside, and how to verify the decision. Preserve required behavior, authorization boundaries and safeguards. Let the user's priorities guide tradeoffs within those constraints. Keep the baseline when evidence does not support a change.

| Possible conflict | How to decide |
| --- | --- |
| Minimality versus clarity or disclosure | Identify what the reader needs at the decision point. Keep triggers, permissions and consequential effects visible there. Measure extra reading if details are moved. |
| File splitting versus self-contained retrieval | Compare a full section read with representative search hits. Preserve applicable conditions and exceptions in each retrieval unit or provide a direct route to them. |
| Single source of truth versus visibility | Identify the authoritative rule and any necessary short summary. Check that linked detail is accessible at the decision point and that copies cannot drift silently. |
| Line independence versus concision | Read the retrieved line by itself. Include the prerequisite or exception it needs and compare against locating that context through a link. |
| Automation versus simplicity or reduced privilege | Compare the full operation before and after, including new dependencies, privileges, code provenance, maintenance and recovery. |
| Safety checks versus usability or execution cost | Identify required safeguards first. Compare only candidates that preserve them, using representative successful and failed operations. |

See the [optimization goals](../principles/optimization.md). Record material tradeoffs in the [inspection report](../reporting/inspection-report.md).


## Design decisions covered by this checklist

Use this map when adding or changing a design principle. Give each retained decision an observable check or a directly linked criterion. Preserve the meaning when several decisions share a check. Record an intentionally retired or superseded decision in the design material with its reason and update the map.

| Design area | Where it is checked |
| --- | --- |
| README and SKILL roles, explanation order and script self-description | [Document roles](#readmemd-and-skillmd) and [execution and disclosures](#execution-and-disclosures). |
| Semantic Structuring, Semantic Metadata, structured data and format conversions | [Document structure and representation](#document-structure-and-representation). Each source form and proposed form must express the same scope, order and rules. |
| Retrieval-aware Structuring, Semantic Line Structuring and JSON formatting | [Document structure and representation](#document-structure-and-representation). Compare relevant whole passages and search results. |
| Common Ground, Compaction, Normalization, Refactoring, Progressive Disclosure, Separation of Concerns and Deterministic Automation | [Wording, maintenance and automation](#wording-maintenance-and-automation). |
| Network Transparency, Code Execution Transparency, Code Provenance and External Interaction Transparency | [Execution and disclosures](#execution-and-disclosures). Inspect bundled, generated, inline and external code. |
| Saltzer and Schroeder and selected NIST principles | [Protection mechanisms](#protection-mechanisms). |
| Meaning, retrieval and execution, model policy, verification and total cost | [Evidence and evaluation](#evidence-and-evaluation), informed by findings from the preceding sections. Retain the baseline where no option demonstrates a supported improvement. |
| Conflicting goals and beneficial tradeoffs | [Conflicting checks](#conflicting-checks) and the report's tradeoff table. |
