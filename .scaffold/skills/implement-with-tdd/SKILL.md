---
name: implement-with-tdd
description: Implement software changes with test-driven development. Use when the user requests TDD or active Project Rules require it, to define behavior with failing unit and integration tests before implementation, make the smallest passing change, and refactor safely.
---

# Implement with TDD

1. Identify the behavior and acceptance expectation to demonstrate from the supplied change, constraints, and relevant existing tests.
2. Resolve the active implementation policy from Project Rules and user instructions. An applicable Rule already requires this method without an additional per-task request; do not treat required TDD as optional. Honor explicit user direction and deliberately customized local policy. When neither requires this method, it remains an available strategy rather than a requirement imposed by this Skill.
3. For each behavior increment, define both unit tests for the individual behavior and integration tests for the affected interactions between components or across boundaries. Unit tests alone do not satisfy this TDD method.

   Use the impact analysis's material success and failure outcomes to select scenarios. If no outcome summary was supplied, establish these scenarios from the supplied change, applicable contracts, and caller behavior. Cover failure handling at its responsible unit and propagation or translation through the affected interaction. Assert caller-visible results, whether dependent calls run, and relevant side effects; include retry limits, cleanup, or partial completion when applicable. Resolve missing material handling expectations before writing tests that would invent them.

4. Write both levels of tests before changing production code for that increment. Keep dependencies outside each test's verification boundary controlled; integration tests must exercise the actual interaction being verified rather than substitute it.
5. Run the new or updated unit and integration tests before implementation. Confirm that each fails because the intended behavior is missing or incorrect, rather than because of broken setup or unrelated errors. If either level cannot run, report the constraint and do not claim a completed failing-test step for that level.
6. Only after confirming the intended failures at both levels, make the smallest production change that makes both sets of tests pass. Do not defer integration tests until after implementation.
7. Refactor only while the relevant unit and integration tests remain green. Repeat the failing-test, passing-change, and refactoring cycle for each behavior increment.
8. Run the relevant regression tests and report the unit and integration results separately, including the observed failures before implementation, material outcomes still unverified, and any constraint that prevented full verification. Do not encode project-specific frameworks or test commands in this Skill.
