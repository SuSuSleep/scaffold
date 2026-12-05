# Interview Answer Writing Workflow

## Capabilities and Architecture

<a id="direct-writing-and-intent-preserving-revision"></a>

### Direct writing and intent-preserving revision

Provide the public `write-interview-answer` workflow with a direct-writer stage followed by one fresh reviewer stage. Both stages execute in separate Codex processes under the existing Writing Agent Soul. The reviewer receives the original writing request, question, company culture context, source facts, and the writer's draft; it does not depend on a separate Narrative Plan.

Related-to: [Encapsulated writing specialization](specialized-writing-agent.md#encapsulated-writing-specialization).

#### Responsibilities

<a id="interview-task-handoff"></a>

##### Interview task handoff

Realizes: [Direct writing and intent-preserving revision](#direct-writing-and-intent-preserving-revision).

The main agent collects the question, source facts, and available company/role/culture context, then invokes the public workflow. It does not compose a Narrative Plan or make the writing and revision judgments assigned to the specialist processes.

<a id="interview-writing-and-revision-judgment"></a>

##### Interview writing and revision judgment

Realizes: [Direct writing and intent-preserving revision](#direct-writing-and-intent-preserving-revision).

The writer Codex process interprets the direct-writing instructions and selects the facts needed for a spoken answer. The reviewer Codex process interprets the revision instructions, evaluates the listener's developing understanding, and makes only useful changes. Internal Skills and Prompts guide these adaptive judgments rather than executing them independently.

<a id="two-stage-execution-and-result-handoff"></a>

##### Two-stage execution and result handoff

Realizes: [Direct writing and intent-preserving revision](#direct-writing-and-intent-preserving-revision).

The deterministic runner validates required input and resources, launches each stage, transfers the original context and unchanged first draft, captures final messages, cleans up temporary intermediate files, and propagates failures. It does not decide narrative quality, invent missing facts, or implement deterministic semantic validation.

#### Components and Boundaries

- **Main agent** owns [Interview task handoff](#interview-task-handoff), guided by `.scaffold/skills/write-interview-answer/SKILL.md`.
- **Writer and reviewer Codex processes** own [Interview writing and revision judgment](#interview-writing-and-revision-judgment). Their stage tasks supply the respective internal `skills/draft-interview-answer/SKILL.md` and `skills/revise-interview-answer/SKILL.md` instructions plus `prompts/direct-writing.md` and `prompts/revision.md` from the workflow directory, with source paths retained.
- **The workflow's `scripts/invoke.sh` and implementation helper** own [Two-stage execution and result handoff](#two-stage-execution-and-result-handoff). They directly reuse the existing `init-writing-agent/scripts/invoke.sh` launch interface and unchanged `SOUL.md`, without invoking another workflow Skill.
- **`agents/openai.yaml` and existing Scaffold materialization/discovery** expose the public entry. The nested writing Skills remain internal instruction resources; they do not receive public workflow metadata merely to be read by the stage processes.

The runtime dependencies are Bash, the supported Node.js runtime, an authenticated compatible Codex CLI, and the project-local Writing Agent resources. The existing [basic-instruction boundary](specialized-writing-agent.md#per-invocation-basic-instructions) applies: inherited host instructions, configuration, and Skills may still affect either process.

## Satisfies

- [Direct writing and intent-preserving revision](#direct-writing-and-intent-preserving-revision) satisfies [Source-grounded spoken interview answer](../problem/interview-answer-writing.md#source-grounded-spoken-interview-answer), [Intent-preserving interview revision](../problem/interview-answer-writing.md#intent-preserving-interview-revision), and [Visible interview writing outcomes](../problem/interview-answer-writing.md#visible-interview-writing-outcomes).

## Design and Decisions

<a id="fresh-reviewer-with-original-context"></a>

### Fresh reviewer with original context

The runner starts two separate `codex exec` invocations rather than reusing the writer's session. The reviewer gets the original request and context alongside the first draft, retaining the factual basis for judging or correcting it. The default sequence is one direct draft and one revision, without an automatic revision loop or a separately generated Narrative Plan. This keeps the owner-selected process bounded while leaving narrative judgment with Codex.

<a id="structured-input-and-owned-stage-options"></a>

### Structured input and owned stage options

The runner accepts a JSON object on standard input with nonempty string `question` and `sourceFacts`, and optional string `companyCultureContext`. An omitted culture context is explicitly unavailable, not inferred. The entry preserves the user's supplied content when forming this object. The initial runner accepts no additional CLI options, inherits the caller's working directory and configured model, and owns the per-stage ephemeral, read-only, skip-Git-repository-check, and native final-message-output options.

Original context is passed to both stages. The runner reads each stage's internal Skill and Prompt and embeds their instructions in that stage's task, retaining their paths for provenance. These instruction resources do not add facts to the candidate's story or depend on native nested-Skill discovery. The runtime's final-message file is an intermediate result owned by the runner, outside the project; it is not an instruction for the writing agent to edit project files. Required resources and valid input are checked before launching either model process.

<a id="visible-failures-and-temporary-results"></a>

### Visible failures and temporary results

Only the successful revision's final message is written to the runner's standard output. Progress and runtime diagnostics use standard error. Invalid input, missing resources, unavailable dependencies, and failed, interrupted, or empty-output stages stop the workflow visibly. A failed or empty writer never starts the reviewer; a failed or empty reviewer never causes the first draft to be presented as a successful final result. Child exit failures propagate, there are no silent retries, and temporary intermediate files are removed after success or failure. Persistent project and user configuration remain unchanged.

These checks establish structure and execution outcomes, not the factual or narrative correctness of generated prose. Adaptive verification remains agent-mediated.

<a id="production-instructions-and-experiment-controls"></a>

### Production instructions and experiment controls

The direct-writing Prompt retains the owner's version without instructions to make the answer “complete” or “full.” The revision Prompt preserves the supplied intent-preserving revision directions and its output sections. Material limitations are separate from the spoken answer, and the final limitations section is omitted when no material limitation applies.

The owner's experimental prohibitions on reading Skills, external sources, and editing files belong to separate experiment fixtures, not the production writing Prompt. Production stages read their own internal Skills and Prompts. No existing business-writing, humanizer, or behavioral-interview Skill is automatically bundled by this workflow, and text prohibitions alone do not establish runtime context isolation. A controlled experiment must record its actual resource access and execution settings separately from ordinary workflow verification.

## Verification Items

<a id="deterministic-stage-input-and-failure-handoff"></a>

### Deterministic stage input and failure handoff

Verifies:

- [Final sections and stage failures are visible](../problem/interview-answer-writing.md#final-sections-and-stage-failures-are-visible).

Scope:

- the runner's input validation, real local launch interface, stage sequencing, result capture, and cleanup, with the model dependency controlled outside this boundary.

Expected evidence:

- both stages receive unchanged original context and the reviewer receives the first draft;
- separate stage launches use the project-local Soul and owned options;
- invalid input or missing resources prevents model launch, writer failure prevents review, and reviewer failure does not expose a successful draft fallback;
- empty outputs and nonzero child outcomes are visible, temporary files are cleaned up, and only the final message reaches standard output.

<a id="real-source-grounded-spoken-answer"></a>

### Real source-grounded spoken answer

Verifies:

- [Answer uses relevant facts and separates limitations](../problem/interview-answer-writing.md#answer-uses-relevant-facts-and-separates-limitations).

Scope:

- the real writer and reviewer processes, their internal instruction resources, and a representative question with relevant facts, secondary details, culture context, and a factual limitation.

Expected evidence:

- actual stage results answer the question naturally, preserve source boundaries, and separate material limitations;
- culture context guides emphasis without fabricating the candidate's experiences;
- observed behavior and any limits are reported without claiming general repeatability from a single adaptive scenario.

<a id="real-intent-preserving-revision"></a>

### Real intent-preserving revision

Verifies:

- [Revision improves the listener's line of understanding](../problem/interview-answer-writing.md#revision-improves-the-listeners-line-of-understanding).

Scope:

- the actual revision Skill and Prompt interpreted by Codex with original context and a draft containing known narrative issues.

Expected evidence:

- the reviewer identifies specific issues and improves their placement, relevance, or repetition while retaining meaningful reasoning, outcomes, reflections, and factual boundaries;
- no independent Narrative Plan or invented relationship is required.

<a id="real-preservation-of-an-effective-draft"></a>

### Real preservation of an effective draft

Verifies:

- [Effective draft is preserved](../problem/interview-answer-writing.md#effective-draft-is-preserved).

Scope:

- the actual revision instructions interpreted by Codex with an already effective draft.

Expected evidence:

- the revised spoken-answer section preserves the draft unchanged and the reviewer does not invent material narrative issues.
