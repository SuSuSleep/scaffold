# Specialized Writing Agent Extension

## Capabilities and Architecture

<a id="encapsulated-writing-specialization"></a>

### Encapsulated writing specialization

Provide a project-local `init-writing-agent` entry Skill that guides the main agent to launch a separate Codex CLI process for writing work. Codex remains the external runtime that executes adaptive behavior; the Skill and its resources supply instructions.

Related-to: [Existing-agent tool integration](hybrid-agent-tool-architecture.md#existing-agent-tool-integration).

#### Responsibilities

<a id="writing-task-routing-and-handoff"></a>

##### Writing task routing and handoff

Realizes: [Encapsulated writing specialization](#encapsulated-writing-specialization).

The main agent identifies a writing task and passes its task instructions and relevant context through the entry Skill's launch interface. It does not need to read the Writing Soul or choose the specialist's internal writing methods. Coding work remains with the existing main-agent behavior.

<a id="specialist-writing-judgment"></a>

##### Specialist writing judgment

Realizes: [Encapsulated writing specialization](#encapsulated-writing-specialization).

The child Codex process interprets the task under the Writing Soul, discovers any available internal methods from the launch bootstrap, selects applicable guidance, and executes the writing work. Instruction resources guide behavior; they do not execute it independently.

<a id="bounded-specialist-launch"></a>

##### Bounded specialist launch

Realizes: [Encapsulated writing specialization](#encapsulated-writing-specialization).

The launch script resolves its local instruction resource, supplies task-level resource-discovery context, starts Codex with the per-invocation instruction override, and preserves the child process's input, output, diagnostics, and failure outcome. Missing or unreadable basic instructions, or an unavailable launch dependency, stop launch visibly. The wrapper does not silently retry, mask failure, or change persistent host configuration.

#### Components and Boundaries

- **Main Codex process** owns [Writing task routing and handoff](#writing-task-routing-and-handoff).
- **`init-writing-agent/SKILL.md`** guides the main agent's handoff, launch, and result handling. Its frontmatter describes when to select the extension.
- **Child Codex CLI process** owns [Specialist writing judgment](#specialist-writing-judgment). It depends on the installed Codex executable and the caller's applicable runtime configuration and authorization.
- **`init-writing-agent/SOUL.md`** contains only the owner-provided basic instructions. Optional internal **`skills/`** and **`prompts/`** hold locally added methods and task resources interpreted by the child process. The launch bootstrap supplies their locations; the main agent does not choose the internal method.
- **`init-writing-agent/scripts/invoke.sh`** owns [Bounded specialist launch](#bounded-specialist-launch). It depends on Bash, the supported Node.js runtime for safe configuration-path encoding, and Codex. Guidance invokes it explicitly through Bash so materialization need not preserve an executable permission bit.
- **`init-writing-agent/agents/openai.yaml`** supplies entry metadata under Scaffold's existing [Workflow discovery against local Skills](cli-and-guidance.md#workflow-discovery-against-local-skills). Internal writing methods do not need public entry metadata merely to be read by the child.

The launch interface accepts the task and relevant context on standard input and Codex execution options as arguments. It adds a resource-discovery bootstrap as Codex's positional prompt; Codex appends piped standard input to that prompt. Callers do not supply a second positional task prompt. The wrapper preserves the working directory, option argument boundaries, output, diagnostics, and completion outcome. Resource paths must survive spaces and shell metacharacters. The task handoff identifies required context locations because the child does not automatically receive the main conversation.

## Satisfies

- [Encapsulated writing specialization](#encapsulated-writing-specialization) satisfies [On-demand writing specialization](../problem/specialized-writing-agent.md#on-demand-writing-specialization), [Writing method selection within the specialist](../problem/specialized-writing-agent.md#writing-method-selection-within-the-specialist), [Observable writing execution outcomes](../problem/specialized-writing-agent.md#observable-writing-execution-outcomes), and [Question-focused writing](../problem/specialized-writing-agent.md#question-focused-writing).

## Design and Decisions

<a id="per-invocation-basic-instructions"></a>

### Per-invocation basic instructions

Launch `codex exec` with a `model_instructions_file` configuration override pointing to this extension's project-local `SOUL.md`. This replaces the child's built-in basic instructions for the invocation without editing project or global `config.toml`. The main process retains its own instructions. `SOUL.md` preserves the owner's supplied English text beginning “Include only the information needed to answer the current question.” unchanged; discovery instructions are supplied separately at task level rather than appended to the basic instructions.

The [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference) documents `model_instructions_file` as a replacement for built-in instructions. Supporting the setting does not itself demonstrate a successful end-to-end specialist launch.

This is a basic-instruction boundary, not complete context isolation. Applicable host and project guidance, configuration, Skills, and tool integrations can still affect the child process. The extension must not promise their absence or authority over higher-priority instructions.

<a id="specialist-resources-remain-inside-the-entry-skill"></a>

### Specialist resources remain inside the entry Skill

Keep the entry, Soul, launch helper, and any locally added internal writing Skills and task Prompts together under `.scaffold/skills/init-writing-agent/`. Soul is an internal resource of this extension rather than a new top-level Scaffold concept or global `souls/` registry. Existing Model, Schema, Rules, Templates, and workflow locations remain unchanged; no separate `.scaffold/workflows/` collection is introduced.

This uses [Package candidate and starter artifact provision](default-artifacts.md#package-candidate-and-starter-artifact-provision) and local full-replacement artifact ownership rather than adding a new configuration inheritance or runtime system. Existing initialized projects deliberately adopt the new candidate entry and its resources.

<a id="internal-methods-are-discovered-by-the-writing-agent"></a>

### Internal methods are discovered by the Writing Agent

The launcher supplies a task-level bootstrap identifying the child as the already launched Writing Agent, listing available `skills/<name>/SKILL.md` paths, and locating the extension's optional `prompts/`. The child inspects available method descriptions, then reads the selected methods' full instructions; it executes the delegated task rather than launching the entry again. Nested resources are not assumed to be natively registered Skills. The entry exposes how to invoke the specialist and what context to pass, while domain-specific method selection remains inside the child.

The first version uses the owner-provided Soul and native writing ability without automatically bundling business-writing, humanizer, or behavioral-interview Skills. Optional method and prompt directories need not exist. Their absence is supported and does not prevent writing; later project-local resources remain inside this entry's ownership boundary.

The first extension establishes a concrete writing boundary. It does not add research or analysis agents, a general agent generator, or a replacement Codex runtime.

The separate [Interview answer writing workflow](interview-answer-writing.md#direct-writing-and-intent-preserving-revision) composes its own internal drafting and revision methods over this launch interface and unchanged Soul. This leaves the generic initializer usable without those interview-specific resources.

## Verification Items

<a id="launch-argument-and-process-outcome-preservation"></a>

### Launch argument and process outcome preservation

Verifies:

- [Writing result and failure reach the caller](../problem/specialized-writing-agent.md#writing-result-and-failure-reach-the-caller).

Scope:

- deterministic launch-script behavior and its process boundary with Codex.

Expected evidence:

- execution options, task standard input, working directory, output, diagnostics, and exit outcomes cross the launch boundary correctly, including resource paths containing spaces or shell metacharacters;
- resource-discovery instructions remain in the bootstrap while the basic-instruction file preserves the owner-provided text;
- missing Soul, unavailable Codex, and child failure remain observable without false success or automatic retry.

<a id="real-specialist-instruction-loading"></a>

### Real specialist instruction loading

Verifies:

- [Writing specialization leaves main behavior intact](../problem/specialized-writing-agent.md#writing-specialization-leaves-main-behavior-intact).

Scope:

- a real Codex launch through the extension with the project-local Soul override.

Expected evidence:

- the real child loads the selected project-local instruction resource while the main agent and persistent project and user configuration remain unchanged;
- tests of a substituted executable alone are not represented as evidence of actual Soul loading or complete context isolation.

<a id="adaptive-writing-method-selection"></a>

### Adaptive writing method selection

Verifies:

- [Specialist selects applicable writing methods](../problem/specialized-writing-agent.md#specialist-selects-applicable-writing-methods).

Scope:

- child-agent interpretation of a representative writing task and discovery of optional local methods supplied as a controlled fixture.

Expected evidence:

- without a method choice by the main agent, the child discovers fixture method descriptions, reads the applicable guidance, and applies it to the supplied task;
- the evidence distinguishes this adaptive scenario from repeatable launch-script checks.

<a id="writing-without-optional-method-resources"></a>

### Writing without optional method resources

Verifies:

- [Writing remains usable without optional methods](../problem/specialized-writing-agent.md#writing-remains-usable-without-optional-methods).

Scope:

- child-agent execution when the extension has no optional method or prompt directories.

Expected evidence:

- the child completes a bounded writing task under its Soul without treating absent optional resources as a launch failure.

<a id="focused-writing-under-the-provided-soul"></a>

### Focused writing under the provided Soul

Verifies:

- [Answer stays focused on the current question](../problem/specialized-writing-agent.md#answer-stays-focused-on-the-current-question).

Scope:

- a real Writing Agent response using the unchanged owner-provided basic instructions.

Expected evidence:

- a question-specific answer retains the needed experience details while omitting unrelated project history and repeated reasoning or outcomes;
- the assessment reports the observed response and its limits rather than claiming all adaptive writing is repeatable from one scenario.
