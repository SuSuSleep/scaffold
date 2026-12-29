# Releasing Scaffold

Commit matching versions in `package.json` and both lockfile version fields, then push a stable `MAJOR.MINOR.PATCH` tag without a prefix. The [release workflow](workflows/release.yml) validates the committed version, tests on Node 20 and 24, and publishes one verified archive to npm and GitHub Releases.

This repository publishes `@sususleep/scaffold` from `SuSuSleep/scaffold`.

## One-time publishing setup

1. Commit the workflow and helper in the source you intend to tag. Enable GitHub Actions for this repository.
2. Open the existing [npm package](https://www.npmjs.com/package/@sususleep/scaffold), go to Settings, and add a GitHub Actions trusted publisher with these fields:

   | Field | Value |
   | --- | --- |
   | Organization or user | `SuSuSleep` |
   | Repository | `scaffold` |
   | Workflow filename | `release.yml` |
   | Environment name | Leave empty; this workflow does not use a GitHub environment |
   | Allowed action | Enable direct `npm publish` |

   Enter only the filename. Enable direct publishing; new publishers may allow staged publishing only. Create the publisher close to the first release and follow npm's validation/expiry requirements.
3. Keep `package.json`'s repository URL pointed at this repository. The workflow uses OIDC and npm 11.21.3 on Node 24; no `NPM_TOKEN` secret or personal GitHub token is required. GitHub supplies the job's `GITHUB_TOKEN` through `GH_TOKEN` for release operations.

Use an npm account with package publishing rights. See [npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/) for permissions and expiry behavior. Only the publish job receives publishing identity, after verification passes.

## Tag a version

Use the project-local [publish-release Skill](../.scaffold/skills/publish-release/SKILL.md) with the exact prepared tag, for example: `Use $publish-release to publish 0.4.2 and confirm the npm and GitHub Release results.` It verifies committed identity, creates and pushes the tag, then uses the internal [monitor-pipeline method](../.scaffold/skills/monitor-pipeline/SKILL.md) to follow the matching execution and verify this repository's npm and GitHub Release results. Prepare and commit the matching version first; the Skill does not choose a version or merge branches automatically.

Version preparation is separate. When authorized, update both version files, for example with `npm version patch --no-git-tag-version`, then review and commit the intended changes. The release commit must contain the workflow, helper and matching version files.

Set `release_tag`, `release_commit` and `release_remote` to the approved tag, full commit ID and verified remote. From a clean checkout of that commit, inspect both local and remote tags. Stop on a conflict or lookup failure. Resume an existing matching remote release without pushing again. Create the local tag only if missing.

```sh
git tag -a "$release_tag" "$release_commit" -m "Release $release_tag"
```

Validate the prepared tag before pushing it alone. Disable automatic tag following even when configured locally.

```sh
node scripts/release.cjs validate "$release_tag" &&
  git push --no-follow-tags "$release_remote" "refs/tags/$release_tag:refs/tags/$release_tag"
```

Verify the remote tag's peeled commit. Pushing a branch requires separate authorization and its own explicit branch refspec with `--no-follow-tags`.

Only unprefixed canonical stable tags such as `0.4.1` are supported. Tags such as `v0.4.1` do not trigger this workflow. Prerelease tags, build metadata, leading-zero components, and mismatches fail validation before publication. Branch pushes do not trigger publication. The workflow publishes stable versions to npm's `latest` dist-tag.

## What the workflow verifies

- The tag names the checked-out commit, and committed manifest/lockfile versions match it.
- Tests run on Node 20 and 24. Isolated pinned ESLint, TypeScript, and Ruff tools enable the real preset integration tests rather than leaving them skipped.
- Node 24 packs once with the pinned npm CLI. The helper checks metadata, complete file inventory, and source bytes. Package tests also extract and initialize the bundle.
- The publish job downloads that archive and its SHA-512 integrity record, verifies both against tagged source, publishes the archive to npm using OIDC, then creates or resumes the corresponding GitHub Release.
- GitHub receives the same `.tgz` bytes. A new release stays a draft until the asset has been uploaded and downloaded for integrity verification, then becomes public with generated release notes.

Version preparation does not change the Harness's recorded initialization or update-review state. That state remains project-owned content and is not a release-version field.

## Recover a failed release

After correcting the failed prerequisite, use **Re-run failed jobs** on the original run. Its verified archive is retained for 14 days. Different rebuilt content must fail the integrity check.

If npm already has the version, the helper compares its registry integrity with the checked archive before skipping publication. Only an actual npm not-found response allows a new publish; authentication, network, and malformed-response failures stop the operation.

If npm succeeded but GitHub failed, the run reports the npm stage separately. A rerun can create the missing release, add a missing asset, or finish a partial draft. An existing asset is reused only after downloading and verifying its bytes. Different content is never overwritten, and the helper does not delete published versions or tags.

If a write timed out, first inspect the destination and rerun so the helper can verify actual state. Do not change a tag or rebuild different bytes under an already published version. Resolve a genuine conflict explicitly or prepare a new version.

## Local verification

```bash
node --test test/release.test.cjs test/package.test.js
```

Tests use real Git tags, `npm pack`, archive inspection, and package initialization. Controlled substitutes cover npm/GitHub write failures and recovery. The first authorized tag run verifies live OIDC and publication.
