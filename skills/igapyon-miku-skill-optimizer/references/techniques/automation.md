# Deterministic automation

Use Separation of Concerns to identify decisions, data and repeatable transformations. Keep judgment in instructions, give shared values a single authoritative source, and consider code for deterministic steps.

Trace the current operation before adding a helper. Prefer an existing validator or runtime. Define input, output, errors, scope and recovery. Check target identity and preconditions before mutation. Preserve state on failure and re-read before retrying. Verify uncertain external effects before another attempt.

Document the [code and its origin](../security/code-execution.md). Compare the complete operation including process startup, calls, returned data, errors and maintenance. Keep the simpler approach when a helper adds work without a demonstrated benefit.
