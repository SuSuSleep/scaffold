# Feature definition

Use for a new capability or deliberate change to intended behavior. If an existing obligation already promises the reported result, examine whether the request describes a defect.

## Establish the need

Identify the actor, goal and motivation, current limitation or workaround, desired difference and a representative trigger and result. Separate the outcome from a suggested screen, endpoint or technology. Capture non-goals, constraints and existing behavior that must remain available.

## Trace current collaboration

1. Follow a representative scenario from its entry point through responsible components, interfaces, data owners, state changes and consumers. Include relevant permissions, events, background jobs, flags and external dependencies. Compare implementation, tests, contracts and accepted decisions.
2. Identify where behavior would change, which existing extension points could serve it and what relies on the old behavior. Trace relevant failure propagation, retries, concurrency, partial effects and recovery ownership. Separate observed links from inferred ones.
3. For each material gap, identify the next source or observation that would settle it. Keep unrelated systems outside scope. For a genuinely new path, document the evidence for that conclusion and the boundaries it must join.

## Compare designs and define acceptance

Compare meaningful alternatives such as extending an existing responsibility or changing an interface or state model. For each, trace the affected users, calls, downstream effects and handling owners. Explain the choice in terms of correctness, compatibility, complexity, operation and verification. Avoid invented alternatives for a settled choice.

Resolve applicable permission, invalid input, conflict, timeout and partial failure behavior. Assess existing data, old clients, defaults, mixed versions and in-flight operations. Address migration, staged rollout, recovery, security or capacity where material. Record the proposed responsibilities, coherent implementation slices and dependency order, affected knowledge and decisions that still need an owner.

Describe observable success, important boundary and failure cases, and preserved interactions. Identify relevant transition behavior without assuming authority for a live rollout.

## Completion criteria

- **Ready for Reporting** — An identifiable user need, current limitation and observable desired difference are clear in a concrete scenario. Scope questions may remain. The reporter need not design the solution.
- **Ready for Implementation** — Reporting criteria hold. The collaboration analysis supports a justified approach, scope and dependencies. Material ownership, compatibility, failure and transition decisions are settled. Acceptance covers new behavior and preserved interactions, and the knowledge impact is explicit.

**Example** — A customer wants to cancel an order before dispatch. The request can be reported while paid-order eligibility is open. Trace reservation release, delayed payment callbacks, dispatch and old clients before choosing a state transition. A proposed cancel endpoint alone leaves those decisions unresolved.
