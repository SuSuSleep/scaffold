# Bug definition

Use for a suspected deviation from existing intended behavior. Distinguish the incident, the trigger, contributing conditions, the causal mechanism and downstream symptoms.

## Establish the incident

- Record who was affected, the operation, starting state and input, the actual result and consequence. Capture the expected observation and its source when known. Keep reporter assumptions separate. If a new obligation is requested, identify that part as a feature.
- Look for the affected revision, environment, frequency, last occurrence, recent changes and a known working case. Compare requirements, contracts, tests and observed behavior. Preserve disagreement about intent. An unavailable reproduction does not disprove an incident.

## Diagnose before selecting a repair

1. Reproduce the smallest faithful failure in an authorized isolated environment. Record steps, inputs, configuration, timing, observed signal and a working control. For intermittent failures compare traces, event identities and ordering. If reproduction is unavailable, use existing diagnostics and identify what they can distinguish.
2. Trace calls, data and state transitions from the trigger. Find the first divergence from the expected behavior. Follow it to the user-visible result and identify other paths sharing the mechanism.
3. For each plausible explanation, state the mechanism, predicted observation and a check that distinguishes it from alternatives. Compare controls, revisions or inputs, changing one relevant condition at a time where feasible. Record support, counterexamples and remaining uncertainty. Never experiment on production or change product behavior to test a guess.
4. Choose a repair only when the evidence explains the material observations at a specific responsibility boundary. If explanations still imply different repairs, name the next discriminating check. A suspicious line, correlation or workaround alone cannot establish root cause.

## Decide scope and recovery

Compare viable repairs at the responsible boundary. Distinguish containment from correction. Trace each proposed repair's effects on other callers, failure propagation, shared state, retries and concurrent work as applicable. Justify the smallest scope that corrects the mechanism. Keep unrelated cleanup separate.

Describe what happens on the original trigger, which side effects must be absent, and which adjacent working cases must continue to succeed. Identify impacted contracts and whether the repair restores existing accepted behavior or changes durable intent.

## Completion criteria

- **Ready for Reporting** — An identifiable operation or occurrence, observed deviation and affected scenario are clear enough to investigate. Include available impact and the claimed expectation or the precise uncertainty. A last occurrence or diagnostic signal can replace exact steps. The reporter need not identify the cause.
- **Ready for Implementation** — Reporting criteria hold. The intended behavior has a supported basis, reproduction or alternative evidence distinguishes a causal mechanism, and a justified repair covers the affected paths. Material repair choices are resolved. Recovery, regression observations and knowledge impact are explicit.

**Example** — A checkout charge of −20 for quantity −2 is reportable. A rounding guess does not establish a repair. Compare positive, zero and negative quantities, trace the validation and charge paths, and check whether the accepted rule requires rejection before any charge.
