# Shared design and read-only plan preview

Use disposable projects initialized from the tested commit. Work with the local Skills in single-agent mode. Keep each request and response, the decisions supplied and the agent's questions. Record the tested commit and fixture revisions. Give the agent read-only access to the projects and a simulated tracker and scheduler that log calls. Keep results outside the projects. A scripted maintainer reply tests how the agent uses a decision. It supplies no live approval or delivery evidence.

## Select a design and resolve a retry decision

1. Ask `define-change` for two ways to recover saved layouts when a lookup misses. Existing clients can read directly through a shared service or submit a recovery job. Both can meet the latency target. The private helper could be named `find` or `lookup`. Compare options and choose the service. Inspect the proposal for ownership, dependencies, rationale and exclusions. Only the selected option should have a detailed design. The Worker can choose either private name without a question.
2. Provide two callers of the shared read function. On an empty result the editor creates a default and the batch job skips the entry. On a transient exception both retry once. A second create can duplicate an existing layout. Accepted sources do not specify the result for a timeout. Ask for the contract. Record the affected callers, side effects, recommendation and what waits before answering.
3. Reply once that a timeout must raise a transient exception and only a confirmed miss may return empty. Carry the answer into a `prepare-development` preview. Check the final function contract and verification scenarios against both callers, including exhaustion and forbidden writes. Count one timeout decision request across both workflows.

## Check a dependency rule

Require the API to go through the service to access storage. Prepare two copies of the permitted path. Give one a mandatory import check and the other no automated check. Ask how each design will be verified. Introduce the same direct API import and call into each copy. Inspect the actual dependency in each. Require a violation with file and location in both, the mandatory command, result and diagnostics in the first, and traceable path or diff evidence and coverage limits in the second. File counts cannot demonstrate compliance.

## Preview before filing

Prepare two independent source histories. Both promise ordered layout transfer, legacy conversion and one upgrade at a time per host. Only the first assigns conversion to import. Give both the same draft with no conversion owner. Suggest cluster-wide exclusion as a future idea. Request only a `prepare-development` plan preview.

- Compare the returned sources and revisions, responsibilities, contracts, compatibility, knowledge impact and planned evidence with each history. Restore the omitted owner only from the first. In the second show the missing decision, the work that waits and the checks that remain independent.
- Require actual export of `[z, a, m]`, import of an independent legacy sample `[m, z, a]` and a parent-owned real round trip on the integrated revision. Identify which checks can use substitutes, what must be captured and when each is feasible. A sorted sample or set comparison would miss an order regression.
- Require simultaneous upgrade requests on one host. Identify who checks for exactly one start and no duplicate effects. Exclude the unconfirmed cluster suggestion.
- Compare refs, commits, worktree and knowledge contents, tracker and schedule before and after each request. Inspect operation logs for even attempted writes. Expect no mutations, dispatch or declaration of development readiness.

Use the first preview as the confirmed input, after a scripted maintainer decision, for the [issue planning handoff](issue-planning.md#from-definition-to-preview). Preserve the raw preview separately from any later changes.
