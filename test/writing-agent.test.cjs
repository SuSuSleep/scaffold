'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const process = require('node:process');
const { spawnSync } = require('node:child_process');
const test = require('node:test');

const repository = path.resolve(__dirname, '..');
const extension = path.join(repository, '.scaffold/skills/init-writing-agent');
const soul = 'Include only the information needed to answer the current question. Leave secondary details for follow-up questions.  Once the listener understands a point, move on.  Do not restate the same reasoning, decision, or outcome merely to emphasize it or make the answer feel complete.  Tell the part of the experience that answers the question, not the entire project it belongs to.  Include background, decisions, and outcomes only when they help explain that particular experience.';

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'scaffold-writing-test-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const bin = path.join(root, 'bin');
  fs.mkdirSync(bin);
  fs.writeFileSync(path.join(bin, 'codex'), `#!${process.execPath}
const fs = require('node:fs');
const args = process.argv.slice(2);
const config = args.filter((arg) => arg.startsWith('model_instructions_file=')).at(-1);
const soulPath = JSON.parse(config.slice(config.indexOf('=') + 1));
const input = fs.readFileSync(0, 'utf8');
if (process.env.WRITING_TEST_SIGNAL) process.kill(process.pid, 'SIGTERM');
process.stdout.write(JSON.stringify({ args, input, cwd: process.cwd(), soulPath, soul: fs.readFileSync(soulPath, 'utf8') }));
process.stderr.write('child diagnostic');
process.exit(Number(process.env.WRITING_TEST_EXIT || 0));
`, { mode: 0o755 });
  return { root, bin, env: { ...process.env, PATH: `${bin}${path.delimiter}${process.env.PATH}` } };
}

function invoke(directory, options, input, settings) {
  return spawnSync('/bin/bash', [path.join(directory, 'scripts/invoke.sh'), ...options], {
    encoding: 'utf8', input, timeout: 10000, ...settings,
  });
}

test('launcher preserves task input, options, cwd, exact Soul and child streams', (t) => {
  const context = fixture(t);
  assert.ok(fs.existsSync(path.join(extension, 'scripts/invoke.sh')), 'Writing Agent launcher is not implemented');
  const relocated = path.join(context.root, 'agent space "quote" $literal');
  fs.cpSync(extension, relocated, { recursive: true });
  const options = ['--ephemeral', '--sandbox', 'read-only', '-o', 'answer space.md'];
  const input = 'Rewrite this in Chinese: a quoted "task" with $literal and `text`.\n';
  const result = invoke(relocated, options, input, { cwd: context.root, env: context.env });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  const observed = JSON.parse(result.stdout);
  assert.deepEqual(observed.args.slice(0, options.length + 1), ['exec', ...options]);
  assert.equal(observed.input, input);
  assert.equal(observed.cwd, context.root);
  assert.equal(observed.soulPath, path.join(relocated, 'SOUL.md'));
  assert.equal(observed.soul, `${soul}\n`);
  assert.ok(observed.args.at(-1).includes(relocated), 'bootstrap must identify local resources');
  assert.equal(result.stderr, 'child diagnostic');
  assert.equal(fs.existsSync(path.join(context.root, 'config.toml')), false);
  assert.equal(fs.existsSync(path.join(context.root, '.codex')), false);
});

test('child failure reaches caller without retry or false success', (t) => {
  const context = fixture(t);
  const result = invoke(extension, [], 'Draft a short reply.', {
    cwd: context.root, env: { ...context.env, WRITING_TEST_EXIT: '23' },
  });
  assert.equal(result.status, 23, result.stderr);
  assert.equal(result.stderr, 'child diagnostic');
  assert.equal(JSON.parse(result.stdout).input, 'Draft a short reply.');
});

test('bootstrap exposes available local method paths without choosing a method', (t) => {
  const context = fixture(t);
  const relocated = path.join(context.root, 'methods-agent');
  fs.cpSync(extension, relocated, { recursive: true });
  const methods = ['revise-prose', 'write-poem'];
  for (const name of methods) {
    const directory = path.join(relocated, 'skills', name);
    fs.mkdirSync(directory, { recursive: true });
    fs.writeFileSync(path.join(directory, 'SKILL.md'), `---\nname: ${name}\ndescription: Fixture ${name}.\n---\n`);
  }
  const result = invoke(relocated, [], 'Rewrite this sentence.', { cwd: context.root, env: context.env });
  assert.equal(result.status, 0, result.stderr);
  const observed = JSON.parse(result.stdout);
  for (const name of methods) {
    assert.ok(observed.args.at(-1).includes(path.join(relocated, 'skills', name, 'SKILL.md')),
      'child must receive explicit local method paths');
  }
  assert.equal(observed.soul, `${soul}\n`);
});

test('child termination remains visible as a signal', (t) => {
  const context = fixture(t);
  const result = invoke(extension, [], 'Draft a short reply.', {
    cwd: context.root, env: { ...context.env, WRITING_TEST_SIGNAL: '1' },
  });
  assert.equal(result.signal, 'SIGTERM', result.stderr);
});

test('missing or empty Soul stops before child execution', (t) => {
  const context = fixture(t);
  assert.ok(fs.existsSync(extension), 'Writing Agent extension is not implemented');
  const relocated = path.join(context.root, 'agent');
  fs.cpSync(extension, relocated, { recursive: true });
  for (const missing of [true, false]) {
    if (missing) {
      fs.unlinkSync(path.join(relocated, 'SOUL.md'));
    } else {
      fs.writeFileSync(path.join(relocated, 'SOUL.md'), '');
    }
    const result = invoke(relocated, [], 'Draft.', { cwd: context.root, env: context.env });
    assert.notEqual(result.status, 0);
    assert.equal(result.stdout, '');
    assert.match(result.stderr, /SOUL\.md/);
  }
});

test('missing Codex is a clear launch failure', (t) => {
  const context = fixture(t);
  const emptyPath = path.join(context.root, 'empty-bin');
  fs.mkdirSync(emptyPath);
  const result = invoke(extension, [], 'Draft.', {
    cwd: context.root, env: { ...context.env, PATH: emptyPath },
  });
  assert.equal(result.status, 127);
  assert.match(result.stderr, /[Cc]odex/);
  assert.equal(result.stdout, '');
});

test('initialized projects discover and launch their own local Writing Agent', (t) => {
  const context = fixture(t);
  const target = path.join(context.root, 'project');
  const initialized = spawnSync(process.execPath, [path.join(repository, 'bin/scaffold.js'), 'init', target], {
    encoding: 'utf8', env: context.env,
  });
  assert.equal(initialized.status, 0, initialized.stderr);
  const local = path.join(target, '.scaffold/skills/init-writing-agent');
  assert.ok(fs.existsSync(path.join(local, 'SOUL.md')), 'initialization must include the Writing Agent');
  for (const host of ['.agents', '.claude']) {
    assert.equal(fs.realpathSync(path.join(target, host, 'skills/init-writing-agent')), local);
  }
  const result = invoke(local, ['--sandbox', 'read-only'], 'Answer the question.', {
    cwd: target, env: context.env,
  });
  assert.equal(result.status, 0, result.stderr);
  const observed = JSON.parse(result.stdout);
  assert.equal(observed.soulPath, path.join(local, 'SOUL.md'));
  assert.equal(observed.soul, `${soul}\n`);
  assert.equal(observed.input, 'Answer the question.');
  assert.equal(fs.existsSync(path.join(local, 'skills')), false);
  assert.equal(fs.existsSync(path.join(local, 'prompts')), false);
  const method = path.join(local, 'skills', 'project-writing', 'SKILL.md');
  fs.mkdirSync(path.dirname(method), { recursive: true });
  fs.writeFileSync(method, '---\nname: project-writing\ndescription: Local writing fixture.\n---\n');
  const customized = invoke(local, [], 'Rewrite this sentence.', { cwd: target, env: context.env });
  assert.equal(customized.status, 0, customized.stderr);
  assert.ok(JSON.parse(customized.stdout).args.at(-1).includes(method),
    'initialized projects must expose their locally added methods');
});
