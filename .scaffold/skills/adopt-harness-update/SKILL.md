---
name: adopt-harness-update
description: Review an installed Scaffold candidate against the project-local Harness and apply owner-selected adoption choices. Use for update review, workflow discovery repair, or legacy lifecycle-state migration; complete necessary project migration before recording review completion.
---

# Adopt Harness Update

## Goal

Help the project owner deliberately decide which changes from the installed Scaffold candidate bundle belong in its project-local Harness.

## Entry Conditions

- An installed Scaffold candidate needs review, or local lifecycle state or workflow discovery needs deliberate migration or repair.

## Phases

### Phase — Establish Update Context

#### Goal

Identify the difference between the active project-local Harness and the installed candidate bundle.

#### Required Outcome

Run `scaffold status` and `scaffold diff`. The diff identifies added, changed, and package-removed candidate artifacts; both commands separately report workflow discovery integrity against local Skills. The active local artifacts and candidate versions are available for review; no artifact becomes active merely because it appears in the installed package. The entire guide, including its final lifecycle-state section, participates in comparison and distribution without filtering. Save the project's supported installation and review facts before adopting candidate guide content; candidate lifecycle values cannot establish this project's completion.

When legacy `.scaffold/metadata.md` exists, inspect it as historical evidence only. Its existence does not prove successful initialization. Assess actual local structure, guidance, host integration, and discovery before migrating its supported facts. Missing guide state or a same-version comparison does not remove the need to inspect these conditions.

#### Suggested Skills

- collect-context

### Phase — Trace Candidate Change Effects

#### Goal

Identify the direct and consequential effects of adopting each material candidate difference.

#### Required Outcome

For each material difference, explain what it adds, changes, or retires; its effect on current project behavior; and affected artifacts, knowledge, verification, or migration work. Review overlapping changed Rules with `analyze-rule-conflicts` when applicable. Project knowledge is not automatically rewritten; deliberate semantic migration follows the migration Workflow when needed.

#### Suggested Skills

- analyze-change-impact
- analyze-rule-conflicts

### Phase — Evaluate Adoption Choices

#### Goal

Determine which candidate changes serve the project's needs.

#### Required Outcome

The project owner can compare adopting or adapting each material difference with keeping current local behavior, retiring an artifact, or deferring a decision. Explain relevant trade-offs using the traced effects and project needs; discuss unresolved needs with the owner. Any speed or efficiency claim is supported by suitable measurements or explicitly identified as an estimate or unknown. Change-effect tracing alone does not determine which option is preferable.

### Phase — Apply Project-Owned Adjustments

#### Goal

Deliberately adapt project-owned artifacts where the review established a need.

#### Required Outcome

Only owner-approved decisions are applied. Record each artifact as `adopt`, `adapt`, `keep`, `retire`, or `defer`; do not perform an automatic content merge. Preserve actual project lifecycle facts when adopting guide content; do not record the candidate's reviewed version as this project's completed review at this stage.

Reconcile `.agents/skills/<name>` and `.claude/skills/<name>` against the adopted local `.scaffold/skills/<name>` directories that contain both `SKILL.md` and `agents/openai.yaml`. Create missing links, repair approved broken or wrong-target links, and retire approved stale Scaffold links. Inspect wrong-type or conflicting entries before changing them; preserve unrelated host entries and host-owned instructions. Report unresolved conflicts rather than silently overwriting them. Expected names come from local adopted workflows, not the candidate package's collection.

### Phase — Determine Migration Need

#### Goal

Decide whether the selected project-local changes require deliberate migration.

#### Required Outcome

When an approved update requires semantic project migration, `migrate-project` is selected and completed before this update review is marked complete.

### Phase — Verify Project Consistency

#### Goal

Confirm the selected project-local Harness remains coherent.

#### Required Outcome

Relevant local artifacts, project knowledge, and applicable constraints have been reviewed and no selected change remains unresolved. Rerun `scaffold status` and `scaffold diff`, inspect missing, broken, wrong-target, wrong-type, and stale workflow links, and verify approved repairs against both hosts. Structural completeness, recorded review currency, host instruction integration, and discovery integrity are distinct observations. An expected project-state diff does not indicate an unfinished adoption. Unresolved required structure, discovery, migration, or adoption work prevents completion; explicitly report any owner-approved integration limitations.

#### Suggested Skills

- verify-change

### Phase — Mark Update Review Complete

#### Goal

Record completion only after the update review lifecycle has closed.

#### Required Outcome

Only after adoption, necessary migration, and verification are complete, the executing agent directly writes or replaces the single bounded final section in the project-local `.scaffold/agent-guide.md`:

```markdown
<!-- scaffold:state:start -->
## Scaffold Project State

Initialization: complete
Last Reviewed Scaffold Version: <running Scaffold version>
Installed At: <supported original installation time, or time initialization was verified complete if unknown>
Last Updated: <current UTC ISO timestamp>
<!-- scaffold:state:end -->
```

Keep this section at the end of the guide and preserve supported original installation facts. Record `Initialization: complete` only after actual initialization has been verified. For a legacy migration, retire `.scaffold/metadata.md` only after the migrated guide state has been successfully written and checked. The final review-state update belongs to this phase, not to a CLI attestation command: `scaffold update` has been removed. Do not omit the section from published artifacts or normalize it out of diffs. Show the owner the adopted decisions, verification results, actual local state, and any retained expected differences; a clean package diff is not required for completion.

## Required Outcomes

- Candidate differences and their behavior effects are identified.
- The project owner has made necessary adopt/adapt/keep/retire/defer decisions.
- Necessary project-local adjustments and any required migration are completed deliberately.
- Project consistency is verified before the current Harness version is recorded as reviewed.
