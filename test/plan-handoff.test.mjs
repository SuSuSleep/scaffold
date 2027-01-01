import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath, URL } from 'node:url';
import { initProject } from '../src/project.js';

const packageRoot = fileURLToPath(new URL('../', import.meta.url));
const { version } = JSON.parse(fs.readFileSync(path.join(packageRoot, 'package.json'), 'utf8'));

function checkPlanFields(plan, template) {
  for (const field of [/\bK\b/, /\brevision\b/i, /\bscope\b/i, /\beffective point\b/i]) {
    assert.match(plan, field, `${template} Verification Plan must include ${field}`);
  }
}

function checkCasePrompts(plan, template) {
  for (const field of [/required case/i, /trigger/i, /expected result/i, /prohibited effects/i, /evidence/i]) {
    assert.match(plan, field, `${template} needs a case prompt for ${field}`);
  }
}

test('inline and linked plans identify the plan revision and prompt for case outcomes', () => {
  const templates = path.join(packageRoot, '.scaffold/templates');
  for (const name of ['bug-report', 'feature-request', 'feature-tracking', 'feature-work-item']) {
    const body = fs.readFileSync(path.join(templates, 'issue', name + '.md'), 'utf8');
    const baseline = body.split('## Knowledge Baseline')[1]?.split('\n## ')[0];
    const plans = baseline?.match(/^- Verification Plan\b.*/gim) ?? [];
    assert.equal(plans.length, 1, `${name} needs one Verification Plan in its Knowledge Baseline`);
    checkPlanFields(plans[0], name);
    assert.match(plans[0], /\bComment link\b/i, `${name} must support a linked plan`);
    checkCasePrompts(baseline.split(plans[0])[1], name);
  }
  const handoff = fs.readFileSync(path.join(templates, 'issue-comment/work-handoff.md'), 'utf8');
  const plan = handoff.split('## Verification Plan')[1]?.split('\n## ')[0];
  assert.ok(plan, 'work-handoff needs a Verification Plan section');
  checkPlanFields(plan, 'work-handoff');
  checkCasePrompts(plan, 'work-handoff');
});

async function installSkills(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'scaffold-plan-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const result = await initProject({ directory, packageRoot, version });
  assert.ok(result.ok);
  return path.join(directory, '.scaffold/skills');
}

test('installed feature, repair and dispatch entries share the plan check with preparation', async (t) => {
  const skills = await installSkills(t);
  const reference = path.join(skills, 'prepare-development/references/knowledge-baseline.md');
  const installed = fs.readFileSync(reference, 'utf8');
  assert.match(installed, /^## Verify the assigned plan$/m);
  for (const caller of [
    'fix-bug/SKILL.md', 'develop-feature/SKILL.md', 'orchestrate-issues/references/dispatch.md',
  ]) {
    const file = path.join(skills, caller);
    const entry = fs.readFileSync(file, 'utf8');
    const link = entry.match(/\]\(([^)]+)#verify-the-assigned-plan\)/);
    assert.ok(link, caller);
    assert.equal(path.resolve(path.dirname(file), link[1]), reference);
    assert.doesNotMatch(entry, /bounded (repair|restoration) (without|outside) formal preparation/i);
  }
});

test('installed planning, readback and direct briefs point to the same case guidance', async (t) => {
  const skills = await installSkills(t);
  const guide = path.join(skills, 'implement-change/references/coverage.md');
  for (const [caller, start] of [
    ['prepare-development/references/decomposition.md', 'Build the Verification Plan'],
    ['prepare-development/references/knowledge-baseline.md', 'Verify the assigned plan'],
    ['develop-feature/SKILL.md', 'Task Brief'],
    ['fix-bug/SKILL.md', 'Task Brief'],
  ]) {
    const file = path.join(skills, caller);
    const entry = fs.readFileSync(file, 'utf8');
    const section = entry.split(start)[1]?.split('\n## ')[0];
    const link = section?.match(/\]\(([^)]+)#required-cases-and-expected-results\)/);
    assert.ok(link, `${caller} needs case guidance at ${start}`);
    assert.equal(path.resolve(path.dirname(file), link[1]), guide);
  }
  const cases = fs.readFileSync(guide, 'utf8').split('## Required cases and expected results')[1]?.split('\n## ')[0];
  assert.ok(cases, 'missing case guidance in the installed coverage guide');
  checkCasePrompts(cases, 'coverage');
});
