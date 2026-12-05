---
name: monitor-pipeline
description: Track GitHub Actions or GitLab CI/CD execution and verify the caller's project-defined completion conditions. Use within CI, release, or deployment work that needs pipeline observation, authorized continuation, or outcome verification.
---

# Monitor Pipeline

## Inputs

The caller supplies the requested outcome, selected repository and source identity, known pipeline/run or trigger, and existing authorization. Resolve missing details from the request, project Rules, release/deployment procedures, effective CI configuration, and observed execution. Do not require a new configuration file. Ask only about material unresolved intent; continue independent observation while waiting.

The existing agent host executes this method. This Skill supplies guidance, platform references describe provider operations, and existing tools perform the actual requests. Instructions for a platform do not establish that authenticated tools or live verification are available.

## Method

1. **Establish completion conditions.** State what evidence will complete this request before deciding which actions follow a green pipeline. Read applicable project guidance and effective workflow configuration, including relevant includes, reusable workflows, and downstream pipelines. Workflow steps indicate possible behavior; they do not by themselves authorize deployment or define the owner's intended final outcome. Resolve conflicts rather than silently weakening an established release/deployment requirement.

   | Requested completion | Required observation |
   | --- | --- |
   | CI checks only | The selected execution and all checks required for this request satisfy project policy; no destination publication is implied. |
   | Required manual continuation | The relevant workflow/job is triggered within existing authorization and followed through its required result, or explicitly waiting for the responsible person. |
   | Package or release | The intended package/version and configured release assets actually exist with the required identity and integrity. |
   | Deployment | The specified environment serves the expected version, commit, artifact digest, or content and passes any required smoke/health checks. |

   Combine conditions when needed. Record the target environment/package/URL, expected identity, evidence source, and any manual prerequisite in a short plan. Optional jobs are not automatically required; a nominally optional job can still be necessary for the requested deployment. Unknown completion conditions prevent a claim of overall completion.

2. **Resolve platform and access.** Establish CI provider, host, repository/project, workflow/configuration, ref and commit from explicit pipeline URLs, repository settings, selected remote, and CI evidence. Repository hosting and CI hosting can differ; do not hard-code public domains or assume a custom host's provider. Resolve contradictory or ambiguous evidence before sending credentials or mutations.

   Read only the selected provider reference: [GitHub Actions](references/github.md) or [GitLab CI/CD](references/gitlab.md). Prefer sufficient connected tools, then available authenticated CLI/API access. Check actual read, log, artifact, trigger, and retry capabilities separately; lack of write access need not block read-only observation. Use host-scoped authentication without exposing secrets. Missing access is a verification limit, not proof that a run or deployment is absent.

3. **Bind the execution.** Select by host, project, workflow or pipeline source, tag/branch, event, full SHA, run/pipeline ID, and current retry identity. Do not select the latest green run merely by SHA or branch name. Follow pagination and required downstream executions; a successful parent or trigger job alone may not prove required downstream work finished. Keep the source relationship explicit when a linked deployment pipeline runs in another project at a different SHA.

4. **Observe and continue.** Poll reasonably, usually every 15–30 seconds, honoring provider rate limits and retry hints. Keep the user informed at least once per minute. Set a finite observation deadline from configured job/pipeline timeouts or an explicit monitoring window; when no bound is available, use a 30-minute observation window. Expiry means pending/unconfirmed, not confirmed failure, and does not authorize cancellation.

   Preserve native pipeline and job states alongside a plain-language outcome: running, waiting for action/approval, failed, canceled, skipped, complete, or unverified. Interpret required jobs, allowed failures, skip conditions and optional manual jobs under the established completion conditions rather than flattening platform statuses into a success/failure flag.

   A manual trigger or play operation can proceed when the request already authorizes that specific continuation, target environment and required inputs. Ask for missing inputs or authority without repeating settled approvals. A genuine human review/approval requirement remains assigned to its responsible person; do not bypass protection rules or approve on their behalf. Record the waiting job/run, URL, responsible action and already-completed stages.

5. **Handle failure and recovery.** Inspect relevant steps/logs and actual destination state before a retry. Redact sensitive log values from reports. Separate validation/test failures, missing tools/authority, partial publication and uncertain writes. A missing run can indicate filters, disabled CI, wrong identity or inaccessible state; a no-op tag push is not a new trigger.

   Continue in-scope repairs under project guidance. Retry once per corrected cause using matching source and retained artifacts; reassess a repeated failure rather than looping. Record new job IDs or run attempts. A retry must not silently rebuild different immutable release content, overwrite assets, move/delete tags, change version, merge branches or trigger an unrelated pipeline. Creating/updating this Skill does not authorize live CI actions.

6. **Verify the agreed result.** Apply only the relevant completion conditions. For CI-only work, required successful CI evidence is enough. For external outcomes, independently inspect the selected destination and compare the expected identity: green CI or a healthy endpoint alone cannot prove that the requested release was deployed. Use bounded propagation checks and report a newer concurrent deployment or stale version without overwriting it.

   For packages/assets, compare downloaded bytes or the project's integrity contract against registry metadata and the original CI artifact when available. Missing original-artifact evidence remains explicit; do not rebuild a replacement. For cloud updates, inspect the specified environment's release/version endpoint, deployment metadata, artifact digest or expected content and execute the project's smoke check. Use disposable local resources when testing a downloaded package.

7. **Return evidence.** Give provider/host, repository/project, source/ref, execution URL/ID and retry identity, native status, required jobs and follow-up actions, destination checks, and remaining limits. Distinguish pipeline success from overall task completion. A failed required pipeline can coexist with a successful earlier publish; report both. Return complete only when all required conditions are met; otherwise state pending, awaiting action, failed, partial, or unverified with the next prerequisite.
