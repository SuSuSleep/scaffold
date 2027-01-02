---
name: verify-change
description: Verify a completed software change proportionate to its risk in Scaffold. Use when confirming requirements, behavior, design expectations, tests, checks, or unresolved verification limits before reporting completion.
---

# Verify Change

## Recheck scope on the actual revision

1. [Trace coverage](../implement-change/references/coverage.md) from accepted intent through the applicable plan to each required check. Compare it with the actual diff, callers, dependency paths and downstream effects. Reopen exclusions the change now reaches. Return missing cases for completion and disputed expectations for decision. Hold only dependent work.
2. Identify the smallest verification that can demonstrate each changed behavior within its evidence boundary and applicable dependency constraints. For hybrid behavior, distinguish deterministic component checks, Skill-guided adaptive scenarios, and integration checks; keep the real agent-tool interaction in scope when that boundary is the target. Increase coverage for higher-risk behavior, interfaces, migrations, security-sensitive code, or irreversible effects.
3. For affected software calls, use the impact analysis's outcome summary and recheck it against contracts, changed code, and caller behavior for omitted material failures. If no summary was supplied, establish the material outcomes from the supplied change and those sources. Map each material outcome to checks at its handling component and affected interaction boundaries, or to an explicit coverage limit. Verify caller-visible results, propagation or translation, whether subsequent calls run, and side effects; include retry limits, recovery, cleanup, and partial or uncertain completion when applicable. Group equivalent outcomes by handling and consequences rather than merely counting HTTP status codes. Resolve missing material expectations instead of deriving the expected result solely from the implementation under test.
4. Check actual module placement, public access, private boundaries and dependency direction against accepted design and local Rules. Run mandatory architecture and import checks and keep their output. Where automation is absent or misses a path, show the relevant diff, imports, call sites or runtime trace. Locate violations even if behavior appears correct. Disclose any uncovered paths. Inspection cannot waive a required tool.
5. Run the relevant checks. For code, apply local `lint-code` in its non-mutating verify stage. Retain source, tool, command, coverage and results. Never pass gaps or silently replace the source. Check both success and failure paths. A caught exception alone does not establish correct failure handling.

## Return evidence to the caller

For each check compare expected and observed behavior, including prohibited effects. Keep the obligation, applicable plan locator and revision, owner, repository, full tested SHA, environment, method, inputs, original outputs or links, limits and outstanding action. For applicable TDD preserve the actual unit and integration failures, their causes and timing relative to production edits, then both passing runs. Setup errors cannot demonstrate a missing behavior.

| Observation | Check result |
| --- | --- |
| Current evidence demonstrates the required outcome | PASS |
| Actual behavior violates the expectation | FAIL |
| A prerequisite is missing, including an unresolved gap in the plan or environment | BLOCKED |
| An available check was skipped or never run | NOT TESTED |

Require every necessary check to pass before claiming success. Show which check prevents acceptance and who can resolve it. Preserve failures and untested scope even when another check of the same criterion passes. Reuse evidence only for the same tested target, scope and environment while its premises remain valid. A changed target needs fresh verification. A missed commitment invalidates affected evidence even at unchanged versions.
