# GitLab Coordination

Use the selected GitLab host and full project identity, retaining every subgroup segment. Use the declared read-only `fetch-issues` path for issue queries. Check returned type, native identity, filters and pagination before selection. Verify claim and write authority separately.

Use reciprocal Work Items and Parent links on ordinary issues by default. Linked Items alone cannot establish direction. Verify any project-specific hierarchy on the actual deployment before using it.

## Queue and Ownership

- Resolve the actual queue and claim from project status, board/scoped-label conventions, assignees, or other project evidence. Verify support on that server version and distinguish configured workflow status from native issue lifecycle.
- Inspect existing ownership, related MRs, task branches, and retained coordination evidence before claiming an issue. Verify an authorized claim after writing it. Labels, assignment, and notes do not automatically provide atomic ownership across coordinators.
- Preserve the issue's project-local `iid`, not its global `id`. For project API routes, use the numeric project ID or encode the entire namespace/project path as one identifier. Do not substitute a user-scoped global issues query.

## Review Delivery and Recovery

- Prefer sufficient connected issue/MR/work-item capabilities; otherwise use authenticated same-host `glab` or API access. Inspect available schemas/help and server support rather than manufacturing status flags.
- Inspect MRs for the actual source and target projects, branches, target base, and verified source commit. A fork can have a branch with the same name; a matching source-branch string alone does not establish identity. Account for existing closed/merged MRs and pagination before creating a request.
- The project MR API is `/projects/:id/merge_requests`. Issue reporting uses `/projects/:id/issues/:issue_iid/notes`; use supported status/label/assignment interfaces for claims. Use structured request bodies or body files and preserve the selected host.
- Retain MR IID, note ID, or the project's established report marker. When recovering, inspect note authors/content and existing requests before repeating uncertain creates. A failed lookup is not evidence that no note or MR exists.
- Report native lifecycle and evidenced workflow status separately, with commit, MR, actual tests, and remaining limitations. Review delivery does not authorize merge, issue closure, release, or deployment; avoid automatic closure wording unless in scope.
- Confidential visibility, unsupported fields, permission failures, ambiguous not-found responses, and partial pages remain explicit limits. Preserve useful completed reads and partial external effects without declaring full delivery.

Sources: [GitLab MR API](https://docs.gitlab.com/api/merge_requests/), [issue notes API](https://docs.gitlab.com/api/notes/), [Issues API](https://docs.gitlab.com/api/issues/), and [GitLab CLI API](https://docs.gitlab.com/cli/api/). Check the actual host/tool capabilities when executing.
