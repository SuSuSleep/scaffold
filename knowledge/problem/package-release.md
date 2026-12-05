# Tagged Package Release

## Intent

Maintainers should publish a verified Scaffold version by pushing its release tag, with consistent package identity across source control, npm, and GitHub Releases. This is the Scaffold repository's delivery process, not a release policy imposed on projects that adopt its Harness.

## Actors and Goals

- **Maintainer**: commit a release version, trigger publication with its tag, and recover from partial publication without replacing different released content.
- **Package consumer**: obtain the same verified package through npm or the matching GitHub Release attachment.

## Requirements

<a id="release-tags-identify-committed-versions"></a>

### Release tags identify committed versions

A pushed stable release tag must identify the version already committed in the package manifest and both package-version locations in the lockfile. The supported tag form is canonical `MAJOR.MINOR.PATCH`, without a prefix, leading-zero components, prerelease identifiers, or build metadata. Unsupported tags and version mismatches must stop release work before publication. The pipeline must not rewrite versions or create corrective commits.

Relationships:

- Satisfied-by: [Verified tagged publication](../solution/package-release.md#verified-tagged-publication).

<a id="publish-one-verified-package-to-both-destinations"></a>

### Publish one verified package to both destinations

The release process must complete its required tests and package checks before publishing to npm and creating the corresponding GitHub Release with a `.tgz` attachment. Both destinations must receive the same verified archive. Validation or test failure must prevent publication rather than produce an apparent successful release.

Relationships:

- Related-to: [Materialized Harness initialization](knowledge-authority-and-customization.md#materialized-harness-initialization).
- Satisfied-by: [Verified tagged publication](../solution/package-release.md#verified-tagged-publication).

<a id="recover-publication-without-replacing-different-content"></a>

### Recover publication without replacing different content

The release process must expose partial, failed, and uncertain external outcomes. A rerun may recognize an already published version or release asset only after verifying that its content matches the intended archive and release identity. Different existing content must remain untouched and cause a visible failure. Lookup failures must not be interpreted as confirmed absence, and recovery must not delete published versions or tags to force another attempt.

Relationships:

- Satisfied-by: [Verified tagged publication](../solution/package-release.md#verified-tagged-publication).

<a id="confirm-requested-tagged-release-outcomes"></a>

### Confirm requested tagged release outcomes

When a maintainer requests publication with an exact release tag, the release assistance must follow that release through its pipeline and confirm the actual destination results. Completion must identify the intended source and version, successful pipeline execution, and matching published package and release attachment. A successful tag push or pipeline status alone must not establish publication success. Failed, partial, pending, and unverifiable outcomes must remain explicit without changing the requested version or unrelated work.

Relationships:

- Satisfied-by: [Verified tagged publication](../solution/package-release.md#verified-tagged-publication).
- Related-to: [Respect project-defined completion](pipeline-completion.md#respect-project-defined-completion).

## Acceptance Criteria

<a id="matching-release-tag-preserves-source-version"></a>

### Matching release tag preserves source version

For:

- [Release tags identify committed versions](#release-tags-identify-committed-versions)

Given:

- a stable release tag and committed manifest and lockfile versions all identify the same package version.

When:

- the tag triggers the release process.

Then:

- that tagged source is selected for release, and validation leaves its version files unchanged.

<a id="invalid-release-identity-stops-publication"></a>

### Invalid release identity stops publication

For:

- [Release tags identify committed versions](#release-tags-identify-committed-versions)

Given:

- the triggering tag has an unsupported form, or any required package version differs from it.

When:

- release identity is validated.

Then:

- the process fails with the mismatch identified and makes no publication calls.

<a id="failed-quality-checks-prevent-release"></a>

### Failed quality checks prevent release

For:

- [Publish one verified package to both destinations](#publish-one-verified-package-to-both-destinations)

Given:

- a valid release identity but a required test or package check fails.

When:

- release verification runs.

Then:

- the failed check is visible and neither publication destination is advanced.

<a id="successful-release-shares-one-archive"></a>

### Successful release shares one archive

For:

- [Publish one verified package to both destinations](#publish-one-verified-package-to-both-destinations)

Given:

- release identity and required checks pass, and configured publishing authority is available.

When:

- publication completes.

Then:

- npm exposes the intended package version and the matching GitHub Release exposes the same verified `.tgz` archive.

<a id="partial-publication-can-resume-with-matching-content"></a>

### Partial publication can resume with matching content

For:

- [Recover publication without replacing different content](#recover-publication-without-replacing-different-content)

Given:

- npm publication completed but GitHub Release publication did not, or a matching destination artifact already exists.

When:

- the same tagged release is rerun.

Then:

- matching existing content is verified before it is reused, remaining work can proceed, and no different content is overwritten.

<a id="conflicts-and-uncertain-lookups-remain-failures"></a>

### Conflicts and uncertain lookups remain failures

For:

- [Recover publication without replacing different content](#recover-publication-without-replacing-different-content)

Given:

- a destination contains conflicting content, or an authentication, transport, or malformed-response failure prevents establishing its state.

When:

- the process checks or attempts publication.

Then:

- the affected operation fails visibly, preserves existing artifacts, and reports any completed or uncertain earlier stage without claiming full release success.

<a id="requested-release-completion-is-verified"></a>

### Requested release completion is verified

For:

- [Confirm requested tagged release outcomes](#confirm-requested-tagged-release-outcomes)

Given:

- a maintainer authorizes publication of an exact tag whose committed source and versions satisfy the release prerequisites.

When:

- release assistance completes the requested publication.

Then:

- its result identifies the matching source tag and pipeline execution, confirms the intended npm version and configured distribution tag, and confirms a public matching GitHub Release whose downloadable package bytes agree with npm and the verified release archive.

<a id="unconfirmed-requested-releases-remain-explicit"></a>

### Unconfirmed requested releases remain explicit

For:

- [Confirm requested tagged release outcomes](#confirm-requested-tagged-release-outcomes)

Given:

- a requested release has failed, completed only part of publication, remains in progress, or cannot be verified with the available access.

When:

- release assistance reports the current outcome.

Then:

- it identifies completed and unresolved stages, preserves the intended version and existing artifacts, and reports the blocking prerequisite or next action without claiming release success.
