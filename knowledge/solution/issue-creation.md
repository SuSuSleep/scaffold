# Skill-Guided Issue Creation

## Capabilities and Architecture

<a id="issue-drafting-and-filing"></a>

### Issue drafting and filing

The existing agent host uses `create-issue` to draft direct reports and confirmed plans or carry out authorized GitHub or GitLab operations. Reporting can precede diagnosis or design. [Development preparation](task-specific-change-workflows.md#reusable-feature-preparation) reuses this filing path for confirmed work.

#### Responsibilities

<a id="clarify-and-compose-the-report"></a>

##### Clarify and compose the report

Realizes: [Issue drafting and filing](#issue-drafting-and-filing).

Interpret the report, resolve material gaps from evidence and targeted questions, and present the agreed scope faithfully to its audience. Preserve the decisions and boundaries supplied by the planning owner.

<a id="control-and-verify-filing"></a>

##### Control and verify filing

Realizes: [Issue drafting and filing](#issue-drafting-and-filing).

Establish scope, target and capabilities, evaluate prior matches, and account for each authorized write and its outcome.

#### Components and Boundaries

- The existing agent host owns both responsibilities. The public `create-issue` Skill supplies drafting instructions and provider references. The host applies the internal [shared assessment at task entry](task-specific-change-workflows.md#shared-assessment-at-task-entry). Route diagnosis to `fix-bug`, ambiguous changes to [`define-change`](change-lifecycle-and-methods.md#evidence-led-definition-and-non-mutating-handoff) and planning after confirmation to `prepare-development`. Preserve evidence and scope across handoffs. A draft alone starts none of that work.
- Connected tools or authenticated same-host CLIs and APIs perform exact searches, issue and comment writes, relationship and marker operations, and readback. The host checks each required capability separately. Provider references preserve host and native issue identity using the same conventions as [cross-platform issue retrieval](issue-retrieval.md#cross-platform-issue-retrieval).

## Satisfies

- [Issue drafting and filing](#issue-drafting-and-filing) satisfies [Distinguish reportable issues from defined changes](../problem/issue-creation.md#distinguish-reportable-issues-from-defined-changes).
- [Issue drafting and filing](#issue-drafting-and-filing) satisfies [Prepare a faithful issue draft](../problem/issue-creation.md#prepare-a-faithful-issue-draft), [Respect the requested filing scope](../problem/issue-creation.md#respect-the-requested-filing-scope) and [Account for existing issues and filing results](../problem/issue-creation.md#account-for-existing-issues-and-filing-results).
- [Task-specific change execution](task-specific-change-workflows.md#task-specific-change-execution) satisfies [Give maintainers control over feature decomposition](../problem/issue-creation.md#give-maintainers-control-over-feature-decomposition). [Issue drafting and filing](#issue-drafting-and-filing) preserves the confirmed plan and satisfies [Keep issue membership distinct from dependencies and references](../problem/issue-creation.md#keep-issue-membership-distinct-from-dependencies-and-references).

## Design and Decisions

<a id="shared-issue-definition-standards"></a>

### Shared issue definition standards

The [Bug](../../.scaffold/skills/assess-issue/references/bug.md) and [Feature](../../.scaffold/skills/assess-issue/references/feature.md) references belong to the internal `assess-issue` Skill. They supply the analysis methods and completion standards used throughout issue preparation and task assessment. This keeps the criteria consistent even when reports use different templates.

For each part, the agent checks project evidence, separates observations from hypotheses, and identifies decisions in dependency order. Bug analysis tests competing causes against reproduction or diagnostic evidence. Feature analysis traces existing collaborations and compares viable approaches. The brief carries sources and revision, scope, rationale, effects, open questions, observable outcomes and knowledge impact. The host passes shareable findings to drafting and retains the evidence needed to recheck later work.

The agent assesses Ready for Reporting and Ready for Implementation separately from the next preparation action. A reportable bug can still need investigation. The design assessment checks shared contracts and verification scenarios. A complete proposal can still need knowledge acceptance. Only [verified preparation](task-specific-change-workflows.md#reusable-feature-preparation) establishes Ready for Development for formal work. None of these conclusions grants filing, queue or implementation authority.

After identifying observable acceptance conditions, the agent carries the [knowledge impact analysis](change-lifecycle-and-methods.md#knowledge-impact-before-candidate-edits) into the implementation proposal. A report alone can preserve unresolved knowledge impact without waiting for a full proposal.

<a id="decompose-by-outcome-and-responsibility"></a>

### Decompose by outcome and responsibility

After proposal confirmation the main agent following `prepare-development` applies `assess-issue` and uses its own [decomposition reference](../../.scaffold/skills/prepare-development/references/decomposition.md) when a split needs analysis. The agent judges size by independent outcomes, locality of knowledge and evidence of acceptance. Several implementation layers can serve one outcome. Include shared capabilities, migration and investigation where they have distinct results. Identify each item as preparation evidence or an implementation delivery. For a pure investigation, specify the question, owner, evidence needed for a checkable conclusion, limits and dependent work.

Check feasibility, ownership, contracts and dependencies against the confirmed design. Locate subjects and sources under the active Model (L1), then distinguish shared and local scope, reads and expected edits, existing, proposed and unresolved meaning (L2). Describe shared knowledge once. Map each parent observation to all responsible items or to integrated acceptance. Distinguish prerequisites such as an available contract from completion of its provider. Resolve overlap and cycles in the proposal with the maintainer. Revisit affected boundaries and coverage after changes. Report the impact of splitting or merging existing children without restructuring them. Return newly exposed material design gaps for definition without reopening settled decisions.

Before preview or confirmation the agent following `prepare-development` completes the [design and coverage analysis](task-specific-change-workflows.md#reusable-feature-preparation) and checks the complete plan against the agreed outcomes. Check granularity, overlapping responsibilities, dependency cycles, knowledge scope and coverage of every parent condition. Correct omissions and recheck affected dependencies. Present the plan and unresolved choices directly to the maintainer without adding speculative requirements or another review step. After human confirmation the same agent can pass the plan to `create-issue` within the actual filing authority.

<a id="separate-report-quality-from-permission-to-file"></a>

### Separate report quality from permission to file

The agent applies `assess-issue`. Both providers use the same project-local prompts under `.scaffold/templates/`. For direct reports, `issue/bug-report.md` and `issue/feature-request.md` replace `issue/bug.md` and `issue/feature.md`. Adoption guidance maps prior names and references and preserves custom content through deliberate migration. A useful report may document an unanswered implementation question. Assessment readiness neither authorizes filing nor determines whether a problem is worth reporting.

For a plan, `issue/feature-tracking.md` and `issue/feature-work-item.md` keep each body current. Work Items lists children, Parent points back, Dependencies states exact prerequisites, and References collects relevant supplementary links without reading tiers. Append topic-specific details as comments using `issue-comment/work-handoff.md` (also for reassessment results) or `issue-comment/change-notification.md`. Identify the prior source and precise superseded portion. Link shareable plan evidence with its source and version only where relevant. Preserve applicable evidence after checking equivalence. Return changed scope or allocation to preparation for confirmation. For a [Verification Plan revision](task-specific-change-workflows.md#verification-plan-ownership-and-revision), reuse valid decisions and escalate material trade-offs. A change to the agreed design or acceptance criteria requires renewed definition of that part.

The agent removes empty sections, sensitive details and template examples, checks the intended destination and visibility, and reuses explicit authorization within its scope. If a material filing prerequisite remains unresolved, the agent returns the draft and the missing prerequisite.

During formal preparation, establish the issue identities and relationships before recording the [Knowledge Baseline](task-specific-change-workflows.md#publish-the-accepted-knowledge-baseline) and the current Verification Plan in the body or a comment linked from it. Only record verified information. Preserve unrelated edits, distinguish each issue update from its original filing and confirm the actual text. A direct report does not need a baseline. Neither filing nor recording preparation adds a queue marker.

<a id="two-level-issue-relationships"></a>

### Two-level issue relationships

Each plan covers two levels. When a child heads another confirmed plan, keep its title and Parent link alongside its own Work Items. Verify the ancestor chain from membership evidence, using each project's issue number or IID. Titles help readers scan lists but cannot establish identity or membership. Use work codes for unknown numbers in drafts. Hold affected filings if ancestry is incomplete, cyclic, conflicting or unsafe to disclose.

For each direct parent, assign new sibling numbers in confirmed order starting one above the largest assigned ordinal, including closed siblings and pending assignments, or at one if none exist. Retain the mapping to work codes across retries. Recheck for collisions before writing and verify the full title on readback. Resolve conflicting assignments before continuing. Leave existing titles unchanged.

Check host, full project path, native identity, type, existing membership, visibility and authorized operations before writing. Create or convert the parent in place, preserving any existing number and history. Match authorized children against the confirmed plan and drafts. Preserve both body links for portability. Keep pending targets as plain work codes. Replace offline references before publication with verified, shareable issue and comment URLs, using full URLs across projects. Avoid examples that could resolve as real issue numbers. Keep decision, contract and implementation prerequisites in Markdown. Mirror only accurately expressible blocking relationships natively.

- GitHub defaults to an Issue with native Sub-issues and reciprocal body links.
- GitLab defaults to ordinary Issues with reciprocal body links. Optional authorized Linked Items cannot alone prove direction. Explicit alternatives such as Issue to Task or Epic to Issue require compatible creation, readback, comments, queue and tracking support.
- When native membership was intended, use and disclose Markdown fallback only after confirming that the native operation is unavailable, the project permits substitution and both links are verified. Never substitute for required native membership or mask an uncertain operation. Conflicting parents suspend affected rewrites pending human resolution. [Retrieval](issue-retrieval.md#queue-discovery-and-assigned-evidence) exposes both sources.

<a id="check-for-prior-effects-before-repeating-a-write"></a>

### Check for prior effects before repeating a write

Compare relevant existing issues by behavior and scope. A similar title alone cannot establish identity. Check the actual destination, native number or project-local IID, link, content and requested metadata against tracker evidence. A missing field or failed lookup after submission can coexist with successful creation. Retain the available identity and verify the original attempt before considering another write.

Read back each issue, native link, body direction, dependency, comment and metadata operation independently. Recover using destination, returned identifiers, author, time, content, source version and intended change. Retry only a confirmed missing effect within authority. The designated agent can reuse `create-issue` for individual authorized writes and checks, including markers. [Cross-issue change propagation](cross-issue-change-propagation.md) owns recipient selection, sequencing and delivery judgment. Filing alone never adds dispatch markers.

## Verification Items

<a id="consistent-assessment-across-issue-handoffs"></a>

### Consistent assessment across issue handoffs

Verifies:

- [The handoff reflects the evidence for each part](../problem/issue-creation.md#the-handoff-reflects-the-evidence-for-each-part)

Scope:

- Agent use of both reference guides and actual project evidence during definition, drafting and task entry.

Expected evidence:

- The same evidence supports consistent conclusions across handoffs. A supported cause and bounded repair can advance the defect while an unsettled compatibility choice still holds the feature design.
- A changed contract reopens affected conclusions while unrelated decisions remain available. Definition alone makes no tracker or implementation changes.

<a id="drafting-from-incomplete-reports"></a>

### Drafting from incomplete reports

Verifies:

- [The report preserves evidence and open questions](../problem/issue-creation.md#the-report-preserves-evidence-and-open-questions)

Scope:

- Agent interpretation of a defect and a feature using the shared assessment and local prompts.

Expected evidence:

- Drafts retain the last observed failure or the requested user outcome, distinguish unverified suggestions and surface material questions. No tracker write occurs.

<a id="authorized-creation-and-readback"></a>

### Authorized creation and readback

Verifies:

- [Only authorized reports reach the tracker](../problem/issue-creation.md#only-authorized-reports-reach-the-tracker)

Scope:

- Real agent and tracker interactions in authorized test projects on GitHub and GitLab.

Expected evidence:

- The stored issue matches the intended target and sanitized report. Its native identity and URL match the returned result. Requested metadata is verified or discrepancies are disclosed. The agent performs no unrequested follow-up actions.

<a id="duplicate-and-interruption-handling"></a>

### Duplicate and interruption handling

Verifies:

- [Possible duplicates and uncertain writes remain visible](../problem/issue-creation.md#possible-duplicates-and-uncertain-writes-remain-visible)

Scope:

- Agent decisions with a plausible existing match, a lost creation response or an unavailable verification read.

Expected evidence:

- The agent compares available evidence, reports verified matches or remaining uncertainty and avoids blind retries.

<a id="planning-and-revising-the-work"></a>

### Planning and revising the work

Verifies:

- [One outcome stays together and independent outcomes remain traceable](../problem/issue-creation.md#one-outcome-stays-together-and-independent-outcomes-remain-traceable)

Scope:

- Planning by the main agent after design confirmation, with single and multiple outcomes, a custom Model and changed boundaries.

Expected evidence:

- The proposal explains granularity, traces shared and local scope and many-to-many coverage, and shows revised prerequisites without inventing local designs or changing existing issues. A compatibility investigation identifies its owner and the implementation that needs its conclusion.

<a id="check-plan-coverage-before-confirmation"></a>

### Check plan coverage before confirmation

Verifies:

- [The maintainer receives a plan checked against agreed outcomes](../problem/issue-creation.md#the-maintainer-receives-a-plan-checked-against-agreed-outcomes)

Scope:

- Agent use of `prepare-development` and its decomposition reference with a missed migration and an optional platform suggestion.

Expected evidence:

- The agent identifies the uncovered parent condition, adds migration ownership and rechecks affected prerequisites. It presents the corrected plan directly without requiring platform support or an extra assessment. The plan remains pending until the maintainer confirms it.

<a id="definition-to-draft-handoff"></a>

### Definition to draft handoff

Verifies:

- [A shared outcome survives drafting](../problem/issue-creation.md#a-shared-outcome-survives-drafting)

Scope:

- Actual `prepare-development` planning output consumed by `create-issue` for both platforms. Template samples alone cannot demonstrate this interaction.

Expected evidence:

- The comparison preserves shared acceptance, open design, decisions, knowledge scope and references in the parent, children and relevant handoff comments. Reformatting retains valid evidence. Changed responsibility returns to the planning owner. Neither preview writes.

<a id="template-discovery-across-adoption"></a>

### Template discovery across adoption

Verifies:

- [A shared outcome survives drafting](../problem/issue-creation.md#a-shared-outcome-survives-drafting)

Scope:

- Installed and deliberately adopted local templates, including customized legacy report prompts.

Expected evidence:

- Both reporting paths resolve the applicable prompts alongside parent, child and comment prompts. Migration accounts for old references and retains custom meaning.

<a id="provider-membership-round-trip"></a>

### Provider membership round trip

Verifies:

- [A converted issue retains its history and verifiable children](../problem/issue-creation.md#a-converted-issue-retains-its-history-and-verifiable-children)

Scope:

- Real authorized agent writes and reads in both providers, including conversion and backlink updates.

Expected evidence:

- The same plan yields the same child identities within each readback, both body directions and intact history. GitHub also confirms native membership from both ends. GitLab needs no additional relation. No reference target becomes a child.

<a id="child-title-readback"></a>

### Child title readback

Verifies:

- [Child titles show ancestry across plans](../problem/issue-creation.md#child-titles-show-ancestry-across-plans)

Scope:

- Agent drafts and authorized tracker readback across successive plans, including a closed sibling and an interrupted submission.

Expected evidence:

- Draft work codes resolve to verified ancestor numbers before filing. Returned titles match the ancestor chain and stable sibling assignments. Recovery preserves each title and issue identity. The intermediate issue retains both relationship directions.

<a id="membership-exceptions"></a>

### Membership exceptions

Verifies:

- [Unavailable or conflicting relationships remain explicit](../problem/issue-creation.md#unavailable-or-conflicting-relationships-remain-explicit)

Scope:

- Guided checks with an alternate GitLab hierarchy, insufficient capability, uncertain native write and discrepant parents.

Expected evidence:

- The agent checks each required capability and distinguishes verified fallback, unmet native requirements, unknown effects and conflicting sources. No silent conversion or reassignment occurs.

<a id="interrupted-batch-readback"></a>

### Interrupted batch readback

Verifies:

- [Recovery completes only missing effects](../problem/issue-creation.md#recovery-completes-only-missing-effects)

Scope:

- Recovery against authorized tracker evidence for each platform, including lost responses and partial backlink failures.

Expected evidence:

- The agent traces each recovered effect to its original target, leaves ambiguous effects pending and issues only missing authorized writes. A confirmed comment is never posted again to repair a link.
