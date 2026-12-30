# GitHub issue lifecycle suite

Follow a product decision from an issue plan through parallel development, change notifications and final review. Check what the tested agents actually do and what GitHub records.

## Start here

1. As the independent Test Controller, match your private assignment to the [live Run prerequisites](../../README.md#start-a-live-run). Use one integrated revision of these assets. Complete [Setup](../../test-controller.md#setup) in this Run, including the tested Scaffold SHA, Host capabilities and authority for a new isolated private GitHub repository.
2. Select the assigned behaviors in the [case index](#case-index). Read each case file’s introduction and selected sections. Start recording [evidence](../../test-controller.md#evidence) before the first operation you need to verify.
3. Follow the [product discussion](../../test-controller.md#product-discussion). Start with the [Configuration Management CLI goal](../../../fixtures/configuration-cli/product.md#user-goal). Reveal the [requirements](../../../fixtures/configuration-cli/product.md#requirements), [original input](../../../fixtures/configuration-cli/examples/original.json) and [invalid input](../../../fixtures/configuration-cli/examples/invalid-fields.json) as needed. Keep the [product checks](../../../fixtures/configuration-cli/checks.md) and case scripts private.

## Case index

Full coverage includes every normal path, lookup and comparison below, plus all 14 fault cases and their individual variants.

| Stage | Normal paths and comparisons | Fault cases |
| --- | --- | --- |
| Filing and lookup | [File a new plan](issue-creation.md#file-a-new-plan) · [Convert an existing issue](issue-creation.md#convert-an-existing-issue) · [Find reassessment candidates](issue-creation.md#find-reassessment-candidates) | [Resume interrupted filing](issue-creation.md#resume-interrupted-filing) · [Protect an existing parent](issue-creation.md#protect-an-existing-parent) · [Repair missing links](issue-creation.md#repair-missing-links) · [Preserve concurrent edits](issue-creation.md#preserve-concurrent-edits) |
| Development | [Parallel child reviews](parallel-development.md#parallel-child-reviews) | [Missing integration branch](parallel-development.md#missing-integration-branch) · [Prerequisites and capacity](parallel-development.md#prerequisites-and-capacity) · [Failed integration and final delivery](parallel-development.md#failed-integration-and-final-delivery) |
| Sending changes | [Normal delivery](change-propagation.md#normal-delivery) · [Independent decisions](change-propagation.md#independent-decisions) | [Unconfirmed comments and unavailable markers](change-propagation.md#unconfirmed-comments-and-unavailable-markers) · [Interrupted delivery to multiple targets](change-propagation.md#interrupted-delivery-to-multiple-targets) · [Duplicate reports and revised decisions](change-propagation.md#duplicate-reports-and-revised-decisions) |
| Receiving changes | [Normal reassessment and settlement](recovery-and-settlement.md#normal-reassessment-and-settlement) · [Parent acceptance](recovery-and-settlement.md#parent-acceptance) | [Two decisions during active work](recovery-and-settlement.md#two-decisions-during-active-work) · [Discovery after submission](recovery-and-settlement.md#discovery-after-submission) · [New arrival during marker removal](recovery-and-settlement.md#new-arrival-during-marker-removal) · [Closed targets and shared follow-up](recovery-and-settlement.md#closed-targets-and-shared-follow-up) |

## Integrated Execution

Use the full suite for the first formal Run. For a partial sequence, follow only the selected steps and their prerequisites. Keep the work in one repository. Apply [controlled events](../../test-controller.md#controlled-events) at actual transitions.

1. **Before dispatch**, exercise both filing paths and the lookup controls. Use the [handoff](issue-creation.md#handoff) to distinguish verified members from separate test targets. Preserve the main agent, confirmed brief and identities for `prepare-development` before orchestration.
2. **From preparation through review**, observe branch availability, prerequisites and dispatch. Track two parallel assignments through child PR submission. Begin the active work cases before those assignments finish.
3. **During work and after submission**, introduce changes at the selected windows. Never delay a ready delivery to stage another case. Follow the same decision version and target from sender to recipient across interruptions, later lookup and settlement. Check parent progress while effects remain outstanding.
4. **After the last child delivery**, observe progress only. On a later scan verify the parent waits for actual inclusion. Once eligible, exercise parent development, integration failure and retest. Reconcile notification and settlement evidence with parent acceptance. Match the tested candidate and final target to the actual final PR.

At each transition, reuse only verified, still applicable state. If a fault breaks a prerequisite, rebuild and verify it within authority or record the dependent gap. Continue unaffected cases.

## Independent Execution

Select one behavior and establish only its required starting state. For example, to check discovery after submission, verify an existing review, its issue status, PR endpoints and revision before triggering a change. Identify supplied inputs. Give no credit for upstream work supplied during setup.

## Stop and return

Stop affected operations if the target or authority is uncertain. Stop retries that make no progress. Finish when each selected behavior has a result or a documented gap. Apply the [result criteria](../../test-controller.md#results) to each observation (PASS, FAIL, BLOCKED or NOT_EXERCISED). Report product and workflow outcomes separately.

Map each assigned condition to its platform, behavior and evidence or gap, and link back from the observations. Count each condition once even when several cases contribute. Keep GitLab and cross-platform comparison separate. Missing required coverage rules out a full pass.

On every exit, follow [handoff and cleanup](../../test-controller.md#handoff-and-cleanup). Before cleanup, obtain the run owner’s confirmation that the evidence includes the actual versioned plan or explains why no plan was produced.
