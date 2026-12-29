---
name: publish-release
description: Create and push a user-specified release tag, follow GitHub Actions or GitLab CI/CD, and confirm the repository's required CI, publication, or deployment results. Use for an authorized tagged release or recovery of its partial completion.
---

# Publish Release

## Goal

Take the maintainer's exact tag through Git tagging, push, pipeline observation, and the project's required final checks. The agent host executes adaptive work; this Skill guides the release sequence, [monitor-pipeline](../monitor-pipeline/SKILL.md) supplies the shared observation method, and repository tooling owns deterministic checks and publication.

## Inputs and Scope

- Obtain the exact tag and intended repository/source commit from the request and repository context. Ask for a missing tag rather than selecting the next version.
- A release request authorizes its in-scope tagging, push, monitoring, verification and specified continuation. An informational question or a request to edit this Skill does not authorize a live release. Reuse existing authorization; do not silently extend it to another environment or an independent human approval.
- Read applicable release/deployment procedures, Rules, effective pipeline configuration and manifests. They define tag format, committed versions, destinations, required jobs and final evidence. Do not require npm, provider Releases or a cloud deployment unless the project requires them.
- Version preparation and branch merging are separate work. Do them only when requested; otherwise release an already committed matching version. Preserve unrelated staged/working changes with an isolated checkout of the selected commit when needed.

## Phase — Establish Release Identity and Completion

### Required Outcome

The selected source, tag, remote, CI provider/host, required results and available authority are known before push.

1. Inspect local changes, branch/commit, remotes and remote refs. Resolve the release commit from the request or established release branch. Preserve concurrent remote changes; a source-branch push must be in scope.
2. Read the full local `monitor-pipeline` Skill and apply it across the release. Establish completion conditions, platform and access before push. Keep execution and destination checks pending until evidence is available. The source repository and CI provider can differ. Use only the selected platform reference, and keep actual tool/authentication availability explicit.
3. Validate the tag against committed versions under repository policy. Stop on mismatch rather than rewriting versions. Inspect local/remote tag identity, existing execution and the configured destinations; compare peeled commit IDs for annotated tags. Lookup errors do not establish absence. Reuse matching state without overwriting conflicts.
4. Run repository-required preflight checks in clean source. The caller's completion conditions accompany the tag and source through all subsequent phases.

## Phase — Create and Push the Tag

### Required Outcome

The remote tag identifies the intended committed source without changing unrelated refs.

- When absent, create an annotated tag at the selected commit using quoted arguments, such as `git tag -a "$release_tag" "$release_commit" -m "Release $release_tag"`.
- Run the repository's identity validator once the local tag exists, from clean tagged source. Do not run a local publication helper as a substitute for the project's CI.
- Push only the selected ref to the resolved remote, disabling configured tag following with `git push --no-follow-tags "$release_remote" "refs/tags/$release_tag:refs/tags/$release_tag"`. Push a branch only with separate authority, an explicit branch refspec and `--no-follow-tags`. Verify the remote tag's peeled commit.
- A matching existing remote tag is a resume path; locate its execution first. A no-op push is not a new trigger. Never move, force-update, delete or recreate a remote tag merely to trigger CI without explicit authorization for that action; do not invent a different version/tag as a workaround.

## Phase — Follow Execution and Verify Required Results

### Required Outcome

The matching pipeline and all required follow-up outcomes are verified, or their exact incomplete state is reported.

Continue `monitor-pipeline` for execution binding, bounded observation, manual continuations, failure diagnosis, destination checks and reporting. Pass the resolved tag/source, selected provider/host, known execution, completion conditions and existing authorization. This is an internal method, not a nested workflow.

For CI-only completion, stop after the required successful checks. For a required manual deployment, continue only within authorization and preserve human approval gates. For package/release/cloud outcomes, perform the specified destination verification. A green pipeline does not waive those additional conditions.

If tagged release tooling needs repair, a retry of the same tagged code does not load a fix from `main`. Follow project guidance for repair and any bounded recovery while preserving the original tag, source and verified artifact. Do not overwrite immutable publication or change release authority to force completion.

### Scaffold Repository Requirements

When releasing Scaffold itself, read `.github/RELEASING.md`, `.github/workflows/release.yml`, `package.json`, `package-lock.json` and `scripts/release.cjs`:

- Require canonical unprefixed `x.y.z` matching the manifest and both lockfile version fields. Run `node scripts/release.cjs validate "$release_tag"` from a clean tagged checkout before push.
- The pipeline uses GitHub Actions and publishes to npm and GitHub Releases. Confirm the exact npm version and `latest`, the public non-draft stable Release and expected `.tgz`, and identical downloaded bytes/SHA-512 against npm metadata and the original CI archive when available.
- Extract the downloaded package into temporary storage, initialize a disposable project with its bundled CLI, and check expected Harness files. Keep any unavailable original-artifact evidence explicit. Do not install globally or alter the user's project for the smoke check.

These are Scaffold's repository conditions, not defaults imposed on other projects. Report execution identity, native pipeline outcome, each required result, completed external effects, verification limits and any remaining prerequisite. Complete the release only when its required conditions are satisfied.
