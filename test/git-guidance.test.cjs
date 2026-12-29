'use strict';

const assert = require('node:assert/strict');
const { execFileSync, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { env, execPath } = require('node:process');
const test = require('node:test');

function read(file) {
  return fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
}

function repository(t) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'scaffold-git-'));
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
  const options = {
    cwd, encoding: 'utf8',
    env: { PATH: env.PATH, HOME: cwd, GIT_CONFIG_NOSYSTEM: '1', GIT_ALLOW_PROTOCOL: 'file' },
  };
  const git = (...args) => execFileSync('git', args, options).trim();
  git('init', '-q', '-b', 'main');
  git('config', 'user.email', 'test@example.invalid');
  git('config', 'user.name', 'Test');
  const file = 'basis [1].md';
  fs.writeFileSync(path.join(cwd, file), 'old\n');
  git('add', file);
  git('commit', '-qm', 'initial');
  git('tag', '-a', '1.0.0', '-m', 'unpublished');
  fs.writeFileSync(path.join(cwd, file), 'accepted\n');
  git('commit', '-qam', 'approved');
  return { git, options, file };
}

for (const document of ['.github/RELEASING.md', '.scaffold/skills/publish-release/SKILL.md']) {
  test(`${document} pushes exactly the selected release even with automatic tag following`, (t) => {
    const { git, options } = repository(t);
    const commands = read(document).match(/git push [^\n`]+/g);
    assert.ok(commands?.length);
    git('tag', '-a', '1.0.1', '-m', 'selected');
    for (const setting of ['false', 'true']) {
      git('config', 'push.followTags', setting);
      git('init', '-q', '--bare', setting);
      const remote = 'release-' + setting;
      git('remote', 'add', remote, path.join(options.cwd, setting));
      for (const command of commands) {
        assert.match(command, /^git push [a-zA-Z0-9_ $":./-]+$/);
        const result = spawnSync('sh', ['-c', command], {
          ...options, env: { ...options.env, release_tag: '1.0.1', release_remote: remote },
        });
        assert.equal(result.status, 0, result.stderr);
      }
      assert.equal(git('-C', setting, 'for-each-ref', '--format=%(refname) %(objectname)'),
        'refs/tags/1.0.1 ' + git('rev-parse', 'refs/tags/1.0.1'));
    }
  });
}

test('the dispatch example checks the starting commit, index and raw bytes in the child worktree', (t) => {
  const { git, options, file } = repository(t);
  const accepted = git('rev-parse', 'HEAD');
  const worktree = path.join(options.cwd, 'child workspace');
  git('worktree', 'add', '-q', '--detach', worktree, accepted);
  const child = (...args) => git('-C', worktree, ...args);
  const source = path.join(worktree, file);
  const script = read('.scaffold/skills/orchestrate-issues/references/dispatch.md').split('```sh\n')[1].split('```')[0];
  function check(...files) {
    const result = spawnSync('sh', ['-c', script, 'check', ...files], {
      ...options, env: { ...options.env, accepted, worktree },
    });
    assert.ifError(result.error);
    return result;
  }

  assert.equal(check(file).status, 0);
  assert.match(check(file).stdout, /accepted/);
  assert.equal(check().status, 1);
  assert.equal(check(file, 'absent').status, 1);
  for (const flag of ['assume-unchanged', 'skip-worktree']) {
    child('update-index', '--' + flag, file);
    fs.writeFileSync(source, 'different\n');
    const blocked = check(file);
    assert.equal(blocked.status, 1, flag);
    assert.match(blocked.stderr, /index/i);
    fs.writeFileSync(source, 'accepted\n');
    assert.equal(check(file).status, 1, flag + ' still needs review');
    child('update-index', '--no-' + flag, file);
  }
  child('config', 'core.autocrlf', 'true');
  fs.writeFileSync(source, 'accepted\r\n');
  assert.equal(check(file).status, 1, 'matching normalized text still has different bytes');
  child('config', 'core.autocrlf', 'false');
  fs.writeFileSync(source, 'accepted\n');
  fs.writeFileSync(path.join(worktree, '.gitattributes'), '*.md filter=example\n');
  assert.equal(check(file).status, 1, 'filters require review even if bytes match');
  fs.writeFileSync(path.join(worktree, '.gitattributes'), '*.md text\n');
  fs.writeFileSync(source, 'accepted\r\n');
  assert.equal(check(file).status, 1);
  fs.unlinkSync(path.join(worktree, '.gitattributes'));
  fs.writeFileSync(source, 'changed\n');
  assert.equal(check(file).status, 1);
  child('add', file);
  fs.writeFileSync(source, 'accepted\n');
  assert.equal(check(file).status, 1);
  child('commit', '-qm', 'changed basis');
  child('add', file);
  assert.equal(check(file).status, 1);
});

test('CLI initialization without HEAD leaves the Git baseline and Project Knowledge untouched', (t) => {
  const { options } = repository(t);
  const target = path.join(options.cwd, 'empty');
  execFileSync('git', ['init', '-q', target], options);
  const cli = path.join(__dirname, '../bin/scaffold.js');
  const result = execFileSync(execPath, [cli, 'init', target], options);
  assert.match(result, /Initialized Scaffold/);
  assert.equal(spawnSync('git', ['-C', target, 'rev-parse', '--verify', 'HEAD'], options).status, 128);
  assert.equal(fs.existsSync(path.join(target, 'knowledge')), false);
});
