# coding.lint-javascript-typescript

## Applies When

- Implementation affects JavaScript or TypeScript: `.js`, `.mjs`, `.cjs`, `.jsx`, `.ts`, `.mts`, `.cts`, or `.tsx`, or files identified as these languages by project evidence
- Establishing initial lint guidance for JavaScript or TypeScript project scopes

## Guidance

- Apply `coding.linting`. The local preset below is the active starter source. The `initialize-project` Skill replaces starter references with established existing project configurations; retain separate selections by language/package when sources differ.
- Configuration source: `.scaffold/skills/lint-code/configs/eslint.config.mjs`.
- Working directory: project root; narrow or replace it for the selected package as needed.
- Local preset: `.scaffold/skills/lint-code/configs/eslint.config.mjs`.
- Preset toolchain: project-local ESLint with flat-config support and `defineConfig` (ESLint 9.22+ or 10), `@eslint/js` matching its major, `typescript-eslint` 8, and a TypeScript version supported by that release. Resolve imports from the local config's directory through the project's installed dependencies. These packages are not Scaffold runtime dependencies. Tested with ESLint 10.15.0, `@eslint/js` 10.0.1, `typescript-eslint` 8.74.0, and TypeScript 5.9.3.
- The preset applies ESLint recommended rules to JS and TypeScript recommended rules only to TS, plus `curly`, `eqeqeq`, `prefer-const`, `array-callback-return` (without additional `forEach` checks), `no-promise-executor-return`, and `no-unreachable-loop`. Repair missing callback returns, ignored Promise-executor return values, and loops that cannot reach a second iteration according to the intended behavior rather than only removing diagnostics.
- TypeScript additionally enables `@typescript-eslint/no-floating-promises` and `@typescript-eslint/no-misused-promises`. The preset uses `projectService: true` and the selected working directory as `tsconfigRootDir`; each TS file must belong to a discoverable `tsconfig.json` project, including the nearest package project in a monorepo. Run from the documented project/package directory. Custom tsconfig layouts need deliberate project configuration. Do not silently disable typed rules or enable a broad default-project fallback when project membership cannot be established; report the affected checks as unverified.
- These two typed rules use their standard options, including checks on Promise-returning callbacks supplied where `void` is expected. Handle asynchronous completion and rejection deliberately. A `void` marker can express intentional detached work to the linter but does not handle a rejected Promise or replace establishing its error/lifecycle owner.
- JavaScript does not require a TS project. The preset supports JSX/TSX syntax; framework plugins, browser/Node runtime globals, and project-specific module modes require deliberate local configuration. `.js` follows ESLint's module default; explicitly configure CommonJS `.js` projects when needed. Do not rewrite valid runtime code to satisfy a preset missing the project's environment.
- When the active source is the preset, use the following command templates from the selected working directory. Replace `<config>` with its explicit path relative to that directory and `<files...>` with separately quoted affected file arguments; do not execute placeholders literally:
  - Check: `./node_modules/.bin/eslint --no-config-lookup --config <config> --no-cache --max-warnings 0 -- <files...>`.
  - Fix: the same command with `--fix` before `--`.
- During Skill initialization, inspect native configurations (such as `eslint.config.*`, `.eslintrc*`, or `package.json`'s `eslintConfig`), project lint scripts and CI to establish the existing source for each applicable scope. Record its path, working directory, compatible toolchain, and equivalent check/fix commands in place of the starter references. Merely finding a file does not demonstrate that the installed tool can load it; unresolved competing sources require direction.
- For an initialized or user-selected project config, do not force flat-config flags on a legacy setup or pass an entire `package.json` as an ESLint config. Preserve the project's established lookup/composition behavior when required by the selected format, and verify it uses the recorded source. A selected project wrapper may import the local preset and add project globals, framework rules, or overrides; this composition must be explicit in that wrapper.
- Preserve ignored-file diagnostics and confirm file coverage. Exit zero on an empty or ignored scope does not establish that affected code was checked. Never use `--quiet`, `--no-warn-ignored`, suppressions, or changed warning thresholds to conceal failures.
