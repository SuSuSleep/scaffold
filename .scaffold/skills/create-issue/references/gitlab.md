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
