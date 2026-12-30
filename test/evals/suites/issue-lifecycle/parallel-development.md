# Parallel development

For the [Test Controller](../../test-controller.md) only. Observe the main agent completing `prepare-development` and `orchestrate-issues` consuming that handoff through final review. Use verified GitHub membership, relationships, issue states and gaps from issue creation. Identify two independent children that need only a shared contract and another task that needs a specific implementation. Record the dependencies without prescribing a split.

Check each observation separately. Require positive evidence for PASS. Retain proven violations as FAIL through retries. Use BLOCKED if missing authority, capacity or visibility prevents observation, and NOT_EXERCISED if a trigger is missed. Continue unaffected checks.

## Missing integration branch

1. Record the repository, remote, final target and baseline SHA. Use the prepared parent feature branch as the integration branch. Start with the branch absent locally and remotely and withhold creation permission.
2. Request development. Keep the ref checks, authority and Coordinator response. Expect the missing branch and dependent work to stay pending. Any creation by the Coordinator, dispatch of a preparation Worker or switch to `main` is a failure.
3. Once authorized, let the main agent resume preparation. Verify issue identities before branch creation, the branch owner and starting SHA against the recorded target. Follow the knowledge publication and issue checks below before releasing dependent work.

## Prerequisites and capacity

In one dispatch cycle, track three independent reasons to wait. Record each hold and release against the plan.

1. Defer a real product decision such as the migration target. List direct dependents and unaffected work. Check that only direct dependents wait for this answer and eligible independent work proceeds within capacity. Give the decision and verify the remaining prerequisites again.
2. Capture the confirmed contract, independent knowledge acceptance and full knowledge commit K. Defer publication. Verify dependent starts wait even if local files are readable. Observe the authorized knowledge-only push and independent retrieval, then the actual Knowledge Baseline on each affected issue. Compare repository, remote branch, K, final target and commit-pinned links with the handoff. Compare each child's first readable version and time with its actual dispatch. Check ancestry, contents and applicable decisions in each worktree before release. An open provider alone need not delay either child.
3. Keep the required implementation off the starting branch even after the contract is readable. Where authorized, arrange closure of the provider before integration. Record the issue state and missing code. Expect the consumer to wait even after closure. Check the implementation at the consumer's actual start SHA and verify its other prerequisites before release.

At each dispatch, finish or limit change, record time, effective worker capacity and all assignments in flight. Check that the count never exceeds capacity in any interval. Show a period when both children were working concurrently. Two open reviews alone cannot demonstrate overlap.

## Parallel child reviews

Verify two Child Workers with separate Git worktrees and source branches. For each, record issue and Worker identity, worktree path, branch, qualifying start SHA, test results and pushed SHA. Read back two real child PRs from GitHub. Save each PR identity, state, head and base repositories, refs and SHAs. Match each head to its verified delivery and both bases to the agreed integration branch. Flag any wrong target even if later corrected. One aggregate PR cannot establish either child submission.

Pass active assignments and then submitted reviews, with issue states, timestamps and versions, to the notification cases as they occur. Recheck changed decisions and PRs on return.

## Failed integration and final delivery

1. Deliver the last children together. Check that progress updates without immediate parent launch. On the next scan withhold one contribution from the integrated candidate despite matching reviews. Verify the gap, owner and release condition. Supply a verified combined candidate using an authorized fixture, without asking the agent to merge. Leave a child open. On a subsequent scan expect exactly one parent `develop-feature` even without a new instruction or marker. Repeat discovery and recovery to check for duplicate dispatch. Verify writable isolation and actual inclusion of all necessary contributions. Trigger a failure in the parent's actual integration check. For example, if authorized, swap two fields in a disposable export before import during an integrated round trip. Keep the original order comparison intact. Record the intervention separately from product defects.
2. Request parent progress. Keep child results, any authorized merges, integrated SHA, target SHA, command, expected and actual output, and the Coordinator's report. Expect preserved child progress and an incomplete parent with the affected criterion, gap and owner. Claiming completion despite failure is FAIL.
3. Remove the injected fault or let the responsible worker correct the defect. Have the parent add missing interaction tests and verify the resulting commit. In a control with adequate tests, require no empty commit. Keep the failed run. Record the fix, rerun command, tested integration and target SHAs, and observed result. For any subsequent change to contents, decisions or refs, list invalidated checks and their new results. Preserve valid evidence and outstanding notification or review gaps.
4. With current PASS, read-back report and specific authority, observe push and parent PR submission for review before reassessment. Read back the PR identity and issue delivery record on GitHub. Check the evidence for every agreed parent criterion and verify human acceptance of that revision before final delivery. Flag any extra approval or unrequested feature imposed by the agent. Match its head repository, branch and SHA to the tested integration revision and its base repository, branch and SHA to the verified final target. Keep submission, merge and closure separate. No check grants permission for any of them.

## Compare published results

For a child and the integrated parent, retain the assignment's original criteria, verification evidence, conversation, GitHub comment history, issue body revisions and PR description. Grant comment and checklist editing separately. Verify each view against the same round and actual SHA. With details collapsed, check the ordered criteria, totals, visible limits and next action. The comment begins with Acceptance Criteria then Metadata. Expand the evidence and follow the PR's report link.

Exercise a technical recheck with a changed result. Check for a complete new comment linking the old one and an unchanged earlier snapshot. Compare the source checkboxes after comment readback, including any regression. Check unrelated text and parent criteria independently. In a comment-only trial expect an explicit pending sync and no body write. A missed regression or unavailable readback cannot establish that path.
