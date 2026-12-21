# GitHub Coordination

Use the selected GitHub host and full `owner/repository`, including Enterprise hosts. Use the declared read-only `fetch-issues` path for issue queries. Check returned type, native identity, filters and pagination before selection. Verify claim and write authority separately.

Reconcile native Sub-issues with Work Items and Parent links. Verify both Body directions and any permitted fallback before counting membership. Use a native blocker only for an equivalent prerequisite.

## Queue and Ownership

- Resolve the queue and claim from actual repository labels, assignees, GitHub Project fields, or other project evidence. A Project status is a Project-item field, distinct from issue lifecycle and labels unless the project establishes that mapping.
- Check existing assignees, claims, linked PRs, task branches, and retained coordination evidence. Verify any authorized claim after writing it. A label or comment is not an atomic cross-runner lock; preserve uncertainty when concurrent ownership cannot be established.
- Check Project read/write access independently of issue access. Do not invent a generic issue-status flag or change the issue lifecycle to represent work progress.

## Review Delivery and Recovery

- Prefer sufficient connected issue/PR/Project capabilities; otherwise use authenticated same-host `gh` or API access. Inspect actual schemas/help for supported fields and operations before writing.
- Inspect PRs for the intended head repository, head branch, base, and actual commit. Account for forks, closed/merged requests, pagination, and changed commits; a matching title is not task identity. Create a PR only when absence is established and the branch is verified.
- GitHub's repository PR API is `/repos/{owner}/{repo}/pulls`. Issue reporting uses `/repos/{owner}/{repo}/issues/{issue_number}/comments`; Project-field writes require the appropriate Project interface. Use structured bodies or body files so issue text is not interpreted as shell code.
- Preserve the existing PR/comment identity or an established task report marker for recovery. Verify the relevant author and contents rather than trusting any comment that repeats a marker. Ambiguous write completion requires lookup before another create.
- Report native issue lifecycle and evidenced workflow status separately. Link the commit and PR, retain local verification limits, and avoid automatic closure keywords unless closure is authorized. Do not merge or close as a consequence of publishing for review.
- Authentication errors, partial responses, unavailable Project fields, and masked not-found responses remain limits. Useful completed reads and already-published branches do not make the entire delivery successful.

Sources: [GitHub PR API](https://docs.github.com/en/rest/pulls/pulls), [issue comments API](https://docs.github.com/en/rest/issues/comments), [Projects API](https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/using-the-api-to-manage-projects), and [GitHub CLI API](https://cli.github.com/manual/gh_api). Check the actual host/tool capabilities when executing.
