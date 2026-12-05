# GitHub Actions

Read for a GitHub Actions target. Use the selected GitHub host and repository; connected tools can have narrower capabilities than the platform API. For Enterprise hosts, derive the API base from that installation rather than substituting `api.github.com`.

## Identify and Observe

- Read the selected workflow, triggers and inputs from `.github/workflows/` at the intended source. Use authenticated repository evidence if the workflow invokes reusable workflows or starts a separate deployment run.
- Discover runs through `GET /repos/{owner}/{repo}/actions/workflows/{workflow_id}/runs` or repository run listing. Filter and verify workflow path, event, ref and full `head_sha`; retain `id`, URL and `run_attempt`. Read current run/jobs and relevant logs, following pagination. Do not confuse workflow ID, run ID and job ID.
- Keep run `status` and `conclusion` distinct. A completed run is not necessarily successful. Inspect required job conclusions and explain skipped/canceled work under the caller's conditions. Follow explicitly required linked deployment workflows separately.

See [workflow runs](https://docs.github.com/en/rest/actions/workflow-runs) and [workflow jobs](https://docs.github.com/en/rest/actions/workflow-jobs) for current responses, permissions and endpoints. Consult host/version documentation before relying on unsupported Enterprise features.

## Authorized Continuation

- For a configured `workflow_dispatch`, send the selected `ref` and required inputs through `POST /repos/{owner}/{repo}/actions/workflows/{workflow_id}/dispatches`, or an equivalent connected tool/CLI. The workflow must support manual dispatch; check its default-branch availability. Bind the resulting execution to the intended source rather than assuming the request itself proves execution.
- A waiting protected environment is distinct from a manual workflow dispatch. Report the approval URL/action; preserve required human review.
- After correcting a failure, the failed-jobs rerun endpoint is `POST /repos/{owner}/{repo}/actions/runs/{run_id}/rerun-failed-jobs`. Follow the new attempt. A retry still uses the original workflow source, so fixes committed elsewhere do not automatically enter it.

See [manual workflow execution](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow) and [deployment review](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/review-deployments).

## External Results

Download artifacts from the exact run before comparing published assets. If GitHub Release is an agreed destination, inspect tag, visibility, draft/prerelease status and expected assets. Authenticated paginated release listing can expose drafts that a published-release-by-tag lookup does not establish as absent. Read the project's actual destination checks; GitHub Actions does not imply npm or GitHub Release publication.

See [Actions artifacts](https://docs.github.com/en/rest/actions/artifacts) and [Releases](https://docs.github.com/en/rest/releases/releases).
