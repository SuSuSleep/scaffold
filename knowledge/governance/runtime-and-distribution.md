# Runtime and Package Distribution

> Evidence source: [`package.json`](../../package.json) and [`README.md`](../../README.md), inspected 2026-08-20.

## Purpose

Scaffold is distributed as a Node.js package with a `scaffold` command-line entry point. The package declares its supported runtime through the Node engine field.

## Applies When

The package is published, run from its command-line entry point, developed locally, or verified in automation.

## Does Not Normally Apply When

Documenting Problem-space intent that has no runtime or package-distribution consequence.

## Records

<a id="supported-nodejs-runtime"></a>

### Supported Node.js runtime

Concept: Constraint

Scaffold must support execution on Node.js 20 or later. Changes to package behavior, dependencies, or verification must preserve compatibility with that supported runtime range.

Constrains:

- [Scaffold command-line interface](../solution/cli-and-guidance.md#scaffold-command-line-interface).
- [Package candidate and starter artifact provision](../solution/default-artifacts.md#package-candidate-and-starter-artifact-provision).

<a id="trusted-publishing-identity-and-runtime"></a>

### Trusted publishing identity and runtime

Concept: External Contract

Applies to this repository's selected npm Trusted Publishing path. npm requires an authorized CI identity for the configured repository and workflow, with direct package publishing permitted, and matching package repository metadata. GitHub Actions must expose the required OIDC identity permission on a supported hosted runner. The publishing environment requires Node.js 22.14.0 or later and npm 11.5.1 or later; this does not change the consumer runtime constraint above.

Source: [npm Trusted Publishing documentation](https://docs.npmjs.com/trusted-publishers/), consulted 2026-12-05. Provider configuration and tool requirements must be checked when this integration changes.

Constrains:

- [Verified tagged publication](../solution/package-release.md#verified-tagged-publication).

## Verification

- Confirm that `package.json` declares `node >=20` in `engines`.
- Run the project test suite on a supported Node.js version before release.
- Verify the selected trusted-publishing identity and runtime in the hosted environment; local test success alone does not establish external publishing authority.

## Related Knowledge

- [Scaffold command-line interface](../solution/cli-and-guidance.md#scaffold-command-line-interface).
- [Package candidate and starter artifact provision](../solution/default-artifacts.md#package-candidate-and-starter-artifact-provision).
