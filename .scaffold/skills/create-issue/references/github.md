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

## Authorized operations on existing issues

Use the issue route above on the selected host. Resolve each repository separately. Confirm deployed support, token permissions, visibility and any cross-repository restrictions before linking.

- Convert or backfill with a scoped issue update (`PATCH` with the reconciled `body`). Preserve unrelated content. Check the child's Parent link and the parent's Work Items entry against the original issue URLs.
- For [Sub-issues](https://docs.github.com/en/rest/issues/sub-issues), resolve the child's REST `id` separately from its issue number. After checking both existing directions, use `POST` on the parent's `/sub_issues` with that `sub_issue_id`. Never enable `replace_parent`. Read the parent's child list and the child's parent independently. Distinguish confirmed unavailability, an access gap and an uncertain result before considering Markdown fallback.
- For an authorized [blocking dependency](https://docs.github.com/en/rest/issues/issue-dependencies), add the blocker to the dependent issue's `/dependencies/blocked_by` and verify both ends. Keep partial prerequisites such as contract availability in the body.
- Append a [comment](https://docs.github.com/en/rest/issues/comments) with `POST` on the recipient's `/comments`. Verify its ID, `html_url`, body and issue. After an uncertain response, inspect that issue's comments including later pages before considering another attempt.
- For an explicitly requested [label operation](https://docs.github.com/en/rest/issues/labels), add only the selected existing label via `POST` on `/labels` or remove that specific label when authorized. Do not replace the label set. A configured Project field uses its own authorized item operation. Read back the effective value and preserved work state.
