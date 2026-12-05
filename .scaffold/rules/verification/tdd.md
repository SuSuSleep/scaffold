# verification.tdd

## Applies When

- Adding or changing executable software behavior
- Fixing software defects

## Guidance

- Use test-driven development by default. This local Rule supplies the requirement without a separate user request for each task. Apply the project-local `implement-with-tdd` Skill, including its unit and integration test sequencing and evidence requirements.
- Before changing production code for a behavior increment, write relevant tests and run them. Confirm that they fail because the intended behavior is missing or incorrect, rather than because of broken setup or unrelated errors. Then implement the smallest passing change and refactor while the tests remain green.
- Keep test scope proportionate to the change and its material failure paths. Preserve real affected interactions when they are the verification target; use controlled substitutes for dependencies outside that boundary according to the applicable verification Rules.
- Resolve missing test tools, environments, or other prerequisites before dependent production changes. Report blocked work and actual evidence; do not silently switch to writing tests afterward or claim an unobserved failing or passing step. Continue independent work where possible.
- Pure documentation, formatting, and equivalent mechanical changes outside this Rule's behavior scope use proportionate verification without artificial failing tests. Preserve relevant regression checks when refactoring existing behavior.
- Report the observed failing tests, passing tests, and remaining coverage limits. Passing tests written after implementation do not establish a completed test-first cycle.
- Project owners may deliberately revise, replace, or retire this local policy through Rule evolution; explicit user instructions take precedence. Resolve genuine policy conflicts before dependent work. Existing test files, a test framework, or lack of a per-task TDD request do not override this Rule.
