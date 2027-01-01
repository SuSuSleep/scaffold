# Feature definition

Use for a new capability or deliberate change to intended behavior. If an existing obligation already promises the reported result, examine whether the request describes a defect.

## Establish the need

Identify the actor, goal and motivation, current limitation or workaround, desired difference and a representative trigger and result. Separate the outcome from a suggested screen, endpoint or technology. Capture non-goals, constraints and existing behavior that must remain available.

## Trace current collaboration

1. Follow a representative scenario from its entry point through responsible components, interfaces, data owners, state changes and consumers. Include relevant permissions, events, background jobs, flags and external dependencies. Compare implementation, tests, contracts and accepted decisions.
2. Identify where behavior would change, which existing extension points could serve it and what relies on the old behavior. Trace relevant failure propagation, retries, concurrency, partial effects and recovery ownership. Separate observed links from inferred ones.
3. For each material gap, identify the next source or observation that would settle it. Keep unrelated systems outside scope. For a genuinely new path, document the evidence for that conclusion and the boundaries it must join.

## Compare designs and define acceptance

Compare meaningful alternatives such as extending an existing responsibility or changing an interface or state model. Explain trade-offs in correctness, compatibility, complexity, operation and verification. Avoid invented alternatives for a settled choice.

### Check the selected design

Develop only the selected approach in detail. Reuse applicable decisions and contracts with their source, version and any differences. Start at module level and focus on choices where implementations could disagree.

- Map each changed responsibility and its data to an existing or proposed module, package or equivalent unit. Explain why it fits or whether an independent responsibility needs a separate unit. Identify public entry points, allowed dependencies, private state and prohibited access.
- Trace inputs, results, errors and call order through affected callers. Identify legal transitions, write and commit points, concurrency and retry invariants. Show who handles each material failure, what callers observe, which effects must stop and how to recover.
- Specify a function signature, return value, error type or effect order only when a shared guarantee depends on it or incompatible interpretations remain. For example, if an empty return suppresses retries and an exception repeats a write, show both paths and the risk of duplication before asking for a policy. Keep reversible private choices with the Worker.
- Identify required architecture or import checks and who will retain their results. Where tools are absent or miss dependencies, plan to inspect actual dependency paths, the diff or runtime evidence and report limits. Directory structure alone cannot prove compliance.

Resolve applicable permission, invalid input, conflict, timeout and partial failure behavior. Assess existing data, old clients, defaults, mixed versions and in-flight operations. Address migration, staged rollout, recovery, security or capacity where material. Record the proposed responsibilities, coherent implementation slices and dependency order, affected knowledge and decisions that still need an owner.

Describe assessable scenarios for success, important boundaries, failures, transitions and preserved interactions. Give starting conditions, actions, required observations and forbidden effects. Identify interactions that must remain real and the evidence that would expose a violation. No live rollout authority follows.

## Completion criteria

- **Ready for Reporting** — An identifiable user need, current limitation and observable desired difference are clear in a concrete scenario. Scope questions may remain. The reporter need not design the solution.
- **Ready for Implementation** — Reporting criteria hold. The collaboration analysis supports a justified approach, scope and dependencies. Shared contracts, material ownership, compatibility, failure and transition decisions are settled. Verification scenarios make acceptance assessable for new behavior and preserved interactions. Knowledge impact is explicit. This supports proposal acceptance. Issue implementation still requires formal preparation and authority.
