---
name: init-writing-agent
description: Launch a specialized Codex Writing Agent for drafting, revising, or answering writing questions under its own basic instructions. Use when writing-specific behavior is requested; ordinary coding work stays with the main agent.
---

# Initialize Writing Agent

## Goal

Delegate writing to a separate Codex CLI process using this extension's local Soul. The main agent supplies the task and context; the Writing Agent chooses any applicable internal methods.

## Entry Conditions

- A writing task needs the specialized Writing Agent.
- Bash, Node.js 20 or later, and an authenticated Codex CLI supporting `model_instructions_file` are available.

## Phases

### Phase — Prepare the Writing Task

#### Goal

Give the Writing Agent enough information to work without the main conversation.

#### Required Outcome

Pass the writing request, source material, intended audience, requested language and format, and any material constraints that are known. Identify project knowledge or source paths when relevant. Do not invent missing facts or select writing methods for the specialist. The main agent need not read `SOUL.md` or internal writing Skills.

### Phase — Launch the Writing Agent

#### Goal

Run the task with the project-local basic instructions.

#### Required Outcome

Resolve this Skill's actual local directory, then invoke `scripts/invoke.sh` explicitly through Bash. Supply the task on standard input and Codex execution options as separate arguments. For example, from the project root:

```bash
bash .scaffold/skills/init-writing-agent/scripts/invoke.sh \
  --sandbox read-only --ephemeral <<'TASK'
Revise the following answer in English for an engineering interview.
Keep the facts accurate and answer only why I chose incremental rollout.
Source: I compared a full migration with incremental rollout. I chose the
incremental approach so we could observe failures on a small traffic share.
TASK
```

Use the working directory and access appropriate to the actual task. The example reads sources and returns prose; file edits require the task's authorization and suitable access. Arguments are `codex exec` options, not another positional prompt or a `resume`/`fork` command. Use native options such as `-C`, `--json`, or `-o` when needed. The launcher adds a task-level bootstrap and Codex appends piped standard input to it.

The launcher sets `model_instructions_file` for this invocation without editing configuration. It supplies the extension location and discovery instructions separately from the unchanged Soul. Optional local `skills/` and `prompts/` are read by the specialist when applicable; they need not exist. First-version writing uses the supplied Soul without bundled writing methods.

This replaces the child's built-in basic instructions. Applicable project/user guidance, configuration, Skills, and integrations may still be loaded; it does not provide complete context isolation.

### Phase — Handle the Result

#### Goal

Return the writing outcome accurately to the caller.

#### Required Outcome

Inspect the process result and return its writing output. Surface launch errors, nonzero exit status, or interruption; do not report them as completed writing or silently retry. Relay requests for missing facts to the user when needed. Do not rewrite the answer merely to repeat its conclusion.

## Required Outcomes

- Writing runs under the local Soul without persistent changes to the main agent's instructions or host configuration.
- The Writing Agent chooses its own applicable writing methods.
- Results and failures remain visible to the caller.
