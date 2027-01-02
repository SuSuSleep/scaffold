# Plan and confirm the work

Use the caller's assessment, original need, current evidence, human decisions and any existing issues. Work read-only. Apply the following analysis to one issue or a split before showing the plan. Reuse versioned findings where they still apply.

## Choose the unit of work

1. List observable results, including preserved behavior and failure cases. For each, ask who can demonstrate it, which knowledge changes together and what evidence can stand on its own. Recommend one issue with a reason if the work serves one coherent result. A single rejection through three code layers can still have one acceptance check.
2. For separate results, sketch one parent and direct children. Use plain work codes before filing. Consider shared capabilities, compatibility, migration and investigation. Classify each item as preparation evidence or an implementation delivery. For a pure investigation specify the question, owner, evidence needed for a checkable conclusion, limits and dependent work. Combine steps that cannot be accepted separately. Split a broad item if responsibilities, knowledge and evidence can be evaluated independently.
3. Surface choices that would change the split. Explain alternatives, trade-offs and affected work. Rely on actual human confirmation of scope and material design before settling boundaries. Preserve independent results while waiting. Keep a local question open if it does not change the split, and identify what it holds.

## Build the proposal

For each item give the goal, responsibility, scope, exclusions, applicable decisions and open questions, knowledge entry points, exact prerequisites, deliverable and observable acceptance. Include the shared outcome in each contributor's brief with its own contribution and the boundary with peers.

- **L1** — Locate relevant subjects, evidence and source revisions by meaning in the active project Model. Include any limits on access or investigation.
- **L2** — Describe shared responsibilities once. Trace each item to shared and local concerns, including compatibility and migration. Preserve many-to-many connections among subjects, work and outcomes.
- **L3** — Compare the selected design with the applicable contracts, callers, data and failure paths. Check who owns each guarantee, recovery and evidence. If a draft omits an owner, restore the allocation from a confirmed source and cite it. If never settled, expose the choice, effects and dependent work. A child cannot decide a shared contract.
- **L4** — Compare the proposal with accepted knowledge. Separate reads from expected edits, existing coverage from proposed changes and unresolved decisions. Trace affected obligations to every required check using local meanings and locators. Include dependent callers, preserved behavior, invariants and applicable Rules. Explain exclusions and revisit them if impact changes.

For each consumer identify the producer and required investigation result, decision, contract or implementation, how to tell it is accepted and available, and which activity must wait. Show what can start independently or in parallel. An available contract can release a consumer while the provider's implementation remains open.

## Build the Verification Plan

The main agent prepares a short, reviewable plan in prose, a table or versioned references. For each criterion or constraint give the source and revision, check owner and [required cases and expected results](../../implement-change/references/coverage.md#required-cases-and-expected-results). For each case show the starting conditions, trigger, expected observations, prohibited effects and evidence. State the check level, interactions that must be real, permitted substitutes, feasibility, open prerequisites and joint acceptance point. For a small repair, describe the original trigger, recovery and neighboring regressions briefly and reference the rest. Leave concrete fixtures, commands and assertions to the Worker before production edits.

Use the project's equivalents of verification expectations. If a separate item is absent, cite an accepted source and revision establishing equivalent scope, real interactions and expected evidence for the criterion and name the check. This can preserve K. Passing tests alone cannot establish the expectation. Return missing or conflicting durable expectations for definition and independent reconciliation. A missing method or owner holds dependent confirmation until resolved.

Cover applicable success, boundary, failure, concurrency, recovery, migration and regression risks. Before preview, replace labels such as “test boundaries” with cases that distinguish correct behavior from a plausible violation. For example, if only one upgrade may run per host, have the upgrade owner exercise simultaneous requests on one host and capture starts and effects. Rule out a second start and duplicate effects. A suggestion of cluster-wide exclusion adds no obligation.

Map each parent criterion to all contributors and their evidence. Assign joint checks to the parent before dispatch. For ordered transfer, export inspects the actual sequence from an unsorted input. Import checks an independent legacy sample. The parent compares ordered input and output through real export, transfer and import on the integration commit. Separate child passes or set equality can miss a transport that sorts fields.

## Check coverage and confirm the plan

Self-check the plan against the confirmed acceptance criteria before human confirmation. Check in reverse for unjustified work. Reuse confirmation that already covers the same split, owners, dependencies and plan. Trace prerequisite chains for cycles. Compare responsibility boundaries for overlap, conflicting edits, missing owners and omitted transition work. Explain the cause and consequences. Offer merging candidates, settling a contract first or redrawing boundaries. If existing children would need splitting or merging, report only the issue and impact. Preserve their identity, relationships and delivery history.

After a human adjustment update affected items, sources, dependencies, parallel options and coverage together. Recheck downstream conclusions and retain unaffected findings. Return the single-issue rationale or versioned proposal, sources, unanswered choices and held scope to the preparation owner. Resolve only changed or missing decisions with the human before filing.
