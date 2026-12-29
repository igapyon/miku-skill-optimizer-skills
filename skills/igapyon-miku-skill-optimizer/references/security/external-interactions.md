# External Interaction Transparency

Make external interactions understandable and reviewable. For each operation, explain its purpose, trigger, target or target-selection rule, required authority, data read or sent, effects, and failure behavior. State the working directory when it affects file paths, commands, or generated artifacts. Document what the implementation actually does and keep the description current.

| Interaction | What to disclose |
| --- | --- |
| File and directory I/O | Paths or selection rules, working directory, reads, creation, modification, deletion, and retained artifacts. |
| Process execution | Executable or selection rule, purpose, arguments or their source, working directory, and resulting effects. |
| HTTP and other network traffic | Destinations or selection rules, protocol and applicable methods such as HEAD, GET, POST, PUT, PATCH, and DELETE, data sent, conditions, and remote effects. |
| Browser and UI automation | Target site or application, actions, data entered or retrieved, and operations that change external state. |
| MCP and other connected tools | Server or service, tool purpose and operation, data shared, authority used, and possible external effects. |
| Other services and execution environments | Relevant dependencies, credentials or authority required, data flows, and state changes. |

Distinguish operations that retrieve information from operations that create, change, or delete state, based on actual behavior. Do not infer safety solely from an HTTP method or tool name. Describe how targets are determined when they are configured dynamically, and identify when an interaction is conditional.

State communication and dynamic code execution in both `SKILL.md` and `README.md` as described under Network Transparency and [code execution](code-execution.md). Place operational details where the user and executing agent can find them, and link to an authoritative contract where appropriate. Do not expose secrets in the documentation.

When optimizing a skill, inspect instructions, bundled and generated code, inline commands, and invoked tools for these interactions. Check that the relevant documentation explicitly describes each established operation and compare it with the implementation. Add missing details and correct discrepancies in the documentation to match the actual behavior. Record unverified behavior and dependencies explicitly rather than guessing. Validate the updated descriptions against the evidence and preserve the implementation unless a change is separately authorized. Transparency and review improve confidence; confidence in a particular implementation depends on evidence and verification.


## Network Transparency

For a skill that makes external connections, state the existence and purpose of the communication in both `SKILL.md` and `README.md`. Explain the destination or how it is selected, protocol and applicable HTTP methods, information sent, triggering conditions, and any external state changes. Keep the explanation aligned with the implementation, including communication performed by scripts and invoked tools.
