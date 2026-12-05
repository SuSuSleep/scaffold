# coding.lint-python

## Applies When

- Implementation affects Python: `.py`, `.pyi`, or files identified as Python by project evidence
- Establishing initial lint guidance for Python project scopes

## Guidance

- Apply `coding.linting`. The local preset below is the active starter source. The `initialize-project` Skill replaces starter references with established existing project configurations; retain separate selections by package/scope when sources differ.
- Configuration source: `.scaffold/skills/lint-code/configs/ruff.toml`.
- Working directory: project root; narrow or replace it for the selected package as needed.
- Local preset: `.scaffold/skills/lint-code/configs/ruff.toml`.
- Preset toolchain: Ruff in the project's chosen environment; tested with Ruff 0.17.6. Verify compatibility with the selected configuration instead of silently replacing a project's pinned tool.
- The preset explicitly enables `E4`, `E7`, `E9`, and `F`, plus `B006` (shared mutable defaults), `B012` (jumps from `finally`), `B023` (loop-variable capture), `B904` (explicit exception chaining), `RUF100` (unused `noqa`), and `I001` (import grouping/sorting). Preview and unsafe fixes remain disabled; formatting and other rule groups remain project choices. No Python target version is imposed; select one in a project wrapper if needed.
- Inspect mutable-default and closure repairs for intentional shared state or binding semantics. B006's automatic fix is unsafe and must not be enabled merely to clear a diagnostic. For B904, choose `raise ... from error` or a justified `from None` according to the established error boundary; explicit chaining does not mean that causes should always be exposed or suppressed.
- I001 applies by default. If imports have an actual initialization, registration, or patch-order dependency, preserve the smallest necessary region with `# isort: off` / `# isort: on` or an appropriate single-import action comment, and explain the dependency nearby. This is an evidence-backed order exception, not permission to suppress diagnostics merely to pass. Correct package classification through settings such as `known-first-party` instead of disabling sorting. Inspect import-order changes for behavior effects even when Ruff offers a safe fix. Other active rules, including unused-import checks and RUF100, still apply.
- When the active source is the preset, use the following templates from the selected working directory. Replace `<config>` with the explicit path relative to that directory and `<files...>` with separately quoted affected file arguments; resolve `ruff` to the project's environment executable:
  - Coverage: `ruff check --config <config> --no-cache --force-exclude --show-files -- <files...>`.
  - Check: `ruff check --config <config> --no-cache --force-exclude --no-fix --no-fix-only -- <files...>`.
  - Fix: `ruff check --config <config> --no-cache --force-exclude --fix --no-fix-only --no-unsafe-fixes -- <files...>`.
- An explicit config path prevents automatic config discovery. Do not combine it with `--isolated` (which ignores config files). The final check explicitly disables configured fix behavior so it cannot change source files. Compare coverage output with intended scope; excluded files remain uncovered rather than a pass.
- During Skill initialization, inspect existing configurations and project scripts/CI to establish the source for each applicable scope. For Ruff, inspect `ruff.toml`, `.ruff.toml`, and the actual Ruff settings in `pyproject.toml`; a `pyproject.toml` without Ruff settings is not a Ruff configuration. Preserve an established different Python linter when project evidence identifies it. Record the source, working directory, compatible toolchain, and check/fix commands in place of starter references; unresolved competing sources require direction.
- For an initialized or user-selected existing config, do not implicitly add the preset. A selected Ruff wrapper may deliberately use `extend` to compose the local preset; paths and Python-version behavior must be reviewed for that wrapper.
- Do not use `--exit-zero`, `--fix-only`, `--add-noqa`, or rule-selection overrides to manufacture passing evidence. Safe fixes still need inspection, and remaining diagnostics may require manual repair.
