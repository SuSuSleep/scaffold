'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const test = require('node:test');
const { initProject } = require('../src/project');
const packageInfo = require('../package.json');
const repository = path.resolve(__dirname, '..');

function fixture(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'scaffold-lifecycle-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  return directory;
}

function run(directory, command) {
  const result = spawnSync(process.execPath, [path.join(repository, 'bin/scaffold.js'), command, directory], { encoding: 'utf8' });
  assert.ifError(result.error);
  return result;
}

function guide(directory) {
  return path.join(directory, '.scaffold/agent-guide.md');
}

function snapshot(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(directory, entry.name);
    if (entry.isSymbolicLink()) return [[file, fs.readlinkSync(file)]];
    return entry.isDirectory() ? snapshot(file) : [[file, fs.readFileSync(file, 'utf8')]];
  });
}

test('failed initialization clears imported completion and resumes missing children without overwriting local content', async (t) => {
  const directory = fixture(t);
  const source = fixture(t);
  fs.cpSync(path.join(repository, '.scaffold'), path.join(source, '.scaffold'), { recursive: true });
  fs.appendFileSync(guide(source), '\n<!-- scaffold:state:start -->\n## Scaffold Project State\n\nInitialization: complete\nLast Reviewed Scaffold Version: imported\nInstalled At: imported\n<!-- scaffold:state:end -->\n');
  const custom = path.join(directory, '.scaffold/skills/define-change/SKILL.md');
  fs.mkdirSync(path.dirname(custom), { recursive: true });
  fs.writeFileSync(custom, '# Preserve custom content\n');
  const options = { directory, packageRoot: source, version: packageInfo.version };
  const original = fs.symlinkSync;
  let calls = 0;
  fs.symlinkSync = (...args) => {
    if (++calls === 2) throw new Error('injected link failure');
    return original(...args);
  };
  try { await assert.rejects(() => initProject(options), /injected link failure/); }
  finally { fs.symlinkSync = original; }
  assert.doesNotMatch(fs.readFileSync(guide(directory), 'utf8'), /^Initialization: complete$/m);
  assert.match(run(directory, 'status').stdout, /Initialization Status: incomplete or unrecorded/);
  assert.equal(fs.existsSync(path.join(directory, '.scaffold/metadata.md')), false);
  fs.unlinkSync(path.join(directory, '.scaffold/skills/define-change/agents/openai.yaml'));
  assert.equal((await initProject(options)).ok, true);
  assert.equal(fs.readFileSync(custom, 'utf8'), '# Preserve custom content\n');
  assert.ok(fs.existsSync(path.join(directory, '.scaffold/skills/define-change/agents/openai.yaml')));
  const content = fs.readFileSync(guide(directory), 'utf8');
  assert.match(content, /^Initialization: complete$/m);
  assert.match(content, new RegExp(`Last Reviewed Scaffold Version: ${packageInfo.version.replaceAll('.', '\\.')}`));
  assert.doesNotMatch(content, /Installed At: imported/);
  assert.equal((await initProject(options)).ok, false);
});

test('a failed final state commit leaves initialization retryable', async (t) => {
  const directory = fixture(t);
  const options = { directory, packageRoot: repository, version: packageInfo.version };
  const original = fs.renameSync;
  fs.renameSync = () => { throw new Error('injected final commit failure'); };
  try { await assert.rejects(() => initProject(options), /injected final commit failure/); }
  finally { fs.renameSync = original; }
  assert.doesNotMatch(fs.readFileSync(guide(directory), 'utf8'), /^Initialization: complete$/m);
  assert.equal((await initProject(options)).ok, true);
  assert.deepEqual(fs.readdirSync(path.dirname(guide(directory))).filter((name) => name.endsWith('.tmp')), []);
});

test('wrong Harness entry types fail without marking completion and can be corrected for retry', (t) => {
  const directory = fixture(t);
  const rules = path.join(directory, '.scaffold/rules');
  fs.mkdirSync(path.dirname(rules), { recursive: true });
  fs.writeFileSync(rules, 'preserve this conflict');
  assert.equal(run(directory, 'init').status, 1);
  assert.equal(fs.readFileSync(rules, 'utf8'), 'preserve this conflict');
  assert.doesNotMatch(fs.readFileSync(guide(directory), 'utf8'), /^Initialization: complete$/m);
  fs.unlinkSync(rules);
  assert.equal(run(directory, 'init').status, 0);
});

test('status and diff report local discovery issues without modifying host entries', (t) => {
  const directory = fixture(t);
  assert.equal(run(directory, 'init').status, 0);
  const host = path.join(directory, '.agents/skills');
  const remove = (name) => fs.unlinkSync(path.join(host, name));
  remove('define-change');
  remove('implement-change');
  fs.symlinkSync('../../.scaffold/skills/not-present', path.join(host, 'implement-change'), 'dir');
  remove('migrate-project');
  fs.symlinkSync('../../.scaffold/skills/define-change', path.join(host, 'migrate-project'), 'dir');
  remove('evolve-project-rules');
  fs.mkdirSync(path.join(host, 'evolve-project-rules'));
  fs.symlinkSync('../../.scaffold/skills/retired', path.join(host, 'retired'), 'dir');
  fs.writeFileSync(path.join(host, 'host-owned'), 'unrelated');
  fs.symlinkSync('../../external-host-skill', path.join(host, 'external'), 'dir');
  const before = snapshot(directory);
  for (const command of ['status', 'diff']) {
    const result = run(directory, command);
    assert.equal(result.status, 0, result.stderr);
    for (const [kind, name] of [['missing', 'define-change'], ['broken', 'implement-change'], ['wrong-target', 'migrate-project'], ['wrong-type', 'evolve-project-rules'], ['stale', 'retired']]) {
      assert.ok(result.stdout.includes(`${kind}: .agents/skills/${name}`), result.stdout);
    }
    assert.doesNotMatch(result.stdout, /(?:missing|broken|wrong-target|wrong-type|stale): .*\/(?:host-owned|external)/);
    assert.deepEqual(snapshot(directory), before);
  }
  assert.match(run(directory, 'status').stdout, /Harness Structure: complete/);
  assert.match(run(directory, 'status').stdout, /Update Review Status: current/);
});

test('custom local workflows define expected links, and equivalent absolute links are accepted', (t) => {
  const directory = fixture(t);
  run(directory, 'init');
  const skills = path.join(directory, '.scaffold/skills');
  fs.rmSync(skills, { recursive: true });
  const custom = path.join(skills, 'custom');
  fs.mkdirSync(path.join(custom, 'agents'), { recursive: true });
  fs.writeFileSync(path.join(custom, 'SKILL.md'), '# Custom\n');
  fs.writeFileSync(path.join(custom, 'agents/openai.yaml'), 'interface: {}\n');
  for (const host of ['.agents', '.claude']) {
    const discovery = path.join(directory, host, 'skills');
    fs.rmSync(discovery, { recursive: true });
    fs.mkdirSync(discovery);
    fs.symlinkSync(custom, path.join(discovery, 'custom'), 'dir');
  }
  const result = run(directory, 'status');
  assert.match(result.stdout, /Agent Skill Links: complete/);
  assert.match(result.stdout, /Workflow Skill: custom/);
  assert.doesNotMatch(result.stdout, /missing: .*define-change/);
});

test('legacy metadata does not supply state or block partial inspection and retry', (t) => {
  const directory = fixture(t);
  fs.mkdirSync(path.join(directory, '.scaffold'));
  fs.writeFileSync(path.join(directory, '.scaffold/metadata.md'), `Last Reviewed Scaffold Version: ${packageInfo.version}\n`);
  const result = run(directory, 'status');
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Update Review Status: unknown/);
  assert.match(result.stdout, /Legacy .scaffold\/metadata.md is not active/);
  assert.equal(run(directory, 'diff').status, 0);
  assert.equal(run(directory, 'init').status, 0);
});

test('guide state remains part of ordinary artifact comparison and drives review drift', (t) => {
  const directory = fixture(t);
  run(directory, 'init');
  const state = fs.readFileSync(guide(directory), 'utf8');
  fs.writeFileSync(guide(directory), state.replace(/Last Reviewed Scaffold Version: .+/, 'Last Reviewed Scaffold Version: previous'));
  assert.match(run(directory, 'status').stdout, /Update Review Status: required/);
  assert.match(run(directory, 'diff').stdout, /changed: agent-guide\.md/);
  assert.equal(fs.readFileSync(guide(directory), 'utf8'), state.replace(/Last Reviewed Scaffold Version: .+/, 'Last Reviewed Scaffold Version: previous'));
});
