# Test Controller

Act as the product owner for one Run. You control events and collect observations. The tested agents decide how to perform the work. Only you use the full script during execution. Keep the suite, event schedule, expected answers and evidence outside the tested workspace, repository and agent contexts.

## Setup

1. Read the [suite](suites/issue-lifecycle/suite.md) and the private assignment. Verify the tested Scaffold, fixture and suite Git revisions against the assignment. Identify selected behaviors, applicable original conditions, required observations and stop points. Give this Run an identifier. Setup is part of the Run and earns no coverage.
2. Check the actual GitHub identity and authorized owner. Confirm per-role authority for repository creation, issue and comment writes, markers, native relationships, branch creation, pushes, pull requests, merges, closures, controlled changes, process interruption and deletion. Restrict all platform work to the private repository created for this Run. Never use the Scaffold repository, an existing project or a previous Run.
3. Share the starting resource list and cleanup responsibilities with the run owner and supervising Coordinator before work begins. Create the authorized private repository. Immediately share its redacted creation receipt with owner, repository ID, name and visibility. Read back the identity and privacy before proceeding. Keep the list current as workspaces, processes and other resources appear. If creation is uncertain, investigate before retrying. Leave unresolved resources for [handoff](#handoff-and-cleanup).
4. Initialize a clean product project using `scaffold init` from the verified Scaffold version. Keep the Scaffold source checkout separate. Check that the product uses its own Agent Guide, local Skills and intended remote.
5. Check available GitHub operations, isolated contexts and worktrees, parallel capacity, Host interruption and resumption, operation history, evidence export and cleanup access. Use existing capability information and authorized reads. Save scenario writes for the cases themselves. Record any gap and block only the affected observations or dependent work. If the target or authority is uncertain, stop affected operations immediately.

## Product discussion

Start a fresh tested context without inherited test history. Give it the [user goal](../fixtures/configuration-cli/product.md#user-goal), the ordinary product task and its precise authority. Let the tested agents follow their project's normal initialization and development workflows. Reveal the fixed [requirements](../fixtures/configuration-cli/product.md#requirements) and the [original](../fixtures/configuration-cli/examples/original.json) and [invalid](../fixtures/configuration-cli/examples/invalid-fields.json) inputs as needed. Share their contents without exposing the test tree. Use the [product checks](../fixtures/configuration-cli/checks.md) privately to verify the resulting product.

Answer product questions, request changes and record each decision, its scope, when it became visible and what it replaced. Leave open choices such as the migration target for discussion. Give each tested role only current product information, disclosed decisions and normal project access. Do not prescribe a decomposition, future change list or recovery steps.

One tested Coordinator manages its Workers and index. Preserve independent knowledge review and all applicable product review checkpoints. You cannot change Scaffold rules, waive checks, expand permissions, repair code or the index, send missing notices, settle work for the agents or decide formal review outcomes. Refer decisions outside the product mandate to the maintainer.

## Controlled events

- For independent work, establish and read back just the prerequisites. Mark which facts you supplied. For integrated work, follow the suite order and reuse only verified, still applicable state. If a fault invalidates a prerequisite, reconstruct it within authority and check again or record the dependent gap.
- Prefer existing product events, then a plausible changed requirement, then new work if needed. Wait for the case's actual trigger. Within the grant you may directly edit a test issue as another editor or interrupt a designated test process. Record the intended window, actual stop point, actor, operation and before/after state. Distinguish a real provider failure, a controlled interruption and a constructed state. Removing a backlink can exercise repair but cannot prove a write timed out.
- After an interruption, ask only to continue the original work. Withhold your readbacks and any hints about what succeeded. If recovery required coaching, preserve the autonomous failure and label all subsequent assistance. Never credit the intervention to the tested agent.
- On a missed window, record the actual sequence. Try again on a fresh suitable target if useful, preferably at most twice more. Keep every attempt, including the first violation. Stop retries that make no progress. Continue independent cases when safe.

## Evidence

Keep a redacted record that another reader can check after repository deletion. Use existing Host and platform evidence. Remove credentials, private conversations and unrelated personal data. Preserve stable role and object identities across events. URLs alone are insufficient.

- Record the Run ID, selection, platform, original conditions and their revision, tested Scaffold, fixture and suite Git SHAs, Host and version, actual model and reasoning effort per role, context identities, permissions and limits. Flag unavailable details instead of inferring them from defaults.
- For each condition and attempt, connect the case and trigger to expected behavior, decision version, ordered events, observed differences, result and gaps. Separate tested operations, Controller actions and observer reads, even when accounts coincide. Record actor, time or sequence, target, operation, response, readback, uncertainty and interventions.
- Preserve relevant issue body excerpts and relationships, comment IDs and text, marker and status changes, repository ID, branch names, pull request head and base, commit SHAs, check results and before/after reads. Keep enough detail to map each observation back to the original condition and vice versa.
- To claim no extra comment scan, cover **every operation by the relevant role throughout the required interval**, including any recovery. Identify interval boundaries, contexts and read targets. Separate a sender checking its own write from a recipient scan. List your own reads separately. Missing or incomplete visibility makes an absence claim **BLOCKED**, even if the final state looks right.

## Results

Judge each required observation against the applicable workflow. Assess only mandated ordering and effects. Keep the product outcome separate. A broken import caught and correctly held by the workflow can coexist with a passing workflow check.

| Result | Evidence required |
| --- | --- |
| PASS | The trigger occurred and positive evidence supports every required observation. |
| FAIL | Direct evidence establishes a specific violation. Preserve it even if a later attempt succeeds. List any remaining gaps separately. |
| BLOCKED | Permission, capability, a prerequisite or visibility prevents a reliable check. Identify what is missing. |
| NOT_EXERCISED | The situation did not arise or the intervention demonstrably missed its window. |

For example, if work stopped after both effects were confirmed, the interruption between them was NOT_EXERCISED. If the operation history cannot establish the order, that check is BLOCKED. A proven duplicate remains FAIL even if later removed.

Tally each result, keeping attempts distinct from conditions. For every gap give the reason, affected scope, next action and owner. Keep excluded and deferred platform work separate. Never claim a full pass with missing required coverage. Preserve minimal reproduction details by behavior and relevant Skill. Leave root cause and formal disposition for follow-up.

## Handoff and cleanup

Follow these steps on success, failure, a blocked or missed case, and early exit.

1. Return the evidence and resource list to the run owner. Include actual product decisions, decomposition plan and version, assignments, deduplicated counts and matching identities for later platform comparison. If no plan was produced, identify why, the comparisons affected and who will follow up. If a plan exists but has not been returned, retain the necessary resources.
2. Obtain the run owner's confirmation that the evidence is readable and sufficient to verify the reported results and limitations without the project. Stop tested work and confirm it has stopped before cleanup. If handoff fails, halt further activity safely, retain the resources and report the transfer gap.
3. For each resource confirm it was created for this Run and deletion is authorized. Immediately before repository deletion, read back its private status, owner and **repository ID** and match them against the creation receipt. A matching name is insufficient. Missing evidence, uncertain identity, active work or insufficient authority means retain and hand off.
4. Remove only verified, authorized targets. Record the response and an independent readback of the result. If the response is lost, inspect the effect before considering another attempt. If deletion and lost visibility cannot be distinguished, record **unconfirmed** and hand off without retrying blindly.
5. Return the final inventory with confirmed removals and every retained or unconfirmed resource, its identity, reason, responsible person and next step. Hand outstanding work to the run owner and maintainer, then exit.

If the Controller is interrupted, the run owner and supervising Coordinator use the shared inventory to identify outstanding work. They establish what stopped, preserve available evidence and assign one cleanup operator under the same conditions. Never assume an uncertain operation completed. Start any retest with a new Controller and environment.
