# Codex execution

Use the existing Codex host with ChatGPT sign-in. These are project preferences. Check actual support at execution time.

| Seat | Model | Reasoning effort |
| --- | --- | --- |
| A | `gpt-6.3-astra` | `high` |
| B | `gpt-6.2-sol` | `high` |
| C | `gpt-6.1-sol` | `high` |

Apply explicit user overrides after checking that the three models remain distinct. Record their scope. A replacement applies only to this session unless the user explicitly requests a permanent project preference. Never alter global configuration, switch to billed API access or request a key.

## Select a route for each seat

Prefer native subagents. Check available models, effort selection, isolated context and tool controls. Request the exact model and effort with a fresh history (for example, `fork_turns="none"` where supported). Give only the common task and any current assignment. Use read-only access without external write tools. Run in parallel where possible, in batches or serially if capacity is limited. Keep contexts distinct even at capacity one.

When native delegation, isolation, read-only restrictions or selection controls are unavailable, or a launch has failed, use CLI for just that seat. Distinguish missing controls from an explicit rejection of the requested model or effort. The latter requires a user decision.

## Independent CLI process

Check `codex login status`, `codex exec --help` and local feature support. Verify the existing ChatGPT session will be used and no environment override selects another provider or API credentials. Use a new local ephemeral process per assignment. Never resume another thread.

Prepare an isolated working root containing only the authorized snapshot and needed guidance. Keep peer material, private prompts, outputs and execution records outside it and inaccessible to the reviewer. Verify effective host restrictions, hooks and tools before use. The shell sandbox alone does not restrict connected services or guarantee read isolation. If required isolation, applicable policy or exclusion of external writes cannot be ensured, treat that route as unavailable.

For a compatible local CLI, set `snapshot` to the isolated repository path, `model` to the selected seat model and `assignment` to that seat's private input file. Pass the task as data on stdin. Use the selected effort if the user has authorized a replacement.

```sh
codex exec -c 'approval_policy="never"' --ephemeral --sandbox read-only --cd "$snapshot" \
  --ignore-user-config --disable apps --disable plugins --disable memories \
  --disable multi_agent --disable multi_agent_v2 \
  --model "$model" -c 'model_reasoning_effort="high"' - < "$assignment"
```

Use process-local options only where they preserve required controls. Track the process handle, exit status, diagnostics and final reply privately. Check effective configuration against the request. A successful launch or exit alone supplies no review. After extracting the required evidence, clean up temporary copies and output safely.

## Verify and recover

For either route record observed model, effort, isolation, permissions, route, reviewed version, coverage, limits and returned evidence. Check the response belongs to this seat, task and version. Treat an unverified setting, incomplete reply or scope mismatch as a gap. Never silently accept a fallback model.

- **Unsupported model or effort.** Return `BLOCKED` with affected seats, evidence and the needed configuration choice. Ask the user for a replacement. Do not downgrade, duplicate or skip a seat. Preserve valid replies.
- **Timeout or uncertain status.** Inspect the original process or subagent and any returned work. Wait while active. Keep uncertain work pending without duplicate dispatch.
- **Confirmed failure.** Distinguish launch failure from a stopped execution with missing or incomplete output. Respect service delays and host and project retry limits. Automatically continue just the missing assignment in the original isolated context if available. For an ended CLI process or exhausted context, start fresh with the same model and effort, common task and current item only. Preserve prior valid votes. Never include other seats' judgments.
- **No usable routes, exhausted quota or no further permitted retry.** If execution cannot continue, return available results, reason, affected coverage and resume point under the [committee return rules](../SKILL.md). Use `PARTIAL` with results and `UNAVAILABLE` without. Do not claim a pass.
