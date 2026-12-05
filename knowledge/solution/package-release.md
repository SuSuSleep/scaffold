# Tagged Package Publication

## Capabilities and Architecture

<a id="verified-tagged-publication"></a>

### Verified tagged publication

Publish the Scaffold package from a validated committed version after a release tag is pushed, sharing one checked archive between npm and GitHub Releases and preserving recoverable external state.

Relationships:

- Satisfies: [Release tags identify committed versions](../problem/package-release.md#release-tags-identify-committed-versions).
- Satisfies: [Publish one verified package to both destinations](../problem/package-release.md#publish-one-verified-package-to-both-destinations).
- Satisfies: [Recover publication without replacing different content](../problem/package-release.md#recover-publication-without-replacing-different-content).
- Related-to: [Package candidate and starter artifact provision](default-artifacts.md#package-candidate-and-starter-artifact-provision).
- Constrained-by: [Supported Node.js runtime](../governance/runtime-and-distribution.md#supported-nodejs-runtime).
- Constrained-by: [Trusted publishing identity and runtime](../governance/runtime-and-distribution.md#trusted-publishing-identity-and-runtime).

#### Responsibilities

<a id="release-identity-and-artifact-verification"></a>

##### Release identity and artifact verification

Realizes: [Verified tagged publication](#verified-tagged-publication).

Validate the triggering tag, package identity, and committed versions without mutation; obtain required test evidence; produce one package archive; and verify its metadata and packaged Harness before publication.

<a id="external-publication-and-recovery"></a>

##### External publication and recovery

Realizes: [Verified tagged publication](#verified-tagged-publication).

Publish the checked archive and interpret destination lookup, creation, upload, and integrity outcomes. Preserve an explicit distinction among verified existing content, confirmed absence, failed lookup, and uncertain completion. Continue recovery only when prior matching state is established.

#### Components and Boundaries

- **[Repository release helper](../../scripts/release.cjs)** owns [Release identity and artifact verification](#release-identity-and-artifact-verification) and [External publication and recovery](#external-publication-and-recovery). It performs deterministic operations through npm and GitHub tooling; it is not an agent runtime or a semantic knowledge validator.
- **[GitHub Actions release workflow](../../.github/workflows/release.yml)** selects tagged source, provisions supported verification and publishing runtimes, orders verification before publication, and supplies bounded publishing identity. Same-tag work is serialized without canceling an in-progress release. Test jobs use repository read access; release publication receives only the additional identity and content permissions needed by its destinations.
- **npm and GitHub Releases** are external publication boundaries. npm receives the checked package archive; the GitHub Release refers to the same existing source tag and receives that same archive as an asset. An existing release and asset must agree with the intended identity and bytes before reuse.
- **Existing package and lint verification tools** provide process outcomes for the required checks, including packaged-Harness initialization, supported runtime behavior, and real JS/TS/Python preset checks in isolated compatible toolchains. The workflow does not treat skipped required checks as completed evidence.
- **Maintainer and agent host** prepare the committed version and review repository changes under existing project guidance. Skills guide that adaptive work; deterministic release execution begins from the pushed tag. The release mechanism does not alter downstream projects' local Harness or introduce universal release Rules into its starter bundle.

The workflow-to-helper interface includes tag and repository identity, committed manifests, working directory, tool availability, archive path and integrity, and explicit process outcomes. External authentication comes from configured GitHub identity facilities, not from version files or package contents.

## Satisfies

- [Verified tagged publication](#verified-tagged-publication) satisfies [Release tags identify committed versions](../problem/package-release.md#release-tags-identify-committed-versions), [Publish one verified package to both destinations](../problem/package-release.md#publish-one-verified-package-to-both-destinations), and [Recover publication without replacing different content](../problem/package-release.md#recover-publication-without-replacing-different-content).

## Design and Decisions

<a id="committed-version-is-the-release-source"></a>

### Committed version is the release source

Require the manifest and both lockfile package-version locations to match the stable `MAJOR.MINOR.PATCH` tag without a prefix. Reject unsupported tag forms and branch-triggered publication. The pipeline does not derive and rewrite package versions from a tag or push corrective version commits. This preserves a reproducible association among tagged source, package version, and release attachment.

Repository-specific workflow code and release procedures live outside the distributed Harness. The package's recorded project initialization and update-review state remains ordinary bundle content; release preparation does not fabricate a new Harness review attestation.

<a id="one-archive-and-staged-external-outcomes"></a>

### One archive and staged external outcomes

Pack once after successful verification and use that archive for both destinations. Publish to npm before completing the GitHub Release. A failure in the later stage leaves npm publication visible as partial completion rather than attempting rollback of an immutable package version.

On rerun, an already published npm version is reusable only when its integrity matches the intended archive. Only a confirmed registry not-found outcome establishes absence; authorization, transport, or malformed responses fail the operation. An existing GitHub Release must refer to the intended source tag, and an existing archive asset must match its bytes. Different content is a conflict, not an upload to clobber. No recovery path deletes versions, rewrites tags, or silently retries an operation whose completion remains uncertain.

<a id="oidc-publishing-without-persistent-release-tokens"></a>

### OIDC publishing without persistent release tokens

Use npm Trusted Publishing from a GitHub-hosted publishing job and the repository's GitHub token for release content. The npm package must authorize the exact repository and workflow identity for direct publishing, and its repository metadata must agree with that identity. Missing external configuration remains a publishing prerequisite; the pipeline does not fall back to a stored npm token.

The publishing runtime may be newer than the package's minimum supported consumer runtime. Verify compatibility separately on the supported minimum and the publishing runtime. Keep precise runner, toolchain, workflow and command choices in repository implementation and release procedures so these records do not become a duplicate command configuration.

## Verification Items

<a id="release-identity-unit-and-boundary-checks"></a>

### Release identity unit and boundary checks

Verifies:

- [Invalid release identity stops publication](../problem/package-release.md#invalid-release-identity-stops-publication).

Scope:

- deterministic tag and manifest validation and its process boundary.

Expected evidence:

- valid canonical versions are accepted; unsupported tags and each manifest/lockfile mismatch fail before any publication call, without network access or source mutation.

<a id="tagged-source-remains-unmodified"></a>

### Tagged source remains unmodified

Verifies:

- [Matching release tag preserves source version](../problem/package-release.md#matching-release-tag-preserves-source-version).

Scope:

- helper execution against committed matching version files.

Expected evidence:

- the selected tag and all package-version locations agree, and successful preparation leaves the source version files unchanged.

<a id="quality-gates-block-publication"></a>

### Quality gates block publication

Verifies:

- [Failed quality checks prevent release](../problem/package-release.md#failed-quality-checks-prevent-release).

Scope:

- workflow ordering and helper failure propagation before external publication.

Expected evidence:

- controlled validation, test and package failures prevent subsequent publish calls; required toolchain checks cannot silently succeed by being skipped.

<a id="real-package-and-hosted-publication-boundaries"></a>

### Real package and hosted publication boundaries

Verifies:

- [Successful release shares one archive](../problem/package-release.md#successful-release-shares-one-archive).

Scope:

- actual package production and initialization locally, plus the GitHub-hosted OIDC and destination interaction.

Expected evidence:

- local integration verifies real archive metadata, its complete intended Harness and extracted initialization; a hosted release verifies npm identity exchange, publication and the matching downloadable GitHub archive. Substituted publish commands and local workflow inspection do not demonstrate the hosted boundary.

<a id="matching-partial-release-resumes"></a>

### Matching partial release resumes

Verifies:

- [Partial publication can resume with matching content](../problem/package-release.md#partial-publication-can-resume-with-matching-content).

Scope:

- helper recovery ordering across npm and GitHub outcome states.

Expected evidence:

- controlled scenarios demonstrate integrity-verified npm reuse, missing-release or asset completion, and reuse of matching assets without publishing a different archive. Real tool interactions remain in scope when they are the target.

<a id="external-failures-and-conflicts-stay-visible"></a>

### External failures and conflicts stay visible

Verifies:

- [Conflicts and uncertain lookups remain failures](../problem/package-release.md#conflicts-and-uncertain-lookups-remain-failures).

Scope:

- lookup, authentication, publication and upload failure handling at the helper boundary.

Expected evidence:

- only confirmed absence permits creation; malformed responses, permission failures, transport failures and differing integrity or bytes fail visibly, preserve existing state and prevent false completion or destructive recovery.
