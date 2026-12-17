# Create a GitHub issue

Resolve the actual GitHub host and `owner/repository`, including Enterprise and fork targets. Use the [GitHub retrieval reference](../../fetch-issues/references/github.md) for scoped issue searches, pagination and readback. Exclude pull requests when looking for existing reports.

## Submit

- Prefer a connected create operation that supports the intended host, repository and fields. Verify that the repository's audience is appropriate for the report. Do not submit a confidential report to a public issue tracker.
- With authenticated `gh`, set `github_repository` to the resolved `[HOST/]OWNER/REPO`. Use the final title and a file containing only the reviewed Markdown body. Check installed help first.

```bash
gh issue create --repo "$github_repository" --title "$issue_title" --body-file "$issue_body_file"
```

- Alternatively, send `POST /repos/{owner}/{repo}/issues` on the selected API host with `title` and `body`. Supply authorized metadata in supported fields. GitHub can omit labels, milestone or assignees when the caller lacks permission. Adding to a Project is a separate effect.

## Verify

Capture the returned issue URL or REST `html_url` and repository-scoped `number`. Read `GET /repos/{owner}/{repo}/issues/{issue_number}` or use the equivalent connected read. Check the target, issue type, content and metadata. If a submission fails after creating the issue, recover by URL or by comparing recent same-repository issues with the attempted payload before considering another create.

See the [GitHub CLI issue creation manual](https://cli.github.com/manual/gh_issue_create) and [GitHub Issues REST API](https://docs.github.com/en/rest/issues/issues#create-an-issue).
