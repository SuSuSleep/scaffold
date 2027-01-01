import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath, URL } from 'node:url';
import { initProject } from '../src/project.js';

const packageRoot = fileURLToPath(new URL('../', import.meta.url));
const { version } = JSON.parse(fs.readFileSync(path.join(packageRoot, 'package.json'), 'utf8'));

// Check the actual local references. Agent decisions and failure injections are
// exercised separately in scenarios/verification-evidence.md.
function coverageGuide(root) {
  const skills = path.join(root, '.scaffold', 'skills');
  const guide = path.join(skills, 'implement-change', 'references', 'coverage.md');
  for (const method of ['analyze-change-impact', 'analyze-knowledge-impact', 'implement-change', 'verify-change']) {
    const location = path.join(skills, method);
    const body = fs.readFileSync(path.join(location, 'SKILL.md'), 'utf8');
    const link = body.match(/\]\(([^)]+\/coverage\.md)\)/);
    assert.ok(link, method + ' must point to the shared coverage guidance');
    assert.equal(path.resolve(location, link[1]), guide);
  }
  const content = fs.readFileSync(guide, 'utf8');
  assert.ok(content.trim());
  return content;
}

test('impact, implementation and verification share one local coverage guide', () => {
  coverageGuide(packageRoot);
});

test('verify-change assigns the correct result to each observation', () => {
  const skill = fs.readFileSync(path.join(packageRoot, '.scaffold/skills/verify-change/SKILL.md'), 'utf8');
  const rows = [...skill.matchAll(/^\|([^|\r\n]+)\|([^|\r\n]+)\|[ \t]*$/gm)];
  for (const [observation, expected] of [
    ['demonstrates the required outcome', 'PASS'],
    ['violates the expectation', 'FAIL'],
    ['prerequisite is missing', 'BLOCKED'],
    ['skipped or never run', 'NOT TESTED'],
  ]) {
    const matches = rows.filter(([, description]) => description.includes(observation));
    assert.equal(matches.length, 1, `Expected one observation for "${observation}"`);
    assert.equal(matches[0][2].trim(), expected, observation);
  }
});

test('initialization installs the guide alongside a custom knowledge model and schema', async (t) => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'scaffold-coverage-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const local = path.join(directory, '.scaffold');
  fs.mkdirSync(local);
  const custom = {
    'knowledge-model.md': 'Promises have probes. A relay depends on the promises it calls.',
    'knowledge-schema.md': 'Locate promises by catalog@revision::name.',
  };
  for (const [file, contents] of Object.entries(custom)) {
    fs.writeFileSync(path.join(local, file), contents);
  }
  assert.ok((await initProject({ directory, packageRoot, version })).ok);
  assert.equal(coverageGuide(directory), coverageGuide(packageRoot));
  for (const [file, contents] of Object.entries(custom)) {
    assert.equal(fs.readFileSync(path.join(local, file), 'utf8'), contents);
  }
});
