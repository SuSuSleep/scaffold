import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { env } from 'node:process';
import test from 'node:test';
import { URL } from 'node:url';

function fixture(t) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'scaffold-baseline-'));
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
  const options = {
    cwd, encoding: 'utf8',
    env: { PATH: env.PATH, HOME: cwd, GIT_CONFIG_NOSYSTEM: '1', GIT_ALLOW_PROTOCOL: 'file' },
  };
  const git = (...args) => execFileSync('git', args, options).trim();
  git('init', '-q', '-b', 'main');
  git('config', 'user.name', 'Test');
  git('config', 'user.email', 'test@example.invalid');
  const file = 'shared contract.md';
  fs.writeFileSync(path.join(cwd, file), 'original\n');
  git('add', file);
  git('commit', '-qm', 'original');
  const base = git('rev-parse', 'HEAD');
  git('init', '-q', '--bare', '-b', 'main', 'remote');
  git('remote', 'add', 'origin', path.join(cwd, 'remote'));
  git('push', '-q', 'origin', 'main');
  git('switch', '-qc', 'feature/123');
  const branch = 'feature/123';
  function example(name, dir, variables, ...args) {
    const url = new URL('../.scaffold/skills/' + name + '.md', import.meta.url);
    const script = fs.readFileSync(url, 'utf8').split('```sh\n')[1].split('```')[0];
    const result = spawnSync('sh', ['-c', script, 'example', ...args], {
      ...options, cwd: dir, env: { ...options.env, remote: 'origin', branch, target: 'main', ...variables },
    });
    assert.ifError(result.error);
    return result.status;
  }
  const publish = (prepared, previous = '', overrides = {}) =>
    example('prepare-development/references/remote-branch', cwd, { prepared, previous, ...overrides });
  const resolve = (dir, accepted) =>
    example('prepare-development/references/knowledge-baseline', dir, { accepted });
  const tip = () => git('--git-dir=remote', 'rev-parse', 'refs/heads/' + branch);
  return { cwd, git, base, file, publish, resolve, tip, example };
}

test('preparation reuses accepted knowledge without an empty commit and protects the destination', (t) => {
  const { git, base, publish, tip } = fixture(t);
  git('tag', '-a', 'private', '-m', 'unrelated');
  git('config', 'push.followTags', 'true');
  assert.notEqual(publish(base, '', { branch: 'main' }), 0);
  assert.equal(publish(base), 0);
  assert.equal(tip(), base);
  assert.equal(git('--git-dir=remote', 'tag'), '');
  assert.equal(git('rev-parse', 'HEAD'), base);
  assert.equal(git('rev-list', '--count', 'HEAD'), '1');
});

test('a fresh clone can verify published knowledge and rejects stale or changed sources', (t) => {
  const { git, base, file, cwd, publish, resolve, tip, example } = fixture(t);
  const worker = path.join(cwd, 'child checkout');
  git('clone', '-q', '--no-local', 'remote', worker);
  fs.writeFileSync(path.join(cwd, file), 'accepted\n');
  git('commit', '-qam', 'knowledge');
  const k = git('rev-parse', 'HEAD');
  assert.notEqual(resolve(worker, k), 0);
  assert.equal(publish(k), 0);
  assert.equal(tip(), k);
  assert.equal(resolve(worker, k), 0);
  assert.notEqual(publish(k), 0); // A create-only retry must first reconcile its prior effect.
  assert.notEqual(resolve(worker, k.slice(0, 8)), 0);
  const check = () => example('orchestrate-issues/references/dispatch', worker,
    { worktree: worker, accepted: k }, file);
  assert.notEqual(check(), 0);
  git('-C', worker, 'switch', '-qc', 'child/124', k);
  assert.equal(check(), 0);
  fs.writeFileSync(path.join(worker, file), 'local override\n');
  assert.notEqual(check(), 0);
  fs.writeFileSync(path.join(cwd, file), 'revised\n');
  git('commit', '-qam', 'new knowledge');
  const next = git('rev-parse', 'HEAD');
  assert.notEqual(resolve(cwd, next), 0); // The local object exists but the remote branch lacks it.
  assert.notEqual(publish(next, base), 0);
  assert.equal(tip(), k);
  assert.equal(publish(next, k), 0);
  assert.equal(resolve(worker, k), 0); // Reachable, but changed content needs reassessment.
  git('-C', worker, 'switch', '-q', '--detach', '--discard-changes', next);
  assert.notEqual(check(), 0);
  assert.notEqual(publish(k, next), 0);
  assert.equal(tip(), next);
  assert.equal(git('--git-dir=remote', 'rev-parse', 'main'), base);
});

test('a later implementation commit can retain the original knowledge baseline', (t) => {
  const { git, base, file, cwd, publish, resolve, tip, example } = fixture(t);
  assert.equal(publish(base), 0);
  fs.writeFileSync(path.join(cwd, 'implementation.txt'), 'delivered\n');
  git('add', 'implementation.txt');
  git('commit', '-qm', 'implementation');
  // Model a separate, completed implementation delivery on the prepared branch.
  git('push', '-q', 'origin', 'HEAD:refs/heads/feature/123');
  const worker = path.join(cwd, 'integration');
  git('clone', '-q', '--no-local', '--branch', 'feature/123', 'remote', worker);
  assert.notEqual(tip(), base);
  assert.equal(resolve(worker, base), 0);
  assert.equal(example('orchestrate-issues/references/dispatch', worker,
    { worktree: worker, accepted: base }, file), 0);
});
