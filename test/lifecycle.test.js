'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const test = require('node:test');
const { initProject, inspectProject } = require('../src/project');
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
    if (entry.isSymbolicLink()) { return [[file, fs.readlinkSync(file)]]; }
    return entry.isDirectory() ? snapshot(file) : [[file, fs.readFileSync(file, 'utf8')]];
  });
}

test('failed initialization clears imported completion and resumes missing children without overwriting local content', async (t) => {
  const directory = fixture(t);
  const source = fixture(t);
  fs.cpSync(path.join(repository, '.scaffold'), path.join(source, '.scaffold'), { recursive: true });
  const example = '```md\n<!-- scaffold:state:start -->\nInitialization: example\n<!-- scaffold:state:end -->\n```\nKeep this  \n\n';
  fs.writeFileSync(guide(source), example + state('complete'));
  const custom = path.join(directory, '.scaffold/skills/define-change/SKILL.md');
  fs.mkdirSync(path.dirname(custom), { recursive: true });
  fs.writeFileSync(custom, '# Preserve custom content\n');
  const options = { directory, packageRoot: source, version: packageInfo.version };
  const original = fs.symlinkSync;
  let calls = 0;
  fs.symlinkSync = (...args) => {
    if (++calls === 2) { throw new Error('injected link failure'); }
    return original(...args);
  };
  try { await assert.rejects(() => initProject(options), /injected link failure/); }
  finally { fs.symlinkSync = original; }
  assert.equal(fs.readFileSync(guide(directory), 'utf8'), example);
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

function state(initialization) {
  return `<!-- scaffold:state:start -->
## Scaffold Project State

Initialization: ${initialization}
Last Reviewed Scaffold Version: imported
Installed At: imported
<!-- scaffold:state:end -->
`;
}

test('only the final state outside examples controls status and retry', async (t) => {
  for (const fence of ['````', '~~~']) {
    const directory = fixture(t);
    const options = { directory, packageRoot: repository, version: packageInfo.version };
    fs.mkdirSync(path.dirname(guide(directory)));
    const prefix = `  ${fence}md\n${state('complete')}\`\`\`\n${fence}\n本地指引  \n\n\n`.replaceAll('\n', '\r\n');
    const suffix = '  \r\n\r\n';
    fs.writeFileSync(guide(directory), prefix + state('incomplete').trimEnd() + suffix);
    assert.ok(inspectProject(options).lines.includes('Initialization Status: incomplete or unrecorded'));
    assert.equal((await initProject(options)).ok, true);
    const result = fs.readFileSync(guide(directory), 'utf8');
    assert.ok(result.startsWith(prefix + '<!-- scaffold:state:start -->'));
    assert.ok(result.endsWith('<!-- scaffold:state:end -->' + suffix));
    assert.ok(inspectProject(options).lines.includes('Initialization Status: complete'));
  }
});

test('a fenced example alone leaves room to append a real state', (t) => {
  const directory = fixture(t);
  fs.mkdirSync(path.dirname(guide(directory)));
  const contents = '```md\n' + state('complete') + '```\nTrailing spaces  ';
  fs.writeFileSync(guide(directory), contents);
  assert.equal(run(directory, 'init').status, 0);
  assert.ok(fs.readFileSync(guide(directory), 'utf8').startsWith(contents + '\n\n<!-- scaffold:state:start -->'));
  assert.equal(run(directory, 'init').status, 1);
});

test('ambiguous state blocks init before any writes and status identifies the conflict', (t) => {
  const directory = fixture(t);
  fs.mkdirSync(path.dirname(guide(directory)));
  const block = state('incomplete');
  for (const contents of [
    block + 'local instructions\n' + block,
    block + 'local instructions\n',
    block.replace('Installed At: imported', 'local instructions'),
    block.replace('<!-- scaffold:state:end -->', ''),
    block.replace('<!-- scaffold:state:start -->', ''),
    block.replace('Initialization:', 'Initialization: complete\nInitialization:'),
    '```md\n' + block,
  ]) {
    fs.writeFileSync(guide(directory), contents);
    const before = snapshot(directory);
    for (const command of ['status', 'init']) {
      const result = run(directory, command);
      assert.match(result.stdout + result.stderr, /state conflict/i);
      assert.equal(result.status, 1);
      assert.deepEqual(snapshot(directory), before);
    }
  }
});

test('state examples indented as code are preserved and do not complete initialization', (t) => {
  const directory = fixture(t);
  fs.mkdirSync(path.dirname(guide(directory)));
  const example = state('complete').replace(/^./gm, '    $&');
  fs.writeFileSync(guide(directory), example);
  assert.equal(run(directory, 'init').status, 0);
  assert.ok(fs.readFileSync(guide(directory), 'utf8').startsWith(example));
});

test('status and discovery agree on the two required Workflow files', (t) => {
  const directory = fixture(t);
  const options = { directory, packageRoot: repository, version: packageInfo.version };
  assert.equal(run(directory, 'init').status, 0);
  const workflow = 'Workflow Skill: fix-bug';
  assert.ok(inspectProject(options).lines.includes(workflow));
  for (const name of ['agents/openai.yaml', 'SKILL.md']) {
    const relative = '.scaffold/skills/fix-bug/' + name;
    const file = path.join(directory, relative);
    const original = fs.readFileSync(file);
    fs.unlinkSync(file);
    assert.ok(!inspectProject(options).lines.includes(workflow));
    fs.mkdirSync(file);
    assert.ok(!inspectProject(options).lines.includes(workflow));
    const before = snapshot(directory);
    for (const command of ['status', 'diff']) {
      const result = run(directory, command);
      assert.equal(result.status, 0, result.stderr);
      assert.ok(result.stdout.includes('wrong-type: ' + relative + ' (expected a file)'));
      assert.match(result.stdout, /stale: \.agents\/skills\/fix-bug/);
      assert.match(result.stdout, /stale: \.claude\/skills\/fix-bug/);
      assert.deepEqual(snapshot(directory), before);
    }
    fs.rmdirSync(file);
    fs.writeFileSync(file, original);
    assert.ok(inspectProject(options).lines.includes(workflow));
  }
});

test('host integration requires the guide instruction inside the managed block', (t) => {
  const directory = fixture(t);
  assert.equal(run(directory, 'init').status, 0);
  const host = path.join(directory, 'AGENTS.md');
  const original = fs.readFileSync(host, 'utf8');
  assert.match(run(directory, 'status').stdout, /AGENTS.md: configured/);
  for (const value of ['', 'See some other file.', 'Do not read .scaffold/agent-guide.md.']) {
    const contents = original.replace(/^Read .+$/m, value) + '\nRead `.scaffold/agent-guide.md` before meaningful project work.\n';
    fs.writeFileSync(host, contents);
    const status = run(directory, 'status').stdout;
    assert.match(status, /AGENTS.md: integration required .*managed block/);
    assert.match(status, /CLAUDE.md: configured/);
    assert.equal(fs.readFileSync(host, 'utf8'), contents);
  }
  fs.unlinkSync(host);
  assert.match(run(directory, 'status').stdout, /AGENTS.md: integration required$/m);
});
