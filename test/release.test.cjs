'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const process = require('node:process');
const { spawnSync } = require('node:child_process');
const test = require('node:test');

const repository = path.dirname(require.resolve('../package.json'));
const helper = path.join(repository, 'scripts/release.cjs');
const identity = 'SuSuSleep/scaffold';
const config = () => ({
  name: '@sususleep/scaffold',
  version: '0.4.1',
  repository: { type: 'git', url: `git+https://github.com/${identity}.git` },
  publishConfig: { access: 'public', registry: 'https://registry.npmjs.org/' },
});
const lockfile = () => ({
  name: '@sususleep/scaffold', version: '0.4.1', lockfileVersion: 3,
  packages: { '': { name: '@sususleep/scaffold', version: '0.4.1' } },
});

function releaseHelper() {
  assert.ok(fs.existsSync(helper), 'the release helper must implement the validated publication boundary');
  return require(helper);
}

function run(command, args, cwd) {
  const result = spawnSync(command, args, {
    cwd, encoding: 'utf8', env: { ...process.env, GITHUB_ACTIONS: '', NO_UPDATE_NOTIFIER: '1' },
  });
  assert.ifError(result.error);
  return result;
}

function fixture(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'scaffold-release-test-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  fs.cpSync(path.join(repository, '.scaffold'), path.join(directory, '.scaffold'), { recursive: true });
  for (const name of ['bin', 'src']) {fs.cpSync(path.join(repository, name), path.join(directory, name), { recursive: true });}
  for (const name of ['README.md', 'LICENSE']) {fs.copyFileSync(path.join(repository, name), path.join(directory, name));}
  const manifest = { ...require('../package.json'), ...config() };
  fs.writeFileSync(path.join(directory, 'package.json'), JSON.stringify(manifest, null, 2) + '\n');
  fs.writeFileSync(path.join(directory, 'package-lock.json'), JSON.stringify(lockfile(), null, 2) + '\n');
  fs.writeFileSync(path.join(directory, '.gitignore'), 'release-artifacts/\n');
  for (const args of [
    ['init', '--quiet'], ['add', '.'],
    ['-c', 'user.name=Release Test', '-c', 'user.email=release@example.invalid', 'commit', '--quiet', '-m', 'fixture'],
    ['tag', '0.4.1'],
  ]) {assert.equal(run('git', args, directory).status, 0);}
  return directory;
}

test('release identity accepts a matching stable tag without mutating metadata', () => {
  const { validateMetadata } = releaseHelper();
  const manifest = config();
  const lock = lockfile();
  const before = JSON.stringify({ manifest, lock });
  const result = validateMetadata('0.4.1', manifest, lock);
  assert.equal(result.version, '0.4.1');
  assert.equal(result.filename, 'sususleep-scaffold-0.4.1.tgz');
  assert.equal(JSON.stringify({ manifest, lock }), before);
});

test('unsupported tags, each version mismatch and wrong publication identity are rejected', () => {
  const { validateMetadata } = releaseHelper();
  for (const tag of ['v0.4.1', '01.4.1', '0.04.1', '0.4.01', '0.4.1-rc.1', '0.4.1+build', 'main', '0.4.1\n', '0.4.1;echo bad']) {
    assert.throws(() => validateMetadata(tag, config(), lockfile()), /tag/i, tag);
  }
  const changedManifest = config();
  changedManifest.version = '0.4.2';
  assert.throws(() => validateMetadata('0.4.1', changedManifest, lockfile()), /version/i);
  for (const location of ['root', 'package']) {
    const lock = lockfile();
    if (location === 'root') {lock.version = '0.4.2';}
    else {lock.packages[''].version = '0.4.2';}
    assert.throws(() => validateMetadata('0.4.1', config(), lock), /version/i);
  }
  for (const patch of [
    { name: '@someone/other' },
    { repository: { type: 'git', url: 'git+https://github.com/other/repo.git' } },
    { publishConfig: { access: 'restricted', registry: 'https://registry.npmjs.org/' } },
    { publishConfig: { access: 'public', registry: 'https://example.invalid/' } },
  ]) {assert.throws(() => validateMetadata('0.4.1', { ...config(), ...patch }, lockfile()), /identity|repository|registry|public/i);}
});

test('real tagged-source preparation packs and initializes the complete archive without changing versions', (t) => {
  const directory = fixture(t);
  const before = ['package.json', 'package-lock.json'].map((file) => fs.readFileSync(path.join(directory, file), 'utf8'));
  const result = run(process.execPath, [helper, 'pack', '0.4.1'], directory);
  assert.equal(result.status, 0, result.stderr);
  const record = JSON.parse(fs.readFileSync(path.join(directory, 'release-artifacts/release.json'), 'utf8'));
  const archive = path.join(directory, 'release-artifacts', record.filename);
  assert.equal(record.version, '0.4.1');
  assert.equal(record.integrity, 'sha512-' + crypto.createHash('sha512').update(fs.readFileSync(archive)).digest('base64'));
  assert.deepEqual(['package.json', 'package-lock.json'].map((file) => fs.readFileSync(path.join(directory, file), 'utf8')), before);
  const extracted = path.join(directory, 'extracted');
  fs.mkdirSync(extracted);
  assert.equal(run('tar', ['-xzf', archive, '-C', extracted], directory).status, 0);
  const target = path.join(directory, 'initialized');
  const initialized = run(process.execPath, [path.join(extracted, 'package/bin/scaffold.js'), 'init', target], directory);
  assert.equal(initialized.status, 0, initialized.stderr);
  assert.ok(fs.existsSync(path.join(target, '.scaffold/rules/verification/tdd.md')));
  assert.ok(fs.existsSync(path.join(target, '.scaffold/skills/lint-code/configs/ruff.toml')));
  assert.equal(fs.existsSync(path.join(extracted, 'package/scripts/release.cjs')), false);
});

test('npm version with an empty prefix creates a matching numeric release tag', (t) => {
  const { validateSource } = releaseHelper();
  const directory = fixture(t);
  for (const [key, value] of [['user.name', 'Release Test'], ['user.email', 'release@example.invalid']]) {
    assert.equal(run('git', ['config', key, value], directory).status, 0);
  }
  const bumped = run('npm', ['version', 'patch', '--tag-version-prefix=', '-m', 'Release %s'], directory);
  assert.equal(bumped.status, 0, bumped.stdout + bumped.stderr);
  const tags = run('git', ['tag', '--list'], directory).stdout.trim().split('\n');
  assert.deepEqual(tags, ['0.4.1', '0.4.2']);
  assert.equal(validateSource(directory, '0.4.2').version, '0.4.2');
});

test('tag mismatch and uncommitted or wrongly tagged version files fail before npm pack', (t) => {
  const { packRelease } = releaseHelper();
  const directory = fixture(t);
  const packCalls = [];
  const execute = (command, args, cwd) => {
    if (command === 'npm') {packCalls.push(args);}
    return run(command, args, cwd);
  };
  assert.throws(() => packRelease({ directory, tag: '0.4.2', execute }), /version|tag/i);
  fs.appendFileSync(path.join(directory, 'package.json'), '\n');
  assert.throws(() => packRelease({ directory, tag: '0.4.1', execute }), /committed|modified|clean/i);
  assert.equal(packCalls.length, 0);
  assert.equal(fs.existsSync(path.join(directory, 'release-artifacts/release.json')), false);
  assert.equal(run('git', ['checkout', '--', 'package.json'], directory).status, 0);
  fs.writeFileSync(path.join(directory, 'src/untracked.js'), 'module.exports = true;\n');
  assert.throws(() => packRelease({ directory, tag: '0.4.1', execute }), /untracked|committed/i);
  fs.unlinkSync(path.join(directory, 'src/untracked.js'));
  fs.appendFileSync(path.join(directory, 'src/project.js'), '\n// uncommitted implementation\n');
  assert.throws(() => packRelease({ directory, tag: '0.4.1', execute }), /modified|clean|committed/i);
  assert.equal(run('git', ['checkout', '--', 'src/project.js'], directory).status, 0);
  fs.writeFileSync(path.join(directory, 'change.txt'), 'next commit');
  assert.equal(run('git', ['add', '.'], directory).status, 0);
  assert.equal(run('git', ['-c', 'user.name=Release Test', '-c', 'user.email=release@example.invalid', 'commit', '--quiet', '-m', 'different commit'], directory).status, 0);
  assert.throws(() => packRelease({ directory, tag: '0.4.1', execute }), /tag|HEAD/i);
  assert.equal(packCalls.length, 0);
});

function publicationFixture(t) {
  const api = releaseHelper();
  const directory = fixture(t);
  api.packRelease({ directory, tag: '0.4.1' });
  const output = path.join(directory, 'release-artifacts');
  const record = JSON.parse(fs.readFileSync(path.join(output, 'release.json'), 'utf8'));
  const calls = [];
  const state = { npm: null, release: null, failures: {}, differingAsset: false };
  const ok = (value = '') => ({ status: 0, stdout: typeof value === 'string' ? value : JSON.stringify(value), stderr: '' });
  const missing = () => ({ status: 1, stdout: JSON.stringify({ error: { code: 'E404' } }), stderr: '' });
  const execute = (command, args, cwd) => {
    if (!['npm', 'gh'].includes(command)) {return run(command, args, cwd);}
    calls.push([command, ...args]);
    const key = `${command} ${args[0]}`;
    if (state.failures[key]) {return state.failures[key];}
    if (command === 'npm' && args[0] === '--version') {return ok('11.21.3\n');}
    if (command === 'npm' && args[0] === 'view') {return state.npm === null ? missing() : ok(JSON.stringify(state.npm));}
    if (command === 'npm' && args[0] === 'publish') {
      assert.equal(args[1], path.join(output, record.filename));
      state.npm = record.integrity;
      return ok();
    }
    if (command === 'gh' && args[0] === 'api') {
      const byTag = args[2].includes('/releases/tags/');
      if (byTag && (!state.release || state.release.draft)) {
        return { status: 1, stdout: 'HTTP/2.0 404 Not Found\r\n\r\n{"message":"Not Found"}', stderr: 'gh: Not Found (HTTP 404)' };
      }
      return ok('HTTP/2.0 200 OK\r\n\r\n' + JSON.stringify(byTag ? state.release : state.release ? [state.release] : []));
    }
    if (command === 'gh' && args[0] === 'release' && args[1] === 'create') {
      assert.ok(args.includes('--verify-tag'));
      assert.ok(args.includes('--draft'));
      state.release = { tag_name: record.tag, draft: true, prerelease: false, assets: [] };
      return ok();
    }
    if (command === 'gh' && args[0] === 'release' && args[1] === 'upload') {
      assert.ok(args.includes(path.join(output, record.filename)));
      assert.equal(args.includes('--clobber'), false);
      state.release.assets.push({ name: record.filename });
      return ok();
    }
    if (command === 'gh' && args[0] === 'release' && args[1] === 'edit') {
      assert.ok(args.includes('--draft=false'));
      state.release.draft = false;
      return ok();
    }
    if (command === 'gh' && args[0] === 'release' && args[1] === 'download') {
      const destination = args[args.indexOf('--dir') + 1];
      fs.writeFileSync(path.join(destination, record.filename), state.differingAsset ? 'different content' : fs.readFileSync(path.join(output, record.filename)));
      return ok();
    }
    assert.fail(`unexpected external call: ${command} ${args.join(' ')}`);
  };
  return { api, directory, record, calls, state, publish: () => api.publishRelease({ directory, tag: record.tag, execute, log: () => {} }) };
}

test('publication uses one archive and verifies matching npm/GitHub content on rerun', (t) => {
  const context = publicationFixture(t);
  context.publish();
  assert.equal(context.state.npm, context.record.integrity);
  assert.equal(context.state.release.tag_name, context.record.tag);
  assert.equal(context.state.release.draft, false);
  assert.equal(context.calls.filter(([command, action]) => command === 'npm' && action === 'publish').length, 1);
  assert.equal(context.calls.filter(([command, action, verb]) => command === 'gh' && action === 'release' && verb === 'create').length, 1);
  context.calls.length = 0;
  context.publish();
  assert.equal(context.calls.some(([, action]) => action === 'publish'), false);
  assert.equal(context.calls.some(([, , verb]) => ['create', 'upload'].includes(verb)), false);
  assert.ok(context.calls.some(([, , verb]) => verb === 'download'));
});

test('a partial draft release is completed only after matching asset verification', (t) => {
  const context = publicationFixture(t);
  context.state.npm = context.record.integrity;
  context.state.release = { tag_name: context.record.tag, draft: true, prerelease: false, assets: [{ name: context.record.filename }] };
  context.publish();
  assert.equal(context.state.release.draft, false);
  const download = context.calls.findIndex(([, , verb]) => verb === 'download');
  const edit = context.calls.findIndex(([, , verb]) => verb === 'edit');
  assert.ok(download >= 0 && edit > download);
});

test('a matching npm version can resume a missing GitHub asset without republishing or clobbering', (t) => {
  const context = publicationFixture(t);
  context.state.npm = context.record.integrity;
  context.state.release = { tag_name: context.record.tag, draft: false, prerelease: false, assets: [] };
  context.publish();
  assert.equal(context.calls.some(([, action]) => action === 'publish'), false);
  assert.ok(context.calls.some(([, , verb]) => verb === 'upload'));
});

test('npm lookup/auth/transport/malformed-response failures and conflicting integrity stop publication', (t) => {
  const context = publicationFixture(t);
  for (const failure of [
    { status: 1, stdout: '{"error":{"code":"E401"}}', stderr: 'authentication failed' },
    { status: 1, stdout: '', stderr: 'network failed' },
    { status: null, error: new Error('request timed out'), stdout: '', stderr: '' },
    { status: 0, stdout: 'not-json', stderr: '' },
    { status: 0, stdout: 'null', stderr: '' },
  ]) {
    context.calls.length = 0;
    context.state.failures['npm view'] = failure;
    assert.throws(context.publish, /npm|registry|JSON|integrity/i);
    assert.equal(context.calls.some(([, action]) => action === 'publish'), false);
    assert.equal(context.calls.some(([command]) => command === 'gh'), false);
  }
  delete context.state.failures['npm view'];
  context.state.npm = 'sha512-different';
  assert.throws(context.publish, /integrity|different|conflict/i);
});

test('failed npm publish prevents GitHub work and uncertain completion is left for verified recovery', (t) => {
  const context = publicationFixture(t);
  context.state.failures['npm publish'] = { status: 1, stdout: '', stderr: 'connection lost after upload' };
  assert.throws(context.publish, /npm|uncertain|publish/i);
  assert.equal(context.calls.some(([command]) => command === 'gh'), false);
  delete context.state.failures['npm publish'];
  context.state.npm = context.record.integrity;
  context.calls.length = 0;
  context.publish();
  assert.equal(context.calls.some(([, action]) => action === 'publish'), false);
});

test('GitHub lookup, upload, source identity and asset-byte conflicts remain visible after npm success', (t) => {
  const context = publicationFixture(t);
  context.state.npm = context.record.integrity;
  for (const failure of [
    { status: 1, stdout: 'HTTP/2.0 403 Forbidden\n\n{}', stderr: 'permission denied' },
    { status: 1, stdout: '', stderr: 'network failed' },
    { status: null, error: new Error('request timed out'), stdout: '', stderr: '' },
    { status: 0, stdout: 'HTTP/2.0 200 OK\n\nnot-json', stderr: '' },
  ]) {
    context.calls.length = 0;
    context.state.failures['gh api'] = failure;
    assert.throws(context.publish, /GitHub|JSON|response|HTTP|network/i);
    assert.equal(context.calls.some(([, , verb]) => ['create', 'upload'].includes(verb)), false);
  }
  delete context.state.failures['gh api'];
  context.state.release = { tag_name: context.record.tag, draft: false, prerelease: true, assets: [] };
  assert.throws(context.publish, /identity|tag|GitHub/i);
  context.state.release.prerelease = false;
  context.state.failures['gh release'] = { status: 1, stdout: '', stderr: 'upload failed' };
  assert.throws(context.publish, /GitHub|upload/i);
  delete context.state.failures['gh release'];
  context.state.release.assets = [{ name: context.record.filename }];
  context.state.differingAsset = true;
  context.calls.length = 0;
  assert.throws(context.publish, /different|integrity|conflict/i);
  assert.equal(context.calls.some(([, , verb]) => ['create', 'upload', 'delete'].includes(verb)), false);
  assert.equal(context.state.npm, context.record.integrity);
});

test('tampering with the handoff archive fails before any registry calls', (t) => {
  const context = publicationFixture(t);
  fs.appendFileSync(path.join(context.directory, 'release-artifacts', context.record.filename), 'tampered');
  assert.throws(context.publish, /integrity|archive/i);
  assert.equal(context.calls.length, 0);
});


test('GitHub lookup finds drafts across release-list pages and rejects invalid responses', () => {
  const { githubRelease } = releaseHelper();
  const draft = { tag_name: '0.4.1', draft: true, prerelease: false, assets: [] };
  const calls = [];
  const execute = (command, args) => {
    calls.push([command, ...args]);
    const releases = args[2].endsWith('page=1')
      ? Array.from({ length: 100 }, (_, i) => ({ tag_name: `other-${i}` })) : [draft];
    return { status: 0, stdout: 'HTTP/2.0 200 OK\n\n' + JSON.stringify(releases) };
  };
  assert.deepEqual(githubRelease(execute, '.', '0.4.1'), draft);
  assert.equal(calls.length, 2);
  assert.ok(calls[1][3].endsWith('page=2'));
  for (const response of ['{}', '[null]', JSON.stringify([draft, draft])]) {
    assert.throws(() => githubRelease(() => ({ status: 0, stdout: 'HTTP/2.0 200 OK\n\n' + response }), '.', '0.4.1'), /GitHub|response|duplicate/i);
  }
});
