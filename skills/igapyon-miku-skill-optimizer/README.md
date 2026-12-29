# Skill Optimizer

Optimize an Agent Skill so users can predict its effects and agents can find the right instructions, apply them correctly and recover from failures.

## Value and scope

A rule can be easy to read yet hard to find. A short procedure can hide a network call. The optimizer identifies such problems, proposes or applies scoped changes, and reports the evidence for each improvement.

Use it with an existing skill, its documentation, data, scripts and tests. Choose a focused review or a broader assessment of [optimization goals](references/principles/optimization.md). General editing and questions about this tool fall outside automatic activation.

## Behavior and permissions

The optimizer reads relevant local files and may search version history or traces. A review or proposal is read-only. An edit request permits scoped file changes. Verification may launch local tools and create temporary fixtures. Identify the working directory, affected paths and cleanup policy before checks that write files.

The core procedure requires no network requests or dynamic script generation. Authorized model trials can send prompts, fixture contents and evaluation evidence to the configured model provider through Codex. Inspect the configured provider, destination and data scope before running. Target code may have additional effects. Review [external interactions](references/security/external-interactions.md) before exercising them.

## Usage

- “Use igapyon-miku-skill-optimizer to review this skill's network disclosures. Return findings only.”
- “Optimize this skill's rule table for line-based search. Preserve all values and check the result.”
- “Compare these two procedures on the same fixture and report first-pass success and recovery.”

The report identifies the issue, change, evidence, remaining uncertainty and tradeoffs. A verified disclosure can justify additional text. Unsupported changes can be rejected.

## Technical details

Start with [SKILL.md](SKILL.md) for the routing table. See [model policy](references/model-policy/README.md) and [trial design](references/evaluation/trials.md) for model-backed comparisons.

### Developer scripts

Live test subprocesses inherit the parent environment, including any available credentials or provider settings. Inspect the environment before running. Live tests copy Codex auth.json into separate temporary homes for the skill and evaluator. Both homes are removed during normal cleanup, including when setup throws. The --keep-temp option retains only case workspaces. Forced termination can interrupt cleanup. Treat retained test traces and fixtures as sensitive.

The following Node.js modules under `tests/` support maintenance. Run from the repository root. See the [test guide](tests/INDEX.md) for arguments and examples.

| Module | Purpose and contract | Effects |
| --- | --- | --- |
| run-codex-prompt-tests.mjs | Repeatable prompt evaluation. Accepts case, model, sandbox fixtures and run options. Prints cases in dry runs or a summary in live runs. Nonzero on errors or failed checks. | Reads cases and skill files. Live runs invoke Git and Codex, may use the configured model service, and retain prompts, traces and results under the chosen output directory. |
| harness-lib.mjs | Shared file and trace checks. Accepts paths, case data and events, returns hashes, parsed data or assertions, and throws on invalid input. | Reads local files. No network or subprocesses. |
| harness-lib.test.mjs | Checks failure detection with Node's test runner. Reports test results and fails the run on regression. | Local test data only. No network or subprocesses. |

## Compaction and total quality

Compaction starts by reducing what the model reads on every run. Too much removal can weaken expected behavior, and the same prompt can yield different results across runs. Keep a short instruction when it measurably improves behavior. Use checks to detect remaining deviations and correct the result when needed. Judge a change by the quality of the delivered result and the total cost of getting there, including checks and rework.

The prevention, appraisal, and failure (PAF) model gives us a way to account for those costs. Instructions added to prevent errors carry a recurring context cost. Tests and result checks are appraisal costs. Fixes before delivery are internal failure costs, and defects that reach the user are external failure costs. Compare alternatives against the required final quality and the time, tokens, and rework they consume. Include the cost of unnecessary checks or retries when they occur. [ASQ, Cost of Quality](https://asq.org/quality-resources/cost-of-quality/)

Manufacturing's average outgoing quality is a useful analogy for evaluating what leaves the process after inspection and correction. For an Agent Skill, measure first-pass correctness, defects caught and corrected, and defects that escape. The analogy does not assume that agent outputs are production lots or that checks catch every defect. [NIST, Average Outgoing Quality](https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc243.htm)

## Shared knowledge and references

Clark and Brennan's **common ground** describes the knowledge participants can rely on when they communicate. Their **principle of least collaborative effort** counts the work on both sides, including the effort to resolve misunderstandings. In information theory, **compression with side information** is a related analogy. Information available to the receiver can reduce what must be sent. A model's familiarity with a term cannot guarantee that it will apply the intended meaning. [Clark and Brennan, Grounding in Communication](https://www.cs.cmu.edu/~illah/CLASSDOCS/Clark91.pdf) · [MIT, Information Theory, chapter 7](https://www.ocw.mit.edu/courses/6-441-information-theory-spring-2016/pages/lecture-notes/)

**For this optimizer**, the runtime text carries the decisions needed in each run. This README holds the rationale, including PAF and average outgoing quality above. The trial reference holds details needed for larger comparisons. We keep a short explanation near an instruction when a term alone does not give the intended behavior.

**For a target skill**, use a standard term if the intended model reliably applies it. Otherwise give a short definition or point to the authoritative edition and section when that material is needed only sometimes. Keep target-specific values, exceptions, output requirements, and checks explicit. DITA's **content reference** is an established example of maintaining common text at a single source. For a skill, compare the cost of reading a reference against the cost of keeping a small explanation inline. [OASIS DITA, Content inclusion](https://docs.oasis-open.org/dita/v1.1/OS/archspec/conref.html)
