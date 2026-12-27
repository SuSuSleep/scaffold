'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { performance } = require('node:perf_hooks');
const process = require('node:process');
const console = require('node:console');
const { Buffer } = require('node:buffer');
const { createHash } = require('node:crypto');
const { spawnSync } = require('node:child_process');

const REPOSITORY = 'SuSuSleep/scaffold';
const PACKAGE = '@sususleep/scaffold';
const REGISTRY = 'https://registry.npmjs.org/';

function executeCommand(command, args, directory, options = {}) {
  return spawnSync(command, args, {
    cwd: directory, encoding: options.encoding === null ? null : 'utf8',
    maxBuffer: 16 * 1024 * 1024,
    timeout: options.timeout ?? 5 * 60 * 1000,
  });
}

function checked(execute, command, args, directory, label, options) {
  const result = execute(command, args, directory, options);
  if (result.error) { throw new Error(`${label}: ${result.error.message}`); }
  if (result.status !== 0) { throw new Error(`${label} (exit ${result.status}): ${String(result.stderr || '').trim()}`); }
  return result.stdout;
}

function json(text, label) {
  try { return JSON.parse(text); } catch { throw new Error(`${label}: invalid JSON response`); }
}

function validateMetadata(tag, manifest, lock) {
  if (typeof tag !== 'string' || !/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(tag) || tag.trim() !== tag) {
    throw new Error('Release tag must be canonical MAJOR.MINOR.PATCH without a prefix (stable versions only)');
  }
  const version = tag;
  if (manifest.version !== version || lock.version !== version || lock.packages?.['']?.version !== version) {
    throw new Error(`Release version mismatch: tag=${version}, manifest=${manifest.version}, lock=${lock.version}, lock package=${lock.packages?.['']?.version}`);
  }
  if (manifest.name !== PACKAGE || lock.name !== PACKAGE || lock.packages?.['']?.name !== PACKAGE) {
    throw new Error(`Package identity must be ${PACKAGE}`);
  }
  if (manifest.repository?.url !== `git+https://github.com/${REPOSITORY}.git`) {
    throw new Error(`Package repository must identify ${REPOSITORY} for trusted publishing`);
  }
  if (manifest.publishConfig?.access !== 'public' || manifest.publishConfig?.registry !== REGISTRY) {
    throw new Error('Release publishConfig must use the public npm registry with public access');
  }
  return { name: PACKAGE, repository: REPOSITORY, tag, version, filename: `sususleep-scaffold-${version}.tgz` };
}

function validateSource(directory, tag, execute = executeCommand) {
  const manifest = json(fs.readFileSync(path.join(directory, 'package.json'), 'utf8'), 'package.json');
  const lock = json(fs.readFileSync(path.join(directory, 'package-lock.json'), 'utf8'), 'package-lock.json');
  const identity = validateMetadata(tag, manifest, lock);
  checked(execute, 'git', ['ls-files', '--error-unmatch', '--', 'package.json', 'package-lock.json'], directory, 'Version files must be committed');
  checked(execute, 'git', ['diff', '--exit-code', 'HEAD', '--', 'package.json', 'package-lock.json'], directory, 'Version files must be committed and unmodified');
  checked(execute, 'git', ['diff', '--exit-code', 'HEAD', '--', '.'], directory, 'Tagged source must be committed and unmodified');
  const untracked = checked(execute, 'git', ['ls-files', '--others', '--exclude-standard', '--', '.scaffold', 'bin', 'src', 'package.json', 'README.md', 'LICENSE'], directory, 'Inspect untracked package sources');
  if (untracked.trim()) { throw new Error('Package sources contain untracked files; commit intended content before tagging'); }
  const head = checked(execute, 'git', ['rev-parse', 'HEAD'], directory, 'Read HEAD').trim();
  const target = checked(execute, 'git', ['rev-parse', `refs/tags/${tag}^{commit}`], directory, 'Resolve release tag').trim();
  if (head !== target) { throw new Error('Release tag must point to the checked-out HEAD'); }
  return identity;
}

function filesUnder(root, prefix) {
  return fs.readdirSync(path.join(root, prefix), { withFileTypes: true }).flatMap((entry) => {
    const name = path.posix.join(prefix, entry.name);
    return entry.isDirectory() ? filesUnder(root, name) : entry.isFile() ? [name] : [];
  });
}

function integrity(file) {
  return 'sha512-' + createHash('sha512').update(fs.readFileSync(file)).digest('base64');
}

function verifyArchive(directory, archive, identity, expectedIntegrity, execute) {
  if (integrity(archive) !== expectedIntegrity) { throw new Error('Release archive integrity mismatch'); }
  const packedFile = (name) => checked(execute, 'tar', ['-xOf', archive, `package/${name}`], directory, `Read archive ${name}`, { encoding: null });
  const packedManifest = json(String(packedFile('package.json')), 'Archive package metadata');
  validateMetadata(identity.tag, packedManifest, json(fs.readFileSync(path.join(directory, 'package-lock.json'), 'utf8'), 'Lockfile'));
  const expected = ['package.json', 'README.md', 'LICENSE', ...['bin', 'src', '.scaffold'].flatMap((prefix) => filesUnder(directory, prefix))].sort();
  const actual = checked(execute, 'tar', ['-tf', archive], directory, 'List archive').trim().split('\n')
    .filter((name) => !name.endsWith('/')).map((name) => name.replace(/^package\//, '')).sort();
  if (JSON.stringify(actual) !== JSON.stringify(expected)) { throw new Error('Archive contents differ from the intended package and Harness'); }
  for (const name of expected.filter((file) => file !== 'package.json')) {
    if (!fs.readFileSync(path.join(directory, name)).equals(Buffer.from(packedFile(name)))) {
      throw new Error(`Archive content differs from tagged source: ${name}`);
    }
  }
}

function packRelease({ directory = process.cwd(), tag, execute = executeCommand }) {
  const identity = validateSource(directory, tag, execute);
  const output = path.join(directory, 'release-artifacts');
  fs.mkdirSync(output, { recursive: true });
  const packed = json(checked(execute, 'npm', ['pack', '--json', '--ignore-scripts', '--pack-destination', output], directory, 'npm pack'), 'npm pack');
  if (!Array.isArray(packed) || packed.length !== 1 || packed[0].filename !== identity.filename || packed[0].name !== identity.name || packed[0].version !== identity.version) {
    throw new Error('npm pack returned an unexpected archive identity');
  }
  const archive = path.join(output, identity.filename);
  verifyArchive(directory, archive, identity, packed[0].integrity, execute);
  const record = { ...identity, integrity: packed[0].integrity };
  fs.writeFileSync(path.join(output, 'release.json'), JSON.stringify(record, null, 2) + '\n');
  return record;
}

const RELEASES = `repos/${REPOSITORY}/releases`;
const MAX_PAGES = 100;
const READ_DELAYS = [0, 1000, 2000, 4000, 8000, 16000, 32000];

function validId(id) {
  return Number.isSafeInteger(id) && id > 0;
}

// Share one deadline across pages, retries and writes. A truncated list never establishes absence.
function githubClient(execute, directory, tag, now = () => performance.now()) {
  const deadline = now() + 180000;
  function remaining() {
    const ms = Math.floor(deadline - now());
    if (ms <= 0) {throw new Error(`GitHub time budget exhausted for ${REPOSITORY}@${tag}`);}
    return ms;
  }
  function request(endpoint, { args = [], status = 200, allowMissing = false } = {}) {
    const result = execute('gh', ['api', '--include', endpoint, ...args], directory, { timeout: remaining() });
    if (result.error) {throw new Error(`GitHub ${endpoint}: ${result.error.message}`);}
    remaining();
    const response = String(result.stdout || '');
    const code = Number(response.match(/^HTTP\/\d+(?:\.\d+)?[ \t]+(\d{3})(?=[ \t\r\n]|$)/)?.[1]);
    const missing = allowMissing && code === 404 && result.status === 1;
    if (!missing && (result.status !== 0 || code !== status)) {
      throw new Error(`GitHub ${endpoint} failed (HTTP ${code || 'unknown'}): ${result.stderr || ''}`);
    }
    const boundary = response.match(/\r?\n\r?\n/);
    if (!boundary) {throw new Error('GitHub lookup returned an invalid response');}
    const data = json(response.slice(boundary.index + boundary[0].length), 'GitHub response');
    if (missing && data?.message === 'Not Found') {return null;}
    if (missing || !data) {throw new Error(`GitHub invalid response from ${endpoint}`);}
    return data;
  }
  function verifyAsset(asset, record) {
    const bytes = checked(execute, 'gh', ['api', '--header', 'Accept: application/octet-stream',
      `${RELEASES}/assets/${asset.id}`], directory, 'GitHub asset download', { encoding: null, timeout: remaining() });
    if (createHash('sha512').update(bytes).digest('base64') !== record.integrity.slice('sha512-'.length)) {
      throw new Error('GitHub asset integrity conflict: existing bytes differ; no overwrite performed');
    }
  }
  return { request, remaining, verifyAsset };
}

function checkRelease(release, tag, id) {
  if (!validId(release?.id) || release.tag_name !== tag || (id !== undefined && release.id !== id) ||
      typeof release.draft !== 'boolean' || release.prerelease !== false ||
      !Array.isArray(release.assets) || release.assets.some((asset) => typeof asset?.name !== 'string' || !asset.name)) {
    throw new Error(`GitHub release identity conflict for ${tag}: expected ${id ?? 'valid ID'}, found ${release?.id}`);
  }
  return release;
}

function findGitHubRelease(client, tag) {
  let match = null;
  const seen = new Set();
  for (let page = 1; page <= MAX_PAGES; page++) {
    const releases = client.request(`${RELEASES}?per_page=100&page=${page}`);
    if (!Array.isArray(releases) || releases.length > 100 ||
        releases.some((release) => typeof release?.tag_name !== 'string' || !release.tag_name.trim())) {
      throw new Error('GitHub release list returned an invalid response');
    }
    for (const release of releases) {
      if (release.tag_name !== tag) {continue;}
      if (match) {throw new Error('GitHub release list has duplicate matching tags');}
      match = checkRelease(release, tag);
    }
    if (releases.length < 100) {return match;}
    const key = JSON.stringify(releases.map(({ id, tag_name }) => [id, tag_name]));
    if (seen.has(key)) {throw new Error(`GitHub repeated page ${page} while looking up ${tag}`);}
    seen.add(key);
  }
  throw new Error(`GitHub page budget exhausted for ${tag} after ${MAX_PAGES} pages`);
}

function pause(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function githubRelease(execute, directory, tag, {
  id, afterCreate = false, wait = pause, now, client = githubClient(execute, directory, tag, now),
} = {}) {
  if (id === undefined && !afterCreate) {return findGitHubRelease(client, tag);}
  if (!validId(id)) {throw new Error('GitHub release identity missing');}
  for (const ms of afterCreate ? READ_DELAYS : [0]) {
    if (ms >= client.remaining()) {throw new Error(`GitHub time budget exhausted for draft ${id}`);}
    if (ms) {wait(ms);}
    const release = client.request(`${RELEASES}/${id}`, { allowMissing: afterCreate });
    if (release === null) {continue;}
    checkRelease(release, tag, id);
    if (afterCreate && !release.draft) {throw new Error(`Expected a draft for ${tag}, found public release ${id}`);}
    return release;
  }
  throw new Error(`GitHub draft ${id} for ${REPOSITORY}@${tag} not visible after ${READ_DELAYS.length} lookups; check existing releases before resuming`);
}

function createDraft(client, tag) {
  // Preserve the remote tag check previously provided by gh release create --verify-tag.
  const ref = client.request(`repos/${REPOSITORY}/git/ref/tags/${tag}`);
  if (ref.ref !== `refs/tags/${tag}`) {throw new Error(`GitHub tag mismatch for ${tag}`);}
  const draft = client.request(RELEASES, {
    args: ['--method', 'POST', '-f', `tag_name=${tag}`, '-f', `name=${tag}`, '-F', 'draft=true', '-F', 'generate_release_notes=true'],
    status: 201,
  });
  checkRelease(draft, tag);
  if (!draft.draft) {throw new Error(`Expected GitHub draft for ${tag}`);}
  return draft.id;
}

function matchingAsset(release, filename) {
  const matches = release.assets.filter((asset) => asset.name === filename);
  if (matches.length > 1) {throw new Error('GitHub release has conflicting duplicate assets');}
  return matches[0];
}

function publishGitHub(execute, directory, record, archive, wait) {
  const { tag, filename } = record;
  const client = githubClient(execute, directory, tag);
  const existing = findGitHubRelease(client, tag);
  const id = existing ? existing.id : createDraft(client, tag);
  const release = existing || githubRelease(execute, directory, tag, { id, client, afterCreate: true, wait });
  const endpoint = `${RELEASES}/${id}`;
  const asset = matchingAsset(release, filename) || client.request(
    `https://uploads.github.com/${endpoint}/assets?name=${filename}`, {
      args: ['--method', 'POST', '--header', 'Content-Type: application/octet-stream', '--input', archive],
      status: 201,
    });
  if (!validId(asset.id) || asset.name !== filename || asset.state !== 'uploaded') {
    throw new Error(`GitHub asset identity or state mismatch for release ${id}`);
  }
  client.verifyAsset(asset, record);
  if (release.draft) {
    const published = client.request(endpoint, { args: ['--method', 'PATCH', '-F', 'draft=false'] });
    if (checkRelease(published, tag, id).draft) {throw new Error(`GitHub release ${id} is still a draft`);}
  }
  const completed = githubRelease(execute, directory, tag, { id, client });
  const finalAsset = matchingAsset(completed, filename);
  if (completed.draft || finalAsset?.id !== asset.id || finalAsset.state !== 'uploaded') {
    throw new Error(`GitHub release ${id} is not fully published with the verified asset ${asset.id}`);
  }
}

function publishRelease({ directory = process.cwd(), tag, execute = executeCommand, log = console.log, wait }) {
  const identity = validateSource(directory, tag, execute);
  const output = path.join(directory, 'release-artifacts');
  const record = json(fs.readFileSync(path.join(output, 'release.json'), 'utf8'), 'Release handoff');
  for (const [name, value] of Object.entries(identity)) {
    if (record[name] !== value) { throw new Error(`Release handoff identity mismatch: ${name}`); }
  }
  const archive = path.join(output, identity.filename);
  verifyArchive(directory, archive, identity, record.integrity, execute);
  const npmVersion = checked(execute, 'npm', ['--version'], directory, 'Read npm version').trim().match(/^(\d+)\.(\d+)\.(\d+)/);
  if (!npmVersion || Number(npmVersion[1]) < 11 || (Number(npmVersion[1]) === 11 && (Number(npmVersion[2]) < 5 || (Number(npmVersion[2]) === 5 && Number(npmVersion[3]) < 1)))) {
    throw new Error('npm 11.5.1 or newer is required for trusted publishing');
  }
  const lookup = execute('npm', ['view', `${PACKAGE}@${identity.version}`, 'dist.integrity', '--json', '--registry', REGISTRY], directory);
  if (lookup.error) { throw new Error(`npm registry lookup: ${lookup.error.message}`); }
  const existing = json(lookup.stdout, 'npm registry lookup');
  if (lookup.status === 0) {
    if (typeof existing !== 'string' || existing !== record.integrity) { throw new Error('npm registry integrity conflict: existing package is different or unverifiable'); }
    log(`npm already contains matching ${PACKAGE}@${identity.version}`);
  } else if (existing?.error?.code === 'E404') {
    checked(execute, 'npm', ['publish', archive, '--access', 'public', '--registry', REGISTRY, '--tag', 'latest', '--provenance', '--ignore-scripts'], directory, 'npm publish failed or uncertain; rerun only after checking registry state');
    log(`Published ${PACKAGE}@${identity.version} to npm`);
  } else { throw new Error(`npm registry lookup failed: ${existing?.error?.code || lookup.stderr || 'unknown outcome'}`); }

  try {
    publishGitHub(execute, directory, record, archive, wait);
    log(`Published GitHub Release ${tag} with verified ${record.filename}`);
  } catch (error) {
    throw new Error(`npm stage completed; GitHub Release remains incomplete or uncertain for ${REPOSITORY}@${tag}; check existing releases before resuming: ${error.message}`, { cause: error });
  }
  return record;
}

function main(args = process.argv.slice(2)) {
  const [command, tag] = args;
  if (args.length !== 2 || !['validate', 'pack', 'publish'].includes(command)) {
    throw new Error('Usage: node scripts/release.cjs <validate|pack|publish> <MAJOR.MINOR.PATCH>');
  }
  if (process.env.GITHUB_ACTIONS === 'true' && (process.env.GITHUB_REPOSITORY !== REPOSITORY || process.env.GITHUB_REF_TYPE !== 'tag' || process.env.GITHUB_REF_NAME !== tag)) {
    throw new Error('Release execution requires the intended repository and matching pushed tag');
  }
  if (command === 'publish' && (process.env.GITHUB_ACTIONS !== 'true' || !process.env.GH_TOKEN || !process.env.ACTIONS_ID_TOKEN_REQUEST_URL || !process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN)) {
    throw new Error('Publication requires GitHub Actions, its GitHub token, and OIDC identity permissions');
  }
  const record = command === 'validate' ? validateSource(process.cwd(), tag)
    : command === 'pack' ? packRelease({ tag }) : publishRelease({ tag });
  console.log(JSON.stringify(record, null, 2));
}

if (require.main === module) {
  try { main(); } catch (error) { console.error(`release: ${error.message}`); process.exitCode = 1; }
}

module.exports = { validateMetadata, validateSource, packRelease, publishRelease, githubRelease };
