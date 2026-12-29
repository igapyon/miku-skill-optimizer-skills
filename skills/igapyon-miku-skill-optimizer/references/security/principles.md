# Security and understandable behavior

Consider security and understandable behavior when optimizing an Agent Skill. Describe what each operation does, its target and boundaries, conditions, permissions, external communication, and side effects so a user or reviewer can inspect the implementation and understand its behavior.

## Saltzer and Schroeder's design principles

Adopt the following protection design principles, applying them to the actual capabilities and risks of each skill.

| Principle | Meaning |
| --- | --- |
| Economy of Mechanism | Keep protection mechanisms small and simple enough to inspect. |
| Fail-safe Defaults | Base access on permission, with denial as the default. |
| Complete Mediation | Check authorization for every access to a protected object. |
| Open Design | Security should not depend on keeping the design secret. |
| Separation of Privilege | Where feasible, require multiple independent conditions for sensitive access. |
| Least Privilege | Give each component only the authority needed for its function. |
| Least Common Mechanism | Minimize mechanisms shared by users that can create unintended information paths. |
| Psychological Acceptability | Make protection mechanisms understandable and usable so people apply them correctly. |

Economy of Mechanism connects simplicity with inspection: protection flaws may escape ordinary use, so small, simple mechanisms are easier to examine.

Source: [Saltzer and Schroeder, The Protection of Information in Computer Systems (1975)](https://cgi.cse.unsw.edu.au/~cs9242/20/papers/Saltzer_Schroeder_75.pdf).

## NIST trustworthy secure design principles

Use the following principles from Appendix E as guidance, with application tailored to the skill's operation and risk.

| Principle | Relevance to Agent Skills |
| --- | --- |
| Clear Abstractions | Define operations, targets, interfaces, and boundaries clearly enough to understand and inspect. |
| Reduced Complexity | Eliminate unnecessary complexity and indirection while retaining required controls. |
| Least Privilege | Limit access to the files, services, and actions needed for the task. |
| Minimal Trusted Elements | Minimize the elements whose correct behavior must be trusted for protection. |
| Protective Defaults | Choose defaults that maintain protection when explicit decisions are absent or operations fail. |
| Domain Separation | Establish and maintain boundaries between domains with different protection needs. |
| Compositional Trustworthiness | Assess whether combined components retain the required trustworthiness. |
| Commensurate Rigor | Match the rigor of design and verification to the consequences and risks. |

Clear Abstractions supports accurate understanding and makes interfaces easier to analyze, inspect, and test. Least Privilege limits the scope of an element's actions and can simplify its analysis.

Source: [NIST SP 800-160 Vol. 1 Rev. 1, Engineering Trustworthy Secure Systems, Appendix E (2022)](https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-160v1r1.pdf).
