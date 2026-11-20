# coding.error-handling

## Applies When

- Planning, implementing, verifying, or reviewing changes to software that calls functions, components, or external services that can fail
- Changing an interface's success or failure behavior

## Guidance

- Before implementing affected behavior, identify its material success and failure outcomes, the layer responsible for handling each failure, and the observable result for its callers. Follow affected call chains far enough to establish propagation and side effects; do not limit analysis to errors raised directly by the edited function.
- Ground expected outcomes and handling in interface contracts, accepted project expectations, and repository evidence. Include applicable returned errors, exceptions, transport failures, and invalid responses. Do not invent a universal handling policy from an HTTP status code or assume every nominally successful response contains valid data.
- Handle each material failure deliberately: propagate it, translate it at an owned boundary, recover, or use an explicitly supported fallback. Do not silently swallow errors, return false success, or continue dependent work with invalid or unavailable data. Preserve useful cause and diagnostic context while keeping caller-visible errors and diagnostics appropriate for their audience and protecting sensitive data.
- When retries or recovery are supported, establish their owner, limits, and stopping conditions. Account for idempotency, uncertain completion, partial side effects, cleanup, and compensation where applicable; do not blindly retry operations whose safe repetition is unestablished.
- Verify failure handling at the responsible component and affected interaction boundaries, including the observable result and whether subsequent work or side effects occur. Group equivalent outcomes only when their handling and consequences are the same; HTTP status-code coverage alone is insufficient.
- Keep verification proportionate to the changed behavior and risk. State material unverified outcomes and unresolved contract or policy questions explicitly. Resolve questions that affect correctness before implementing dependent handling; continue independently settled work without guessing the missing policy.
