# Code Execution Transparency

State the purpose, origin, and behavior of code generated or executed by a skill, regardless of where the code resides, when it is generated, or how it runs. Make clear what is executed and where the code comes from, including whether it is bundled, generated, inline, or external. Describe the operational scope and relevant side effects.

When evaluating a skill, inspect code blocks in Markdown and instructions that ask the agent to generate or execute code, as well as script files. Distinguish executable instructions from illustrative examples. Compare the documented purpose, origin, and behavior with the implementation and identify gaps or inconsistencies as improvement candidates.

Code provenance helps a reviewer trace the source of code and understand which components and external sources must be trusted.

### Script Self-descriptiveness

Scripts used by a skill must make their purpose, usage, scope of operations, and side effects readily understandable. A bundled script must also be understandable when read independently of the rest of the skill.

When optimizing a skill, inspect each existing bundled `.mjs` script and its documentation. Identify missing explanations and inconsistencies between the documentation and implementation as candidates for improvement. Confirm actual behavior before changing a description, and keep any implementation change within the authorized scope.

#### Script categories

Documentation is required for each category, whether or not the code exists as a physical script file.

| Category | Description |
| --- | --- |
| Bundled Script | A script included in the skill. |
| Generated Script | A script generated at runtime. |
| Inline Script | Code executed directly, such as with `node -e`. |
| External Script | A script located outside the skill. |

For generated and inline scripts, document the operation in the skill's own materials. For external scripts, document their role and operational contract in the skill and refer to the authoritative external documentation when available.

#### Generated and inline script documentation

Explain the purpose and need, language and runtime, generated or inline code and its processing scope, temporary file location when applicable, working directory, file and network I/O, process execution and other side effects, and whether generated files are removed or retained after execution. State explicitly when no temporary file is created.

When a skill generates or executes scripts dynamically, state that fact and its purpose in both `SKILL.md` and `README.md`.

#### Common script documentation

For every script in these categories, document at least the following, including every bundled `.mjs` script.

| Item | What to explain |
| --- | --- |
| Purpose | Why the script exists. |
| Value | What is gained by implementing the operation as a script. |
| Responsibility | The processing within the script's scope. |
| Input | Input formats and arguments. |
| Output | Output formats and exit codes. |
| Working Directory | The working directory used or required. |
| File I/O | Files read, created, modified, or deleted. |
| Network I/O | External communication. |
| Process Execution | External processes started. |
| Side Effects | Other effects of execution. |

For File I/O, Network I/O, and Process Execution, state briefly when the script performs none.

##### Where to document scripts

| Location | Role |
| --- | --- |
| `SKILL.md` | Identify the script, its purpose, when to use it, and important side effects. |
| `README.md` | List scripts and explain their value, usage, and operation contracts. |
| Start of each `.mjs` file | Make the script's purpose and behavior understandable when read on its own. |
| `references/` | Provide detailed specifications when needed. |
