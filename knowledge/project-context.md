# Scaffold Project Context

## Project Purpose

Scaffold is a portable, knowledge-first software development harness. It materializes a project's complete active guidance locally so people and coding agents can establish, interpret, and evolve durable project knowledge without treating the installed package as runtime authority.

## Project Goals

<a id="enable-safe-project-local-harness-adoption"></a>

### Enable safe project-local Harness adoption

Enable project maintainers to initialize and maintain Scaffold in new or existing repositories while preserving the repository's structure and host-owned agent instructions.

<a id="support-evidence-based-deliberate-project-evolution"></a>

### Support evidence-based, deliberate project evolution

Enable maintainers and coding agents to use a visible, project-local Knowledge Model, Schema, Skills, Templates, and Rules to make and review knowledge-driven changes deliberately.

<a id="support-explicit-hybrid-solution-architecture"></a>

### Support explicit hybrid solution architecture

Enable projects to define and verify intentional responsibility boundaries among existing general-purpose AI agent hosts, Skills, deterministic programs, and the integrations that connect them.

<a id="prepare-reviewable-changes-from-explicitly-queued-issues"></a>

### Prepare reviewable changes from explicitly queued issues

Enable maintainers to delegate queued issue work through the project's existing change lifecycle and receive verified changes for human review, while retaining progress and control when work needs intervention.

## Domain Terms

- **Harness**: Scaffold's complete active, project-local guidance collection: Knowledge Model, Knowledge Schema, Skills, Templates, Rules, and agent guide.
- **Project Knowledge**: durable project intent, obligations, constraints, and reasoning represented according to the active Knowledge Model and Schema.
- **Knowledge Model**: the authority that defines the meaning of Project Knowledge concepts and their relationships.
- **Knowledge Schema**: the authority that defines how Project Knowledge is organized, represented, identified, and linked.
- **Project Rule**: a project-local, reusable engineering-practice instruction with a stable dotted identity.
- **Hybrid system**: a solution in which adaptive behavior executed by an AI agent and exact behavior executed by deterministic programs cooperate through explicit boundaries.
- **Agent host**: an existing external general-purpose AI coding environment, such as Codex or Claude Code, that executes adaptive behavior and can consume project Skills or exposed tools.
- **Skill**: an instruction artifact that guides an agent host's adaptive behavior; it does not independently execute that behavior.
- **Deterministic tool or bridge**: a program that performs exact, repeatable operations or exposes such operations to an agent through a CLI, API, or tool interface.
- **Integration component**: a program that makes Skills or tools available to an agent host, including installation into host-readable locations, tool exposure, or host-configuration updates.
- A **Workflow Skill** is a public entry that owns ordered phases, goals and required outcomes. A user can name it, the host can select it by task, or another Skill can reuse it.
- A **Supporting Skill** (also called a **model-invoked Skill**) is an internal method or lifecycle step used within an existing task.
- A **caller** requests another Skill's result and remains responsible for its own outcome. [Skill composition](solution/skill-composition.md) allows either kind of Skill in either role.
- **Candidate bundle**: the installed Scaffold package used to initialize or compare against a Harness; it is not an implicit runtime authority or merge source.
- A **Feature Tracking Issue** is the parent of a decomposed feature. A **Feature Work Item** is one direct child with an independently assessable result.
- The **Coordinator** owns a coordinated issue run. A **Propagation Worker** handles assigned cross-issue changes under a single sender assignment. **Reassessment** checks effective changes affecting a recipient after its current work finishes.
- **Low-level design (LLD)** explains how responsibilities and contracts fit together at module level, with function details where they affect correctness. Shared design settles choices others rely on. Local design fills in the remaining choices for one implementation.
- A **Verification Plan** connects the obligations of a particular change to the scenarios, checks, owners and evidence needed to judge it.
- A **Task Brief** carries the decisions, sources, scope, plan and unfinished work a participant needs to resume an assignment.
- **Ready for Reporting** means a coherent issue can describe the observed problem or desired outcome accurately, including remaining unknowns.
- **Ready for Implementation** means a proposal can enter the acceptance process under the Bug or Feature standard. Its rationale, material behavior, shared contracts and verification scenarios make acceptance assessable. It grants no authority to implement.
- A **Knowledge Baseline** identifies the accepted Project Knowledge and exact revision that participants can retrieve for prepared issue work. **K** is the full SHA of that commit. **M** is the integration commit under test for a parent feature.
- **Ready for Development** means the agreed scope has a usable accepted basis and its prerequisites are met. Every issue implementation requires formal preparation with a verified Knowledge Baseline and an accessible, applicable Verification Plan covering that work. Readiness grants no queue position or authority to implement or publish.

## Scope, Exclusions, and Unknowns

- Scaffold is distributed as a Node.js command-line package and supports Node.js 20 or later.
- The current product scope includes portable Harness initialization, project-local guidance resolution, deliberate update review, and precise knowledge-reference maintenance. The selected path-based reference design retires document-ID inspection; its realization and migration sequence are recorded in [Design, implementation, then representation migration](solution/knowledge-reference-lifecycle.md#design-implementation-then-representation-migration).
- The default Harness supports vendor-neutral definition of non-AI and hybrid solutions that use existing general-purpose agent hosts. Scaffold's current host-integration scope includes Codex and Claude Code.
- The first [specialized Writing Agent extension](solution/specialized-writing-agent.md) uses existing Codex execution with locally encapsulated writing instructions. Broader specialist-agent generation and additional domain agents remain outside this first extension.
- [Change definition](solution/change-lifecycle-and-methods.md#evidence-led-definition-and-non-mutating-handoff) covers ambiguous proposals across task types. [Issue creation](solution/issue-creation.md) also supports direct reports and authorized GitHub or GitLab filing before design or diagnosis is complete.
- The opt-in [Skill-guided issue orchestration](solution/issue-orchestration.md) guides an existing agent host, initially Codex, to check prerequisites for queued GitHub and GitLab issues and coordinate isolated implementation, verification, review branches and PRs/MRs, and issue reporting. Existing host capabilities supply worker execution and any scheduled continuation. Scaffold supplies Skill guidance and adds no issue runner, scheduler, or AI runtime. [Authorized work resumes when prerequisites are met](problem/issue-orchestration.md#resume-authorized-work-when-prerequisites-are-met). Automatic merge, issue closure, release and deployment are excluded.
- Scaffold does not implement an AI agent, model runtime, or inference system. Hybrid-architecture support does not by itself add another vendor adapter or require a machine-readable tool manifest.
- [Task-specific change workflows](solution/task-specific-change-workflows.md) support diagnosis alone, preparation of confirmed changes, defect repair and feature delivery. Direct work covered by accepted knowledge can proceed without an issue.
- Scaffold does not replace Git, issue tracking, CI/CD, or project-management systems; it does not require Scrum, a knowledge graph, or a vector database. The starter Harness provides [TDD by default with local policy ownership](problem/change-lifecycle-and-reconciliation.md#tdd-by-default-with-local-policy-ownership).
- The active local [coding Rules](../.scaffold/rules/coding/) provide the lint baseline for Scaffold development. No additional repository-specific formatter or code-style convention was identified from the available repository configuration and documentation; the Rules remain the authority for lint sources and procedures.
- Scaffold's repository uses [tagged package release](problem/package-release.md) to publish verified npm and GitHub Release artifacts from committed matching versions. Repository-specific release procedures remain outside the distributed Harness. Pull-request and branching conventions remain unresolved beyond use of Git.
