---
name: verify-change
description: Verify a completed software change proportionate to its risk in Scaffold. Use when confirming requirements, behavior, design expectations, tests, checks, or unresolved verification limits before reporting completion.
---

# Verify Change

1. Establish the changed behaviors and verification boundaries from the supplied change, applicable constraints, evidence expectations, and changed files.
2. Identify the smallest verification that can demonstrate each changed behavior within its evidence boundary and applicable dependency constraints. For hybrid behavior, distinguish deterministic component checks, Skill-guided adaptive scenarios, and integration checks; keep the real agent-tool interaction in scope when that boundary is the target. Increase coverage for higher-risk behavior, interfaces, migrations, security-sensitive code, or irreversible effects.
3. For affected software calls, use the impact analysis's outcome summary and recheck it against contracts, changed code, and caller behavior for omitted material failures. If no summary was supplied, establish the material outcomes from the supplied change and those sources. Map each material outcome to checks at its handling component and affected interaction boundaries, or to an explicit coverage limit. Verify caller-visible results, propagation or translation, whether subsequent calls run, and side effects; include retry limits, recovery, cleanup, and partial or uncertain completion when applicable. Group equivalent outcomes by handling and consequences rather than merely counting HTTP status codes. Resolve missing material expectations instead of deriving the expected result solely from the implementation under test.
4. Run the relevant existing checks. Add or update focused tests only when verification requires them or the Project Rules require tests. Keep failure scenarios controlled and reproducible within the applicable verification boundaries; preserve the actual interaction when that interaction is the target.
5. Inspect the result for requirement coverage, unintended regressions, and remaining uncertainty. Check both success and failure paths; a caught exception or a passing success-path test alone does not establish correct failure handling.
6. Report the checks run, their results, coverage limits, and any unresolved risk. Identify material outcomes still unverified and distinguish those from verified handling. Do not claim verification that was not performed or encode project-specific verification approach in this Skill.
