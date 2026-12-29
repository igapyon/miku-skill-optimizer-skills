# Compaction, normalization and refactoring

- **Common Ground** uses terms the intended model applies reliably. Test unfamiliar terms in context and keep short definitions for local meanings.
- **Compaction** removes repetition. Merge rules only when their scope, timing, exceptions and effects match. Preserve exact literals, examples and commands that determine behavior.
- **Normalization** uses consistent names and formats for equivalent concepts. Map old and new names before editing. Preserve distinct states and externally required spellings.
- **Refactoring** moves related decisions together. Trace each entry point, error path and recovery step through the new structure.
- **Progressive Disclosure** keeps triggers, critical restrictions and routine decisions at the point of use. Link directly to rare procedures. Compare the extra lookups with the reading saved.

For example, keep the requirement to verify the destination before writing beside the write instruction. Move the detailed conflict recovery procedure to a linked section and test that the conflict path reaches it.
