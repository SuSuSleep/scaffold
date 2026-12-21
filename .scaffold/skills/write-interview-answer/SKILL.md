---
name: write-interview-answer
description: Write a source-grounded spoken English interview answer, then review and revise it while preserving its communicative intent. Use when the user supplies an interview question and experience facts for drafting or rewriting an answer.
---

# Write Interview Answer

## Goal

Produce a spoken English answer through direct writing followed by one intent-preserving revision. The two stages use separate Codex processes under the project-local Writing Agent Soul.

## Entry Conditions

- An interview question and source facts are available.
- The project-local `init-writing-agent` resources, Bash, Node.js 20 or later, and an authenticated compatible Codex CLI are available.

## Phases

### Phase — Establish the Source Context

#### Goal

Preserve the question and factual boundaries needed for the answer.

#### Required Outcome

Collect the interview question, the user's source facts, and available target-company, role, and culture context. Ask for a missing question or source facts; do not invent a story. Culture context may guide emphasis but cannot establish personal experiences, motivations, results, or relationships. Missing culture context is allowed.

Represent the supplied content as a JSON object with string fields `question`, `sourceFacts`, and optional `companyCultureContext`. Preserve the user's facts and constraints when preparing this handoff. Do not add a Narrative Plan or choose an unrelated writing framework.

### Phase — Execute Direct Writing and Revision

#### Goal

Generate a first draft and assess it against the original writing intent.

#### Required Outcome

Resolve this Skill's actual local directory and invoke its `scripts/invoke.sh` through Bash, supplying the JSON object on standard input. The initial runner accepts no CLI arguments. Example from the project root:

```bash
bash .scaffold/skills/write-interview-answer/scripts/invoke.sh <<'CONTEXT'
{
  "question": "Why did you choose an incremental rollout?",
  "companyCultureContext": "Engineering role; values measured risk and clear communication.",
  "sourceFacts": "I chose a small traffic share so we could detect compatibility problems before expanding. I did not collect timing or revenue metrics."
}
CONTEXT
```

The runner supplies both required stages with local instructions. The writer must apply [draft-interview-answer](skills/draft-interview-answer/SKILL.md) with the [direct-writing Prompt](prompts/direct-writing.md). A fresh reviewer must apply [revise-interview-answer](skills/revise-interview-answer/SKILL.md) with the [revision Prompt](prompts/revision.md) to the original writing request, unchanged context and exact first draft. Both stages use the Writing Agent launch script directly without invoking the `init-writing-agent` Workflow.

Each stage uses the configured model in a new ephemeral, read-only Codex process. The runner owns temporary final-message files outside the project and cleans them up. It returns only the successful reviewer's final response on stdout; stage diagnostics use stderr. It does not modify the Soul or persistent host configuration.

### Phase — Return the Interview Answer

#### Goal

Present the answer and its material limits accurately.

#### Required Outcome

Return `Narrative issues` and `Revised spoken answer`, followed by `Material limitations` only when needed. Preserve an effective draft unchanged. Surface invalid input, missing resources, failed or interrupted stages, and missing or empty results; do not substitute an initial draft for a failed revision or retry silently.

These output checks establish structure, not factual or narrative correctness. Assess whether the answer stays grounded in the supplied facts and develops the listener's understanding. The runtime can still inherit host/project guidance and Skills. The experimental prohibitions on Skills, external sources, and file edits are separate test controls, not production writing instructions.

## Required Outcomes

- The answer uses relevant source facts and natural spoken-English paragraphs.
- One fresh review improves the listener's understanding only where useful.
- Working prose, meaningful reasoning, outcomes, reflections, and factual boundaries are preserved.
- Material limitations are separated from the spoken answer; execution failures remain visible.
