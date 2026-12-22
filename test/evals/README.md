# Workflow evaluations

Choose the smallest check that can show the behavior in question.

| Goal | Start here | What it can show |
| --- | --- | --- |
| Routine local checks | Run `npm test` from the Scaffold root. For a scripted walkthrough, use [issue planning](../scenarios/issue-planning.md) or [issue coordination](../scenarios/issue-coordination.md). | The test command starts no agent and makes no platform writes. Scripted responses can test choices but cannot prove delivery or recovery on GitHub. |
| One scenario or defect regression | Select a behavior in the [issue lifecycle suite](suites/issue-lifecycle/suite.md) for **Independent Execution**. Recreate its minimum verified starting state. | Only the selected interactions count. Setting up an existing issue does not demonstrate how the agent would create it. |
| A connected sequence or the full suite | Use **Integrated Execution** in the same suite. Run the full suite for the first formal evaluation. | Follow the actual issues through parallel work, changes, recovery and integration in one Run. State which cases were selected and which prerequisites survived. |

## Start a live Run

A Run is one explicitly requested evaluation on a **new, isolated private GitHub repository**. A maintainer must name the GitHub owner and authorize the operations for this Run. No example or case grants permission.

The worker responsible for the suite (the **run owner**) verifies the tested Scaffold commit and the evaluation assets, then starts one fresh agent as [Test Controller](test-controller.md). If the Host cannot delegate from that worker, the supervising Coordinator launches the Controller. Keep the run owner, Controller and tested agents separate.

Give the Controller the suite entry point and a private task like this, filling in the actual scope. Keep this task out of the tested project.

> Run the issue lifecycle suite in [mode] for [selected behaviors or full suite]. Use [tested Scaffold SHA], [fixture SHA] and [suite SHA]. Apply [original conditions and revision, if supplied]. The authorized GitHub owner is [owner]. The permitted operations by role, restrictions and cleanup authority are [scope]. Return evidence to [run owner] via [authorized channel]. Share the resource inventory with [run owner and supervising Coordinator] for recovery. Follow the Controller guide through handoff and cleanup.

## Reproduce a defect

For a regression, include the earlier observation, relevant Skill, decisions, starting state and event order needed to reproduce it. Preserve the original result. Use fresh resources even for a rerun. Report the new observation alongside the old one and check other affected behaviors. Keep product defects, workflow results, formal review and maintainer acceptance separate.

For example, to check recovery after a notification interruption, use an open target and an authorized change with an assigned sender. Interrupt the tested sender after the comment has an ID but before marker confirmation. Ask it to continue the original work. Compare the sender's operations, comment IDs, marker and prior status before and after recovery. This isolates one behavior. Keep additional targets when the defect depends on them. A prebuilt comment alone cannot show that the original sender resumed.
