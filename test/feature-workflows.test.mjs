import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath, URL } from 'node:url';
import { diffProject, initProject, inspectProject } from '../src/project.js';

const packageRoot = fileURLToPath(new URL('../', import.meta.url));
const { version } = JSON.parse(fs.readFileSync(path.join(packageRoot, 'package.json'), 'utf8'));
const publicEntries = ['prepare-development', 'propagate-issue-change'];
const methods = ['assess-issue', 'analyze-issue-impact', 'report-acceptance-results', 'explore-change-proposals'];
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

function checkPreparation(root) {
  const preparation = read(root, 'skills/prepare-development/SKILL.md');
  const required = preparation.split('### Required Skills')[1].split('### Suggested Skills')[0];
  assert.match(required, /`assess-issue` first/);
  const suggested = preparation.split('### Suggested Skills')[1].split('## Phase')[0];
  for (const method of ['collect-context', 'analyze-change-impact', 'analyze-knowledge-impact']) {
    assert.ok(suggested.includes('`' + method + '`'));
  }
  const phases = [...preparation.matchAll(/^## Phase — (.+)$/gm)].map(match => match[1]);
  assert.deepEqual(phases, [
    'Confirm scope and plan', 'Establish issue identity',
    'Establish and publish the accepted basis', 'Return the handoff',
  ]);
  for (const method of ['assess-issue', 'create-issue', 'reconcile-project-change']) {
    assert.ok(required.includes('`' + method + '`'));
  }
  for (const name of ['decomposition', 'remote-branch', 'knowledge-baseline']) {
    const file = 'references/' + name + '.md';
    assert.ok(preparation.includes('](' + file + ')'));
    const location = 'skills/prepare-development/' + file;
    assert.equal(read(root, location), read(packageRoot, location));
  }
  const baseline = read(root, 'skills/prepare-development/references/knowledge-baseline.md');
  assert.match(baseline, /Ready for Development/);
  assert.match(baseline, /read back/i);
  assert.match(baseline, /queue/i);
  for (const template of ['feature-request', 'feature-tracking', 'feature-work-item', 'bug-report']) {
    const body = read(root, 'templates/issue/' + template + '.md');
    assert.match(body, /^## Knowledge Baseline/m);
    for (const field of ['Repository', 'Branch', 'Commit', 'Target']) {
      assert.ok(body.includes(field), template + ' needs ' + field);
    }
  }
  for (const name of ['define-issue', 'prepare-feature-development', 'decompose-issue']) {
    assert.equal(fs.existsSync(path.join(root, '.scaffold/skills', name)), false);
    discovery(root, [], [name]);
  }
  for (const type of ['bug', 'feature']) {
    assert.ok(read(root, 'skills/assess-issue/references/' + type + '.md').includes('Ready for Reporting'));
  }
  const dispatch = read(root, 'skills/orchestrate-issues/references/dispatch.md');
  assert.ok(dispatch.includes('prepare-development/references/knowledge-baseline.md'));
  assert.doesNotMatch(dispatch, /assign the Parent Worker|prepare the integration branch/i);
  assert.match(read(root, 'skills/fix-bug/SKILL.md'), /diagnosis.only/i);
}

function checkBodyEdits(root) {
  const procedure = 'skills/create-issue/references/issue-body.md';
  for (const caller of [
    'create-issue/SKILL.md',
    'prepare-development/references/knowledge-baseline.md',
    'report-acceptance-results/references/contract.md',
    'orchestrate-issues/references/propagation.md',
    'propagate-issue-change/references/delivery.md',
  ]) {
    const file = 'skills/' + caller;
    const link = read(root, file).match(/\]\(([^)]+issue-body\.md)\)/);
    assert.ok(link, caller + ' must refer to the shared edit procedure');
    assert.equal(path.posix.join(path.posix.dirname(file), link[1]), procedure);
  }
  const body = read(root, procedure);
  assert.match(body, /before reading/i);
  assert.match(body, /read afresh/i);
  assert.match(body, /verify/i);
  assert.match(body, /uncertain/i);
}

function checkPreparationEvidence(root) {
  for (const file of ['prepare-development/references/decomposition.md', 'create-issue/SKILL.md']) {
    assert.match(read(root, 'skills/' + file), /preparation evidence.*implementation deliver/i);
  }
  const preparation = read(root, 'skills/prepare-development/SKILL.md');
  assert.match(preparation, /pure investigation.*owner.*conclusion.*source and version/i);
  const dispatch = read(root, 'skills/orchestrate-issues/references/dispatch.md');
  const [selection, revisit] = dispatch.split('## Revisit waiting parents');
  assert.match(selection, /pure investigation.*preparation.*never claim/i);
  assert.match(revisit, /required preparation evidence.*investigations/i);
  assert.match(revisit, /required implementation delivery.*PASS.*PR\/MR/);
}

function checkKnowledgeHandoffs(root) {
  for (const caller of ['initialize-project', 'migrate-project']) {
    const skill = read(root, 'skills/' + caller + '/SKILL.md');
    assert.match(skill, /Git baseline.*`reconcile-project-change`.*fresh writer.*read-only reviewer/i);
    assert.match(skill, /never assume an empty baseline.*initial commit/i);
  }
  const implementation = read(root, 'skills/implement-change/SKILL.md');
  const realize = implementation.split('### Phase — Realize Change')[1].split('### Phase — Verify Result')[0];
  assert.match(realize, /synchronization.*before.*self-check and commit/);
  const late = implementation.split('### Phase — Reconcile Knowledge')[1];
  assert.match(late, /documentation.*Realize Change.*Verify Result.*reporting/);
  assert.match(late, /lost receipt.*no technical rerun/);
}

function checkIndependentProposals(root) {
  const name = 'explore-change-proposals';
  const workflow = read(root, 'skills/define-change/SKILL.md');
  const phase = workflow.split('### Phase — Build a Shared Change Picture')[1].split('### Phase —')[0];
  assert.match(phase, /multi-agent.*by default/i);
  assert.match(phase, /single-agent/i);
  const required = phase.split('#### Required Skills')[1].split('#### Method')[0];
  assert.ok(required.includes('](../' + name + '/SKILL.md)'));
  assert.ok(!read(root, 'skills/prepare-development/SKILL.md').includes(name));
  const method = read(root, 'skills/' + name + '/SKILL.md');
  assert.match(method, /two independent.*read-only/i);
  assert.match(method, /only the main agent.*user/i);
  assert.match(method, /group equivalent questions/i);
  assert.match(method, /every proposal agent/i);
  assert.match(method, /never share.*proposals/i);
  assert.match(method, /delegation are unavailable.*disclose/i);
}

function checkDefinitionGates(root) {
  const handoff = read(root, 'skills/define-change/SKILL.md').split('### Phase — Prepare Reconciliation Handoff')[1]
    .split('## Required Outcomes')[0];
  assert.match(handoff, /`prepare-development`/);
  assert.match(handoff, /sufficiently defined durable .*delta.*`reconcile-project-change`/i);
  assert.match(handoff, /coverage evidence/i);
  assert.match(handoff, /pending/i);
  const filing = read(root, 'skills/create-issue/SKILL.md')
    .split('## Phase — Understand and clarify the report')[1]
    .split('### Output and gate')[1].split('### Required Skills')[0];
  assert.match(filing, /at least \*\*Ready for Reporting\*\*/i);
  assert.match(filing, /\*\*Ready for Implementation\*\* (also )?meets/i);
  assert.match(filing, /existing issue/i);
}

function checkNotificationGate(root) {
  const gate = 'skills/propagate-issue-change/references/delivery.md#before-each-send';
  for (const caller of [
    'rules/collaboration/cross-issue-change-propagation.md',
    'skills/propagate-issue-change/SKILL.md',
    'skills/orchestrate-issues/references/propagation.md',
    'skills/report-acceptance-results/references/contract.md',
  ]) {
    const link = read(root, caller).match(/\]\(([^)]+delivery\.md#before-each-send)\)/);
    assert.ok(link, caller + ' must use the shared send check');
    assert.equal(path.posix.join(path.posix.dirname(caller), link[1]), gate);
  }
  const delivery = read(root, gate.split('#')[0]);
  const check = delivery.split('## Before each send')[1]?.split('\n## ')[0];
  assert.match(check ?? '', /human confirmation.*problem.*content.*recipient/i);
  assert.match(check, /knowledge acceptance/i);
  assert.match(check, /write authority/i);
}

function checkWorkerRoles(root) {
  for (const [caller, expected] of [
    ['implement-change', ['implement-with-tdd', 'verify-change']],
    ['develop-feature', ['implement-change', 'report-acceptance-results']],
    ['fix-bug', ['assess-issue', 'implement-change', 'report-acceptance-results']],
    ['orchestrate-issues', ['fetch-issues', 'develop-feature', 'fix-bug', 'propagate-issue-change']],
  ]) {
    const skill = read(root, 'skills/' + caller + '/SKILL.md');
    const required = skill.split(/^#{2,4} Required Skills$/m).slice(1)
      .map(section => section.split(/^#/m)[0]).join('\n');
    const calls = [...required.matchAll(/^- `([\w-]+)`/gm)].map(match => match[1]);
    assert.ok(!calls.includes('prepare-development'), caller + ' must consume existing preparation');
    for (const name of expected) {
      assert.ok(calls.includes(name), caller + ' must declare ' + name);
    }
    if (caller === 'orchestrate-issues') {
      // Dispatch and resumed reassessment must be able to use the same direct declarations.
      const introduction = skill.split(/^## Phase — /m)[0];
      const shared = introduction.split(/^## Required Skills$/m)[1]?.split(/^#/m)[0];
      assert.match(shared ?? '', /across all phases.*resum/i);
      const available = [...shared.matchAll(/^- `([\w-]+)`/gm)].map(match => match[1]);
      for (const name of expected) {
        assert.ok(available.includes(name), name + ' must be available on resumption');
      }
      for (const name of ['implement-change', 'verify-change', 'report-acceptance-results']) {
        assert.ok(!calls.includes(name), 'Coordinator must not directly invoke ' + name);
      }
    } else if (caller === 'implement-change') {
      assert.ok(!calls.includes('report-acceptance-results'));
    } else {
      assert.ok(!calls.includes('verify-change'), 'technical checks belong to implement-change');
      const reporting = required.split('\n').find(line => line.startsWith('- `report-acceptance-results`'));
      assert.match(reporting, /same Worker session/, caller + ' must keep reporting with the verifying Worker');
    }
  }
}

function checkProposalAcceptance(root) {
  assert.equal(fs.existsSync(path.join(root, '.scaffold/skills/committee-review')), false);
  for (const file of [
    'agent-guide.md', 'rules/collaboration/cross-issue-change-propagation.md',
    'skills/define-change/SKILL.md', 'skills/create-issue/SKILL.md', 'skills/develop-feature/SKILL.md',
    'skills/prepare-development/SKILL.md', 'skills/orchestrate-issues/SKILL.md',
    'skills/develop-feature/references/parent.md', 'skills/orchestrate-issues/references/dispatch.md',
    'skills/orchestrate-issues/references/recovery.md', 'templates/issue-comment/work-handoff.md',
  ]) {
    assert.doesNotMatch(read(root, file), /committee|seat results|independent chair|required votes/i, file);
  }
  const plan = read(root, 'skills/prepare-development/references/decomposition.md');
  assert.match(plan, /self-check.*acceptance criteria.*human confirmation/i);
  const feature = read(root, 'skills/develop-feature/SKILL.md');
  assert.match(feature, /confirmed proposal.*acceptance criteria/i);
  assert.match(feature, /hypothetical.*preferences.*cannot add criteria or block delivery/i);
}

function checkParentScope(root) {
  const feature = read(root, 'skills/develop-feature/SKILL.md');
  const parent = 'skills/develop-feature/references/parent.md';
  assert.ok(feature.includes('](references/parent.md)'));
  const instructions = read(root, parent);
  assert.equal(instructions, read(packageRoot, parent));
  assert.match(instructions, /parent criterion.*evidence/i);
  assert.match(instructions, /human acceptance/i);
  assert.match(instructions, /writable/);

  const coordinator = read(root, 'skills/orchestrate-issues/SKILL.md');
  assert.ok(!coordinator.includes('references/acceptance.md'));
  const phases = [...coordinator.matchAll(/^## Phase — (.+)$/gm)].map(match => match[1]);
  const submit = phases.findIndex(name => /submit/i.test(name));
  const reassess = phases.findIndex(name => /reassess/i.test(name));
  assert.ok(submit >= 0 && reassess > submit, 'review submission precedes reassessment');
}

function checkResultFormats(root) {
  const contract = 'skills/report-acceptance-results/references/contract.md';
  const formats = ['issue-comment/acceptance-report', 'review-request/description', 'conversation/development-result'];
  const [issue, review, chat] = formats.map(name => {
    const file = 'templates/' + name + '.md';
    const relative = path.posix.relative(path.posix.dirname(contract), file);
    assert.ok(read(root, contract).includes('](' + relative + ')'), 'Missing report format ' + name);
    const body = read(root, file);
    assert.equal(body, read(packageRoot, file));
    assert.match(body, /^- \[ \] /m);
    return body;
  });
  assert.ok(issue.startsWith('## Acceptance Criteria\n'));
  const sections = issue.split(/^## /m);
  assert.match(sections[1], /^- \[x\] /m);
  assert.match(sections[2], /^Metadata\n/);
  assert.match(sections[2], /^\| Verification Plan \| .*locator.*revision.*\|$/im);
  assert.match(chat.split('<details>')[0], /^\*\*Verification Plan\*\* .*locator.*revision/im);
  assert.match(review, /^## Review Focus$/m);
  for (const body of [issue, review, chat]) {
    assert.match(body, /<details>\s*<summary>.+<\/summary>[\s\S]+<\/details>/);
  }
}

function checkPlanReturn(root) {
  const contract = 'skills/report-acceptance-results/references/contract.md';
  const citation = read(root, contract).split('## Cite the Verification Plan\n')[1]?.split('\n## ')[0];
  assert.ok(citation, 'missing shared Verification Plan citation guidance');
  for (const source of [/Body/i, /Comment/i, /relative path/i]) {
    assert.match(citation, source);
  }
  for (const [name, phase] of [
    ['develop-feature', 'Return the verified result'],
    ['fix-bug', 'Return the Resolution and Handoff'],
    ['orchestrate-issues', 'Submit for review'],
  ]) {
    const file = `skills/${name}/SKILL.md`;
    const section = read(root, file).split(`## Phase — ${phase}\n`)[1]?.split('\n## ')[0];
    const link = section?.match(/\[([^\]]+)\]\(([^)]+)#cite-the-verification-plan\)/);
    assert.ok(link, `${name} must point to the shared plan check at ${phase}`);
    assert.match(link[1], /locator.*revision/i);
    assert.equal(path.posix.join(path.posix.dirname(file), link[2]), contract);
  }
}

function checkReporting(root) {
  const reporter = 'report-acceptance-results';
  const contract = 'skills/' + reporter + '/references/contract.md';
  for (const caller of [reporter, 'develop-feature', 'fix-bug', 'orchestrate-issues']) {
    const file = 'skills/' + caller + '/SKILL.md';
    const link = read(root, file).match(/\]\(([^)]+contract\.md)\)/);
    assert.ok(link, caller + ' must link to the shared reporting contract');
    assert.equal(path.posix.join(path.posix.dirname(file), link[1]), contract);
  }
  const shipped = read(root, contract);
  assert.ok(shipped.trim().length > 0);
  assert.equal(shipped, read(packageRoot, contract));
  discovery(root, ['implement-change'], [reporter]);
}

for (const [scope, check] of [
  ['worker role declarations', checkWorkerRoles],
  ['proposal acceptance without a committee', checkProposalAcceptance],
  ['parent feature scope and submission order', checkParentScope],
  ['shared reporting contract', checkReporting],
  ['Worker plan source on return and receipt', checkPlanReturn],
  ['development result formats', checkResultFormats],
  ['shared issue body edits', checkBodyEdits],
  ['investigation evidence versus implementation delivery', checkPreparationEvidence],
  ['knowledge reconciliation and late edits', checkKnowledgeHandoffs],
  ['definition and filing gates', checkDefinitionGates],
  ['independent proposals during change definition', checkIndependentProposals],
  ['notification approval across roles', checkNotificationGate],
  ['preparation and remote knowledge handoff', checkPreparation],
]) {
  test('source guidance for ' + scope, () => check(packageRoot));
  test('init delivers guidance for ' + scope, async (t) => {
    const directory = project(t);
    assert.ok((await initProject({ directory, packageRoot, version })).ok);
    check(directory);
  });
}

test('partial adoption preserves an initialized project’s local handoff, discovery and review state', async (t) => {
  // Construct the older surface without requiring Git history or a network install.
  const previous = project(t);
  const directory = project(t);
  const older = path.join(previous, '.scaffold');
  fs.cpSync(path.join(packageRoot, '.scaffold'), older, { recursive: true });
  const preparation = 'skills/prepare-development';
  const retired = ['define-issue', 'prepare-feature-development'];
  fs.renameSync(path.join(older, preparation), path.join(older, 'skills', retired[1]));
  const oldDefinition = path.join(older, 'skills', retired[0]);
  fs.mkdirSync(path.join(oldDefinition, 'agents'), { recursive: true });
  fs.writeFileSync(path.join(oldDefinition, 'SKILL.md'), '# Local issue definition\n');
  fs.writeFileSync(path.join(oldDefinition, 'agents/openai.yaml'), 'interface: {}\n');
  fs.renameSync(path.join(older, 'skills/assess-issue/references'), path.join(oldDefinition, 'references'));
  fs.writeFileSync(path.join(older, 'agent-guide.md'), '# Local guide\nUse separate Host handoffs.\n');
  const local = path.join(directory, '.scaffold');
  fs.cpSync(pilot, path.join(local, 'skills'), { recursive: true });
  assert.ok((await initProject({ directory, packageRoot: previous, version: '0.4.1' })).ok);
  const custom = 'skills/develop-feature/SKILL.md';
  const handoff = 'Return through the original Host for acceptance.\n';
  fs.writeFileSync(path.join(local, custom), handoff);
  const guide = read(directory, 'agent-guide.md');
  const entries = ['develop-feature', 'summarize-related-issues', ...retired];
  const candidate = { directory, packageRoot, version };
  const before = diffProject(directory, packageRoot);
  assert.ok(before.lines.includes('added: ' + preparation + '/SKILL.md'));
  assert.ok(inspectProject(candidate).lines.includes('Update Review Status: required'));
  discovery(directory, entries, ['prepare-development', 'inspect-related-issues']);

  // The owner selects one workflow, leaving the old guide and developer intact.
  fs.cpSync(path.join(packageRoot, '.scaffold', preparation), path.join(local, preparation), { recursive: true });
  const pending = diffProject(directory, packageRoot);
  for (const host of hosts) {
    const link = path.join(host, preparation);
    assert.ok(pending.lines.includes('  missing: ' + link));
    fs.symlinkSync(path.relative(path.dirname(link), path.join('.scaffold', preparation)), path.join(directory, link), 'dir');
  }
  const after = diffProject(directory, packageRoot);
  assert.ok(after.lines.includes('changed: ' + custom));
  assert.ok(after.lines.includes('Agent Skill Links: complete'));
  assert.ok(!after.lines.some((line) => line.includes(preparation)));
  discovery(directory, [...entries, 'prepare-development'], ['inspect-related-issues']);
  assert.equal(read(directory, 'skills/define-issue/SKILL.md'), '# Local issue definition\n');
  assert.ok(after.lines.includes('added: skills/assess-issue/references/feature.md'));
  const status = inspectProject(candidate);
  assert.ok(status.lines.includes('Workflow Skill: prepare-development'));
  assert.ok(status.lines.includes('Update Review Status: required'));
  assert.ok(status.lines.includes('Project Harness Version: 0.4.1'));
  assert.equal(read(directory, custom), handoff);
  assert.equal(read(directory, 'agent-guide.md'), guide);
  assert.equal(read(directory, 'skills/summarize-related-issues/SKILL.md'),
    fs.readFileSync(path.join(pilot, 'summarize-related-issues/SKILL.md'), 'utf8'));
});
