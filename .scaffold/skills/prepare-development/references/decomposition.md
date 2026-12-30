# Plan and confirm the work

Use the caller's assessment, original need, current evidence, human decisions and any existing issues. Work read-only. Investigate just enough to distinguish responsibilities, contracts and feasibility. Keep decisions that affect the shared contract or acceptance in the confirmed proposal. Leave only local implementation details and concrete test cases for development.

## Choose the unit of work

1. List observable results, including preserved behavior and failure cases. For each, ask who can demonstrate it, which knowledge changes together and what evidence can stand on its own. Recommend one issue with a reason if the work serves one coherent result. A single rejection through three code layers can still have one acceptance check.
2. For separate results, sketch one parent and direct children. Use plain work codes before filing. Consider shared capabilities, compatibility, migration and investigation. Classify each item as preparation evidence or an implementation delivery. For a pure investigation specify the question, owner, evidence needed for a checkable conclusion, limits and dependent work. Combine steps that cannot be accepted separately. Split a broad item if responsibilities, knowledge and evidence can be evaluated independently.
3. Surface choices that would change the split. Explain alternatives, trade-offs and affected work. Rely on actual human confirmation of scope and material design before settling boundaries. Preserve independent results while waiting. Keep a local question open if it does not change the split, and identify what it holds.

## Build the proposal

For each item give the goal, responsibility, scope, exclusions, applicable decisions and open questions, knowledge entry points, exact prerequisites, deliverable and observable acceptance. Include the shared outcome in each contributor's brief with its own contribution and the boundary with peers.

- **L1** — Locate relevant subjects, evidence and source revisions by meaning in the active project Model. Include any limits on access or investigation.
- **L2** — Describe shared knowledge once. Trace each item to shared and local concerns. Separate reads from expected edits, existing meaning from proposed changes and unresolved decisions. Preserve many-to-many connections among subjects, work and outcomes.
- **Dependencies** — For each consumer identify the producer and required investigation result, decision, contract or implementation, how to tell it is accepted and available, and which activity must wait. Show what can start independently or in parallel. An available contract can release a consumer while the provider's implementation remains open.
- **Coverage** — Map every parent acceptance condition to all contributors, their evidence and any remaining integrated check with its owner. Check in reverse for work with no justification. A child result alone cannot demonstrate interaction across children.

## Check coverage and confirm the plan

Self-check the plan against the confirmed acceptance criteria before human confirmation. Reuse confirmation that already covers the same split, owners and dependencies. Trace prerequisite chains for cycles. Compare responsibility boundaries for overlap, conflicting edits, missing owners and omitted transition work. Explain the cause and consequences. Offer merging candidates, settling a contract first or redrawing boundaries. If existing children would need splitting or merging, report only the issue and impact. Preserve their identity, relationships and delivery history.

After a human adjustment update affected items, sources, dependencies, parallel options and coverage together. Recheck downstream conclusions and retain unaffected findings. Return the single-issue rationale or versioned proposal, sources, unanswered choices and held scope to the preparation owner. Resolve only changed or missing decisions with the human before filing.
