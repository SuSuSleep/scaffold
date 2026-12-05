# GitLab CI/CD

Read for a GitLab CI/CD target, including self-managed installations. Resolve the actual host and project ID or URL-encoded full namespace path. Preserve subgroup paths. Use a suitable connected tool, authenticated `glab`, or that host's API; availability and permissions must be checked rather than assumed. An API token belongs in the authentication mechanism, never in chat or a saved Skill.

## Identify and Observe

- Inspect the effective CI configuration, normally starting at `.gitlab-ci.yml`, including applicable `include`, `workflow:rules`, job rules and downstream configuration. Do not assume a file's presence means its jobs ran.
- Use `GET /projects/:id/pipelines` with `ref`, `sha` and `source` where applicable; confirm the selected pipeline via `GET /projects/:id/pipelines/:pipeline_id`. Record host, project, pipeline ID/URL, ref, SHA and source. Paginate discovery; the first listed pipeline need not be the intended one.
- List jobs through `GET /projects/:id/pipelines/:pipeline_id/jobs`; inspect needed job details and `GET /projects/:id/jobs/:job_id/trace`. Track retried job IDs rather than inventing a GitHub-style run-attempt field. Use `include_retried` when history is needed and identify the current job executions.
- Pipeline and job statuses have different meanings. A manual job can be optional or blocking; inspect effective `when`, `rules` and `allow_failure` together with the caller's required outcome. Optional manual work must not block unrelated CI-only completion or be played automatically. Required deployment work can remain incomplete even when the parent reports success.

See [Pipelines API](https://docs.gitlab.com/api/pipelines/), [Jobs API](https://docs.gitlab.com/api/jobs/) and [manual job behavior](https://docs.gitlab.com/ci/jobs/job_control/).

## Downstream and Manual Work

- For required child or multi-project work, inspect pipeline bridges via `GET /projects/:id/pipelines/:pipeline_id/bridges` and follow each relevant `downstream_pipeline` into its own project. Do not treat an accepted trigger as downstream completion. Retain each execution's actual project/ref/SHA and its relationship to the initiating source.
- Start a required manual job only with established authorization and required inputs, using `POST /projects/:id/jobs/:job_id/play`. A protected environment or deployment approval is a separate prerequisite; report the responsible human action rather than bypassing it. Approval alone does not start a deployment job; after approval, recheck whether an authorized manual start remains necessary.
- If an explicitly requested pipeline needs creation, `POST /projects/:id/pipeline` accepts the selected ref and project-defined inputs/variables. Do not create a duplicate pipeline when a matching execution already exists.
- After a corrected cause, use job retry or pipeline retry as appropriate (`POST /projects/:id/jobs/:job_id/retry` or `POST /projects/:id/pipelines/:pipeline_id/retry`). Re-read current jobs and downstream results; successful earlier writes still require identity checks before repeating.

See [downstream pipelines](https://docs.gitlab.com/ci/pipelines/downstream_pipelines/), [deployment approvals](https://docs.gitlab.com/ci/environments/deployment_approvals/) and the API references above. Verify features against the actual server version.

## External Results

Use the exact producing jobs' artifacts and project-defined package, Release or deployment destinations. A GitLab pipeline does not imply GitLab Releases, npm, or any specific cloud target. Confirm the requested environment/version or content independently when required; pipeline success alone does not prove an update reached that destination.
