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

test('every formal issue can identify its plan independently of its commit', () => {
  const templates = path.join(packageRoot, '.scaffold/templates');
  for (const name of ['bug-report', 'feature-request', 'feature-tracking', 'feature-work-item']) {
    const body = fs.readFileSync(path.join(templates, 'issue', name + '.md'), 'utf8');
    const baseline = body.split('## Knowledge Baseline')[1]?.split('\n## ')[0];
    const plans = baseline?.match(/^- Verification Plan\b.*/gim) ?? [];
    assert.equal(plans.length, 1, `${name} needs one Verification Plan in its Knowledge Baseline`);
    checkPlanFields(plans[0], name);
    assert.match(plans[0], /\bComment link\b/i, `${name} must support a linked plan`);
  }
  const handoff = fs.readFileSync(path.join(templates, 'issue-comment/work-handoff.md'), 'utf8');
  const plan = handoff.split('## Verification Plan')[1]?.split('\n## ')[0];
  assert.ok(plan, 'work-handoff needs a Verification Plan section');
  checkPlanFields(plan, 'work-handoff');
});

test('installed feature, repair and dispatch entries share the plan check with preparation', async (t) => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'scaffold-plan-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const result = await initProject({ directory, packageRoot, version });
  assert.ok(result.ok);
  const skills = path.join(directory, '.scaffold/skills');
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
