# Specialized Writing Agent

## Intent

Scaffold maintainers want to extend an existing coding agent with writing-specific behavior while retaining its normal coding behavior. Writing is the first specialization; it does not require a general agent-generation framework or additional specialist agents in the first release.

Related-to: [Existing-agent portability](hybrid-system-architecture.md#existing-agent-portability).

## Requirements

<a id="on-demand-writing-specialization"></a>

### On-demand writing specialization

The user must be able to request a writing task under independently maintained writing-specific basic instructions without permanently changing the main agent's basic instructions or project and user configuration. Normal coding work continues to use the main agent's existing behavior.

<a id="writing-method-selection-within-the-specialist"></a>

### Writing method selection within the specialist

The writing specialist must interpret the supplied writing task and select applicable writing methods itself when available. Writing must remain usable when no optional methods are installed. The main agent must be able to delegate the task and relevant context without selecting those methods or loading the specialist's basic instructions.

<a id="question-focused-writing"></a>

### Question-focused writing

The writing specialist must include the information needed to answer the current question, omit secondary details and unnecessary project history, and avoid repeating understood reasoning, decisions, or outcomes merely for emphasis. Background and experience details belong only when they help explain the experience relevant to that question.

<a id="observable-writing-execution-outcomes"></a>

### Observable writing execution outcomes

The calling agent must receive the writing execution's result or an observable failure. Missing required resources, an unavailable execution dependency, and execution failure must not be represented as successful writing completion.

Derived-from: [Explicit hybrid responsibility allocation](hybrid-system-architecture.md#explicit-hybrid-responsibility-allocation), applied to the specialist handoff and launch boundary.

## Acceptance Criteria

<a id="writing-specialization-leaves-main-behavior-intact"></a>

### Writing specialization leaves main behavior intact

For:

- [On-demand writing specialization](#on-demand-writing-specialization).

Given:

- the main agent retains its normal coding instructions and the writing specialist has its own basic instructions.

When:

- a supplied writing task is delegated to the specialist.

Then:

- the specialist executes with its writing-specific basic instructions; and
- no persistent change to the main agent's basic instructions or project and user configuration is required.

<a id="specialist-selects-applicable-writing-methods"></a>

### Specialist selects applicable writing methods

For:

- [Writing method selection within the specialist](#writing-method-selection-within-the-specialist).

Given:

- a writing task, relevant task context, and available writing-method descriptions are supplied without a method choice by the main agent.

When:

- the specialist interprets the task.

Then:

- the specialist chooses and reads the applicable writing-method guidance before applying it.

<a id="writing-remains-usable-without-optional-methods"></a>

### Writing remains usable without optional methods

For:

- [Writing method selection within the specialist](#writing-method-selection-within-the-specialist).

Given:

- a writing task and relevant context are supplied, and no optional writing methods are installed.

When:

- the specialist interprets the task.

Then:

- it performs the task under its writing-specific basic instructions without requiring an unrelated method installation.

<a id="answer-stays-focused-on-the-current-question"></a>

### Answer stays focused on the current question

For:

- [Question-focused writing](#question-focused-writing).

Given:

- a question about one experience and source material containing relevant facts alongside secondary project details and repeated outcomes.

When:

- the specialist writes the answer.

Then:

- it answers the question using the needed facts;
- it includes background, decisions, and outcomes only when they explain that experience; and
- it leaves secondary details for follow-up and does not repeat the same point merely for emphasis.

<a id="writing-result-and-failure-reach-the-caller"></a>

### Writing result and failure reach the caller

For:

- [Observable writing execution outcomes](#observable-writing-execution-outcomes).

Given:

- the calling agent supplies a writing task for execution.

When:

- execution completes, fails, or cannot start because a required resource or execution dependency is unavailable.

Then:

- successful execution makes its result available to the caller; and
- a failed or unavailable execution remains observable as failure with useful diagnostics.
