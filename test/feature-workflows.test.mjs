import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath, URL } from 'node:url';
import { initProject } from '../src/project.js';

const packageRoot = fileURLToPath(new URL('../', import.meta.url));
const { version } = JSON.parse(fs.readFileSync(path.join(packageRoot, 'package.json'), 'utf8'));
const publicEntries = ['prepare-feature-development', 'propagate-issue-change'];
const methods = ['committee-review', 'decompose-issue', 'analyze-issue-impact'];
const hosts = ['.agents', '.claude'];
const pilot = path.join(packageRoot, 'test/fixtures/composition');
const templates = [
  'issue/bug-report', 'issue/feature-request', 'issue/feature-tracking', 'issue/feature-work-item',
  'issue-comment/work-handoff', 'issue-comment/change-notification',
];

function project(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'scaffold-features-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  return directory;
}

function read(root, file) {
  return fs.readFileSync(path.join(root, '.scaffold', file), 'utf8');
}

function discovery(root, entries, internal) {
  for (const host of hosts) {
    const links = path.join(root, host, 'skills');
    for (const entry of entries) {
      const link = path.join(links, entry);
      assert.ok(fs.lstatSync(link).isSymbolicLink());
      assert.equal(fs.realpathSync(link), fs.realpathSync(path.join(root, '.scaffold/skills', entry)));
    }
    for (const method of internal) {
      assert.equal(fs.lstatSync(path.join(links, method), { throwIfNoEntry: false }), undefined);
    }
  }
}

test('only public feature workflows have host metadata, guide entries and discovery links', () => {
  const guide = read(packageRoot, 'agent-guide.md');
  for (const name of [...publicEntries, ...methods]) {
    const base = 'skills/' + name;
    const exposed = publicEntries.includes(name);
    assert.ok(read(packageRoot, base + '/SKILL.md').includes('name: ' + name));
    assert.equal(guide.includes('- [' + name + '](' + base + '/SKILL.md)'), exposed);
    assert.equal(fs.existsSync(path.join(packageRoot, '.scaffold', base, 'agents/openai.yaml')), exposed);
    if (exposed) {
      assert.ok(read(packageRoot, base + '/agents/openai.yaml').includes('$' + name));
    }
  }
  discovery(packageRoot, publicEntries, methods);
});

test('each issue and comment template ships at its current path with a consuming Skill', () => {
  const authoring = read(packageRoot, 'skills/create-issue/SKILL.md');
  const propagation = read(packageRoot, 'skills/propagate-issue-change/SKILL.md');
  for (const template of templates) {
    const file = 'templates/' + template + '.md';
    assert.match(read(packageRoot, file), /^## /m);
    assert.ok((authoring + propagation).includes(path.basename(file)), file);
  }
  for (const legacy of ['bug', 'feature']) {
    assert.equal(fs.existsSync(path.join(packageRoot, '.scaffold/templates/issue', legacy + '.md')), false);
  }
});

test('init installs both workflows, private methods, notification rule and editable templates', async (t) => {
  const directory = project(t);
  const result = await initProject({ directory, packageRoot, version });
  assert.ok(result.ok);
  discovery(directory, publicEntries, methods);
  for (const file of [
    ...[...publicEntries, ...methods].map((name) => 'skills/' + name + '/SKILL.md'),
    ...templates.map((name) => 'templates/' + name + '.md'),
    'rules/collaboration/cross-issue-change-propagation.md',
    'skills/committee-review/references/codex.md',
  ]) {
    assert.equal(read(directory, file), read(packageRoot, file));
  }
  assert.equal(fs.existsSync(path.join(directory, '.scaffold/skills/summarize-related-issues')), false);
});

test('a local pilot can compose internal methods with public retrieval without exposing the methods', async (t) => {
  const directory = project(t);
  const local = path.join(directory, '.scaffold');
  fs.cpSync(pilot, path.join(local, 'skills'), { recursive: true });
  const custom = 'skills/fetch-issues/SKILL.md';
  const oldTemplate = 'templates/issue/feature.md';
  for (const file of [custom, oldTemplate]) {
    fs.mkdirSync(path.dirname(path.join(local, file)), { recursive: true });
    fs.writeFileSync(path.join(local, file), 'Project-owned ' + file);
  }
  const options = { directory, packageRoot, version };
  assert.ok((await initProject(options)).ok);
  const retry = await initProject(options);
  assert.equal(retry.ok, false);
  assert.match(retry.lines[0], /already initialized/);
  discovery(directory, ['summarize-related-issues', 'fetch-issues'], ['inspect-related-issues']);
  assert.match(read(directory, 'skills/inspect-related-issues/SKILL.md'), /fetch-issues/);
  for (const file of [custom, oldTemplate]) {
    assert.equal(read(directory, file), 'Project-owned ' + file);
  }
  assert.ok(read(directory, 'templates/issue/feature-request.md'));
});
