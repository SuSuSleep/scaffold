# Cross-Issue Change Propagation

## Capabilities and Architecture

<a id="trace-and-deliver-cross-issue-decisions"></a>

### Trace and deliver cross-issue decisions

Expose `propagate-issue-change` as a public Workflow through the usual host discovery metadata and usage guidance. It supports an independent request and [coordinated work](issue-orchestration.md#issue-driven-change-preparation). An analysis or draft can stand alone. End-to-end propagation requires verified platform effects.

#### Responsibilities

- The outer agent owns intake, analysis assignment, decision readiness, recipient selection and confirmation of delivery. In coordinated work this is the single Coordinator. In standalone use the main agent also owns deduplication.
- An analyst compares evidence without writing. A designated sender performs authorized delivery, checks each effect and recovers its unfinished operations. Both responsibilities realize this capability and may belong to the same agent.
- The Coordinator owns [recipient reassessment](issue-orchestration.md#completion-and-later-selection-share-one-reassessment) independently of the sender. A discovery, analysis or delivery does not replace this work.

#### Components and Boundaries

The active Agent Guide makes the project-wide `collaboration.cross-issue-change-propagation` Rule applicable even outside a Skill. The Rule owns when to raise a difference and who must take it up. The local Workflow guides decisions, delivery and failure handling. The existing host executes the work. A Propagation Worker is an agent role.

Under [Skill composition](skill-composition.md), `propagate-issue-change` directly declares the read-only Supporting Skill `analyze-issue-impact`, conditional `fetch-issues` for missing sources or confirmation and conditional `create-issue` for authorized [tracker operations](issue-creation.md#two-level-issue-relationships). The analyst's own conditional direct dependency on `fetch-issues` covers only missing authorized reads. Each caller checks returned evidence against its own outcome. A missing permission or capability leaves the corresponding gap explicit. No undeclared alternative acquires that authority.

Connected tools, CLIs and provider APIs perform the exact reads and writes. Preserve provider, actual host, full namespace, native issue identity, source links and visibility limits at each boundary. Check whether the destination audience may see each reference. Keep inaccessible or sensitive details out of public handoffs.

## Satisfies

[Trace and deliver cross-issue decisions](#trace-and-deliver-cross-issue-decisions) satisfies the following obligations.

- [Raise a possible cross-issue change](../problem/cross-issue-change-propagation.md#raise-a-possible-cross-issue-change)
- [Account for references and actual impact](../problem/cross-issue-change-propagation.md#account-for-references-and-actual-impact)
- [Send each confirmed change once per recipient](../problem/cross-issue-change-propagation.md#send-each-confirmed-change-once-per-recipient)
- [Make notification delivery verifiable](../problem/cross-issue-change-propagation.md#make-notification-delivery-verifiable)

## Design and Decisions

<a id="early-discovery-and-read-only-impact-analysis"></a>

### Early discovery and read-only impact analysis

A human or conversational agent can supply a partial natural-language observation. Workers and internal methods escalate immediately through the caller. Reviewers report through their isolated, read-only review channel. If the host cannot relay immediately, retain the source, prior decision, difference, known effects, open questions and communication limit until the earliest handoff. On receipt, the outer owner invokes `propagate-issue-change` under the Rule and arranges analysis immediately. No advance warning comment is needed.

Compare the old and new meaning, including changed human decisions at the same revision. Reuse applicable decomposition boundaries, coverage and [retrieved evidence](issue-retrieval.md#queue-discovery-and-assigned-evidence). Request only missing or stale evidence within authorization. Keep origin, version, visibility, relevance and gaps attached to each result.

- Follow identifiable direct references to a superseded source even for partial replacement, historical discussion, closed work or another feature. Follow explicit cross-feature connections and terminate cycles by tracking visited sources and issues.
- Independently compare scope, dependencies, acceptance conditions, shared contracts, knowledge and implementation effects. Check which version, decision or prerequisite supported prior test and review evidence. Preserve unaffected evidence. Shared files alone do not establish impact.
- Unite the recipients by native identity while retaining all reasons. Distinguish membership, execution prerequisites and informational references. Preserve both sides of conflicts. Return uncovered conditions with proposed owners or additional work, confirmed targets, provisional effects and unread ranges. Analysis neither creates follow-ups nor changes an active assignment.

Existing authority can settle a correction without a new design decision. Material requirements or design choices need human direction and any necessary [knowledge reconciliation](change-lifecycle-and-methods.md#project-knowledge-reconciliation). Explain local exclusions and return portable drafts for analysis alone.

Before each send the standalone owner or Coordinator checks human confirmation of the problem, notification content and recipient against the current revision. Reuse matching confirmation. Check required decisions, knowledge acceptance and write authority independently. Keep a portable draft if any check fails or a revision or new recipient falls outside the confirmation. Send each ready notice immediately, even before implementation, merge, another poll or completion of other analyses. Disclose unavailable versions and retain pending responsibilities.

<a id="one-sender-for-each-decision-and-target"></a>

### One sender for each decision and target

`orchestrate-issues` directly declares `propagate-issue-change` for reported cross-issue changes. In a multi-worker run the Coordinator normally delegates a separate Propagation Worker per distinct problem. The outer owner handles propagation directly in standalone use or without delegation capability. This fallback does not waive isolation required for coding or review.

Compare the problem, likely cause, contract, intended decision and evidence on intake. Reuse one analysis for the same problem. Retain new evidence in the Coordinator Context and pass it on when the analysis finishes, reopening only invalidated work. Different or unresolved causes may be analyzed concurrently. When causes converge, consolidate sources, decisions, affected issues and unfulfilled obligations. Release a redundant worker only after responsibility transfers.

Immediately before each send, compare cause, substantive decision, recipient and completed or in-flight effects. Reserve a single sender, reuse confirmed effects and keep the existing owner of an unfinished send. Deliver additional recipients immediately without waiting for a batch. Append materially changed decisions with exact supersession links. A technical retry creates no new decision. This is coordination within one run, with no distributed lock, global event ID or extra queue.

If two senders read the same Body, then write and verify in turn, the second write can silently erase the first link. The Coordinator therefore serializes edits to each actual Issue Body across decisions and Workers, including shared sources and follow-ups. Identify that issue by provider, actual host, full project path and native number or IID. Keep ownership in the Coordinator Context without new persistence. Each decision keeps its sender. Independent Comments and sends to other targets proceed immediately.

Before reading for an edit, the sender obtains exclusive access for that Body from the Coordinator. Read the latest Body, merge only the authorized change, preserve prior applicable links and unrelated edits, write and verify the combined result before another editor starts. Each waiting sender must read afresh. If an edit conflicts or its outcome is uncertain, keep that Body reserved while the original sender [recovers the operation](#confirm-tracker-effects-in-order). Resolve any in-flight write and check current tracker evidence before repairing only confirmed omissions against a fresh read. Coordination cannot exclude editors outside this run.

<a id="confirm-tracker-effects-in-order"></a>

### Confirm tracker effects in order

The sender appends a Change Notification Comment to the recipient issue, links its source and precise superseded portions and maintains current Body references without overwriting history. The Comment and handoff links carry the formal evidence. No separate propagation report is required.

- For open issues, read back the Comment before touching the marker. Then set and verify `needs-reassessment`, or verify an existing effective marker. Distinct changes retain their own notifications. Use an established equivalent label, status, field or queue instead of also applying the default. Preserve or restore the prior status for a single-valued field. Unclear mappings, missing labels or permissions leave the operation pending without changing project configuration.
- Notify closed issues without reopening or requeuing them. Record why investigation is unnecessary or find an existing covering follow-up before creating authorized work. Prefer the triggering feature when the old parent is closed. Verify each original and return link, including when several issues share a correction. Apply open-work delivery to applicable follow-ups.
- Track each effect separately. On timeout or interruption, the [original sender recovers](issue-orchestration.md#recover-the-original-task-and-preserve-effects) and checks source, target, version, difference and existing platform evidence. An uncertain read cannot justify a repeat. Complete only confirmed gaps. A Comment alone leaves required marking outstanding even if someone has assessed the change. Prior verified delivery and linked settlement explain an absent marker and prevent remarking.

The sender retains incomplete obligations through recoverable failure or a wait for permission. A reminder cannot discharge them. All required targets, effects and links must be confirmed before propagation completes. The sender can then finish independently of assessment.

## Verification Items

<a id="escalation-through-independent-channels"></a>

### Escalation through independent channels

Verifies:

- [An incomplete report reaches an owner](../problem/cross-issue-change-propagation.md#an-incomplete-report-reaches-an-owner)

Scope:

- Host interpretation of the Rule in conversation, worker handoff and isolated review.

Expected evidence:

- A partial report reaches the outer owner directly or through the earliest available handoff, preserving communication gaps, read-only review, pending human decisions and unaffected activity.

<a id="impact-analysis-follows-meaning-and-provenance"></a>

### Impact analysis follows meaning and provenance

Verifies:

- [Historical references and unreferenced effects both count](../problem/cross-issue-change-propagation.md#historical-references-and-unreferenced-effects-both-count)

Scope:

- Read-only comparison across cyclic references, partial replacement and changed decision dependencies.

Expected evidence:

- Results include historical, closed and external referrers and uncited semantic effects once each, distinguish affected review scope from reusable evidence and preserve tracker state.

<a id="bounded-query-reuse-preserves-gaps"></a>

### Bounded query reuse preserves gaps

Verifies:

- [Missing work and partial coverage remain visible](../problem/cross-issue-change-propagation.md#missing-work-and-partial-coverage-remain-visible)

Scope:

- Analyst handoff to retrieval and coverage analysis with complete, incomplete or restricted evidence.

Expected evidence:

- Complete inputs need no new reads. One missing issue prompts only the authorized lookup or a reported gap. Unowned acceptance, conflicting membership and established effects remain separately visible.

<a id="independent-target-decisions"></a>

### Independent target decisions

Verifies:

- [Confirmation releases only the ready recipients](../problem/cross-issue-change-propagation.md#confirmation-releases-only-the-ready-recipients)

Scope:

- Public Workflow and coordinated decision handoff up to the delivery boundary.

Expected evidence:

- Both routes release the same confirmed, authorized notices with any accessibility limits. An accepted correction and general write authority leave unconfirmed wording in draft. Matching approval still covers unchanged recipients. Local exclusions have reasons. This evidence alone cannot demonstrate delivery.

<a id="concurrent-analysis-and-delivery-ownership"></a>

### Concurrent analysis and delivery ownership

Verifies:

- [Overlapping reports preserve one sender](../problem/cross-issue-change-propagation.md#overlapping-reports-preserve-one-sender)

Scope:

- Coordinator and Propagation Worker handoffs across new evidence, converging causes and changed decisions.

Expected evidence:

- Duplicate intake reuses ongoing analysis. When separate analyses converge, an interrupted sender retains its target while another target proceeds immediately. Handoff precedes release. Only a substantive change produces a revised linked notice to earlier recipients.

<a id="notification-readback-and-repair"></a>

### Notification readback and repair

Verifies:

- [A partial notification remains outstanding](../problem/cross-issue-change-propagation.md#a-partial-notification-remains-outstanding)

Scope:

- Authorized real agent and tracker interaction on GitHub and GitLab for Comment, marker and subsequent recovery.

Expected evidence:

- Per-provider readbacks establish ordering, retained status and reuse of a shared marker. Uncertain Comment results prevent marking. Recovery after confirmed Comment creation completes only the missing effect. Verified settlement prevents replay. Report unexercised providers, overrides or failure paths separately.

<a id="shared-issue-body-updates"></a>

### Shared Issue Body updates

Verifies:

- [Concurrent deliveries preserve both references](../problem/cross-issue-change-propagation.md#concurrent-deliveries-preserve-both-references)

Scope:

- Coordinator and sender handoffs for distinct decisions editing one Body, including interrupted updates and authorized real tracker interactions on GitHub and GitLab.

Expected evidence:

- The second sender reads for its edit only after the first update is verified. A final readback shows both links and unrelated edits intact. Two successful individual checks alone cannot establish this result.
- An uncertain write holds only the affected Body while its sender checks the outcome and repairs proven gaps. Independent Comments and an issue with the same number in another project proceed without waiting.
- Distinguish handoff scenarios from actual agent and provider readbacks. Report unexercised interactions separately.

<a id="follow-up-coverage-and-return-links"></a>

### Follow-up coverage and return links

Verifies:

- [Closed work retains its history](../problem/cross-issue-change-propagation.md#closed-work-retains-its-history)

Scope:

- Sender selection of covering work and authorized tracker interaction for affected closed issues.

Expected evidence:

- Tracker readbacks link the shared follow-up to each original, distinguish a justified exclusion and preserve closed state. Unverified links or open-work effects keep delivery incomplete. Distinguish actual provider evidence from scenario-only coverage.
