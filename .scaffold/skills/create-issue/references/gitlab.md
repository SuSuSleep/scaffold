# Create a GitLab issue

Resolve the actual GitLab host and full project path, including Self-Managed hosts and subgroups. Use the [GitLab retrieval reference](../../fetch-issues/references/gitlab.md) for project-scoped searches, pagination and readback.

## Submit

- Prefer a connected create operation that supports the selected host, project and fields. For an authorized confidential issue, set confidentiality at creation. If the selected operation cannot do that, choose a capable interface or retain the draft.
- Inspect the description for unintended [GitLab quick actions](https://docs.gitlab.com/user/project/quick_actions/). A command on its own line can run when the description is saved. Paraphrase such content when quoting reports. Check label names before sending them because a missing name can create a project label.
- With authenticated `glab`, use the full project URL, final title and reviewed Markdown file. Check installed support for `--description-file` and `--yes`. The example submits an ordinary, non-confidential issue without prompting. Use it only after authorization.

```bash
glab issue create --repo "$gitlab_project_url" --title "$issue_title" \
  --description-file "$issue_body_file" --yes
```

- Alternatively, send `POST /projects/:id/issues` under the selected host's API base with `title` and `description`. Use a numeric project ID or URL-encode the complete namespace/project path as one identifier. Include `confidential: true` for a confidential report and only the authorized metadata.

## Verify

Capture `web_url` and the project-local `iid`. Use `GET /projects/:id/issues/:issue_iid` or the equivalent connected read. Keep the issue's global `id` separate from its IID. Check project, content, confidentiality and requested metadata. A restricted or unavailable read after submission leaves verification incomplete and cannot justify resubmitting.

See the [GitLab CLI issue creation manual](https://docs.gitlab.com/cli/issue/create/) and [GitLab Issues API](https://docs.gitlab.com/api/issues/#create-an-issue).

## Authorized operations on existing issues

Use the selected project's issue route with the local IID. Check descriptions and notes for quick actions before each write. Confirm confidentiality and link visibility for each target independently.

- Use ordinary Issues for both levels. Update the original description with `PUT` for conversion or backfill. Verify Work Items in the parent and Parent in each child against the corresponding `web_url`. Verified reciprocal Markdown is the default success path.
- Optional [Linked Items](https://docs.gitlab.com/api/issue_links/) require separate authority. For a supported relationship, use `POST` on the issue's `/links` with `target_project_id`, `target_issue_iid` and the intended link type. Check the returned relationship and direction. Relates to cannot establish parentage. Only mirror an actual blocking dependency.
- Use a native [work item hierarchy](https://docs.gitlab.com/user/work_items/child_items/) such as Issue to Task or Epic to Issue only when explicitly selected. Check creation, both directions of retrieval, comments, queue fields, tracking and preservation of existing identity on this deployment first. Never convert types implicitly. Report gaps if native membership is required.
- Append a [note](https://docs.gitlab.com/api/notes/) with `POST` on `/notes` using `body`. Read the exact note ID on that issue, confirm content and obtain a verified permalink before backfilling. Check paginated notes when the response is lost.
- For an authorized label change use the issue update's `add_labels` or `remove_labels` for the verified existing label only. Preserve unrelated labels and work state. Use the corresponding item operation for a configured alternative and verify the resulting value separately.
