# Agent Skill design principles

- Give the model instructions for decisions it needs to make.
- Provide facts and values the model needs as data.
- Delegate deterministic operations to programs.
- Keep explanations brief when the intended model can reliably apply what it already knows.
- Defer details until an operation needs them.

## SKILL.md design principles

| Principle | Requirement |
| --- | --- |
| Minimality | Keep the text to the minimum needed to use the skill. |
| Comprehensibility | Make the skill's purpose and scope clear. |
| Discriminability | Make it clear when to use the skill and when to leave it inactive. |
| Discoverability | Provide a direct route to the details needed for each operation. |

Place detailed procedures, theoretical background, concrete examples, and exception handling in `references/` as needed. Link to the relevant reference from the point in `SKILL.md` where the detail becomes necessary.

Reduce the size of `SKILL.md` at the source without relying on optimizations provided by a particular harness.

## Representation Optimization

Choose the form that best fits the information's semantic properties, who or what will use it, and the purpose it serves.

| Format | Primary role |
| --- | --- |
| Markdown prose | Intent, background, and cause and effect. |
| Markdown headings | Semantic hierarchy. |
| Markdown lists | Parallel relationships in bullets and sequence in numbered lists. |
| Markdown tables | Mappings and conditional branches. |
| YAML front matter | Semantic metadata for the document. |
| JSON | Exact, structured data. |
| JSON Schema | Data structure and constraints. |
| Scripts | Implementation of deterministic operations. |

### Semantic Structuring

Choose a form that reflects the semantic relationships in the information.

| Markdown syntax | Information it conveys to the model |
| --- | --- |
| H1, H2, H3 | Hierarchy and scope. |
| Bullet lists | Parallel relationships and independent items. |
| Numbered lists | Order and execution steps. |
| Tables | Mappings, dimensions for comparison, and conditional branches. |
| Indentation | Containment and subordinate relationships. |
| Bold text | Importance and priority of attention. |
| Code blocks | Boundaries around literals, commands, code, or data to process. |
| Paragraphs | Groups of related ideas. |

When a table maps conditions to outcomes or actions, organize it as a decision table. Make each condition or combination of conditions and its corresponding outcome explicit.

#### Format conversions

Actively change the format when another form better expresses the information.

- Convert prose containing independent items into a bullet list.
- Convert sequential procedures into numbered lists.
- Turn conditional branches into decision tables.
- Split long passages with headings that reflect their hierarchy.
- Convert unnecessary structure back into prose.

For guidance on search results, source lines, and JSON records, see [Retrieval-aware Structuring](../retrieval-design/README.md#retrieval-aware-structuring).

### Semantic Metadata

Use structured metadata where it helps clarify a document's purpose, nature, scope, or prerequisites. Metadata also carries a cost. Keep fields that help readers or runtimes interpret or use the document, and avoid redundant copies of body text or fields without a clear purpose.

#### Front Matter

Use front matter to describe the document as a whole before the reader reaches its body. Include metadata that helps the reader understand the document's purpose, scope, or role. In `SKILL.md`, the description can indicate what the skill does and when it applies.

Semantic Structuring expresses relationships within the body. Front matter supplies the context for interpreting the document as a whole. Follow the metadata schema supported by the intended reader or runtime.

##### Relationship to Semantic Structuring

| Form | Meaning conveyed |
| --- | --- |
| Front matter | The document's overall nature, purpose, and scope. |
| Headings | Hierarchical relationships within the document. |
| Bullet lists | Parallel relationships among items. |
| Numbered lists | Sequential relationships. |
| Tables | Mappings and conditional branches. |
| Prose | Cause and effect, background, and design intent. |

### Separation into structured data

Use JSON for information that an agent and a script can consume directly without interpreting natural-language instructions.

| Information | Examples |
| --- | --- |
| Exact values | Thresholds, settings, and constants. |
| Enumerations | Allowed values, supported formats, and categories. |
| Hierarchical data | Configuration and object structures. |
| Input and output contracts | Parameters and response formats. |
| Mappings | Lookup tables and declarative conversion rules. |
| Validatable data | Test fixtures and data checked against JSON Schema. |

For example, put configuration and allowed values in a JSON file when both the agent and a script need them. Refer to that file from the instructions and use it as the single source of truth.

- Reduce ambiguity in how values and constraints are represented.
- Validate data mechanically against a schema where appropriate.
- Share the same source between the agent and scripts.
- Keep instructions distinct from the data they operate on.
- Reduce duplicate maintenance.
