'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const process = require('node:process');
const { spawn, spawnSync } = require('node:child_process');
const { setTimeout: delay } = require('node:timers/promises');
const test = require('node:test');

const repository = path.resolve(__dirname, '..');
const workflow = path.join(repository, '.scaffold/skills/write-interview-answer');
const runner = path.join(workflow, 'scripts/run.cjs');
const context = {
  question: 'Why did you choose an incremental rollout?',
  companyCultureContext: 'Fictional company: values measured risk and clear communication.',
  sourceFacts: 'I chose a small traffic share to detect compatibility problems before expanding.\nNo timing or revenue metrics were collected.',
};
const draft = 'I chose an incremental rollout so we could detect compatibility problems on a small share of traffic before expanding.\n';
const finalAnswer = `## Narrative issues\n\nNo material narrative issues.\n\n## Revised spoken answer\n\n${draft}`;

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'scaffold-interview-test-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const bin = path.join(root, 'bin');
  fs.mkdirSync(bin);
  const log = path.join(root, 'calls.jsonl');
  fs.writeFileSync(path.join(bin, 'codex'), `#!${process.execPath}
const fs = require('node:fs');
const args = process.argv.slice(2);
const input = fs.readFileSync(0, 'utf8');
const prior = fs.existsSync(process.env.INTERVIEW_TEST_LOG) ? fs.readFileSync(process.env.INTERVIEW_TEST_LOG, 'utf8').trim().split('\\n').filter(Boolean) : [];
const stage = prior.length === 0 ? 'writer' : 'reviewer';
const output = args[args.indexOf('-o') + 1];
const config = args.find((arg) => arg.startsWith('model_instructions_file='));
const soulPath = JSON.parse(config.slice(config.indexOf('=') + 1));
fs.appendFileSync(process.env.INTERVIEW_TEST_LOG, JSON.stringify({ stage, args, input, output, cwd: process.cwd(), soulPath, soul: fs.readFileSync(soulPath, 'utf8') }) + '\\n');
process.stdout.write('runtime stdout must not become the final answer');
process.stderr.write(stage + ' diagnostic\\n');
if (process.env.INTERVIEW_TEST_FAIL === stage) process.exit(29);
if (process.env.INTERVIEW_TEST_WAIT === stage) {
  setInterval(() => {}, 1000);
} else if (process.env.INTERVIEW_TEST_MISSING !== stage) {
  const content = process.env.INTERVIEW_TEST_EMPTY === stage ? '  \\n' : stage === 'writer' ? process.env.INTERVIEW_TEST_DRAFT : process.env.INTERVIEW_TEST_FINAL;
  fs.writeFileSync(output, content);
}
`, { mode: 0o755 });
  const env = {
    ...process.env, PATH: `${bin}${path.delimiter}${process.env.PATH}`,
    INTERVIEW_TEST_LOG: log, INTERVIEW_TEST_DRAFT: draft, INTERVIEW_TEST_FINAL: finalAnswer,
  };
  const calls = () => fs.existsSync(log) ? fs.readFileSync(log, 'utf8').trim().split('\n').filter(Boolean).map((line) => JSON.parse(line)) : [];
  return { root, env, log, calls };
}

function invoke(directory, fixture, input = context, extra = {}) {
  return spawnSync('/bin/bash', [path.join(directory, 'scripts/invoke.sh')], {
    cwd: fixture.root, env: { ...fixture.env, ...extra }, encoding: 'utf8',
    input: typeof input === 'string' ? input : JSON.stringify(input), timeout: 10000,
  });
}

function capturedContext(input) {
  return JSON.parse(input.match(/<interview-context>\n([\s\S]*?)\n<\/interview-context>/)[1]);
}

test('context validation preserves source text and rejects unusable required input', () => {
  assert.ok(fs.existsSync(runner), 'interview workflow runner is not implemented');
  const { validateContext } = require(runner);
  assert.deepEqual(validateContext(context), context);
  assert.equal(validateContext({ question: context.question, sourceFacts: context.sourceFacts }).companyCultureContext, '');
  for (const invalid of [null, [], {}, { ...context, question: ' ' }, { ...context, sourceFacts: 3 }, { ...context, companyCultureContext: false }]) {
    assert.throws(() => validateContext(invalid), /question|sourceFacts|companyCultureContext|object/);
  }
});

test('pipeline transfers original context and exact draft through two fresh local launches', (t) => {
  const f = fixture(t);
  const result = invoke(workflow, f);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout, finalAnswer);
  const calls = f.calls();
  assert.equal(calls.length, 2);
  assert.deepEqual(calls.map((call) => call.stage), ['writer', 'reviewer']);
  for (const call of calls) {
    assert.deepEqual(capturedContext(call.input), context);
    assert.equal(call.cwd, f.root);
    assert.ok(call.args.includes('--ephemeral'));
    assert.equal(call.args[call.args.indexOf('--sandbox') + 1], 'read-only');
    assert.ok(call.args.includes('--skip-git-repo-check'));
    assert.equal(call.args.includes('resume'), false);
    assert.equal(call.soulPath, path.join(repository, '.scaffold/skills/init-writing-agent/SOUL.md'));
    assert.equal(fs.existsSync(path.dirname(call.output)), false, 'intermediate results must be cleaned up');
  }
  const transferredDraft = calls[1].input.match(/<first-draft>\n([\s\S]*?)\n<\/first-draft>/)[1];
  assert.equal(JSON.parse(transferredDraft), draft);
  assert.ok(calls[1].input.includes('Please write a spoken English answer'));
  assert.ok(calls[1].input.includes('Review the draft in light of its communicative intent'));
  assert.ok(calls[1].input.includes('If the draft already works, leave it unchanged.'));
  assert.match(result.stderr, /writer diagnostic/);
  assert.match(result.stderr, /reviewer diagnostic/);
});

test('invalid input prevents all model execution', (t) => {
  const f = fixture(t);
  for (const input of ['{', { ...context, sourceFacts: '' }]) {
    const result = invoke(workflow, f, input);
    assert.notEqual(result.status, 0);
    assert.equal(result.stdout, '');
    assert.match(result.stderr, /JSON|sourceFacts/);
    assert.equal(f.calls().length, 0);
  }
});

for (const stage of ['writer', 'reviewer']) {
  test(`${stage} failure propagates without retry or successful draft fallback`, (t) => {
    const f = fixture(t);
    const result = invoke(workflow, f, context, { INTERVIEW_TEST_FAIL: stage });
    assert.equal(result.status, 29, result.stderr);
    assert.equal(result.stdout, '');
    assert.match(result.stderr, new RegExp(stage, 'i'));
    assert.equal(f.calls().length, stage === 'writer' ? 1 : 2);
    for (const call of f.calls()) {
      assert.equal(fs.existsSync(path.dirname(call.output)), false);
    }
  });
  for (const outcome of ['EMPTY', 'MISSING']) {
    test(`${stage} ${outcome.toLowerCase()} output stops with a visible failure`, (t) => {
      const f = fixture(t);
      const result = invoke(workflow, f, context, { [`INTERVIEW_TEST_${outcome}`]: stage });
      assert.notEqual(result.status, 0);
      assert.equal(result.stdout, '');
      assert.match(result.stderr, /empty|missing|output/i);
      assert.equal(f.calls().length, stage === 'writer' ? 1 : 2);
      for (const call of f.calls()) {
        assert.equal(fs.existsSync(path.dirname(call.output)), false);
      }
    });
  }
}

test('missing instruction resources fail before either model starts', (t) => {
  const f = fixture(t);
  assert.ok(fs.existsSync(workflow), 'interview workflow is not implemented');
  const harness = path.join(f.root, '.scaffold/skills');
  fs.mkdirSync(harness, { recursive: true });
  fs.cpSync(path.join(repository, '.scaffold/skills/init-writing-agent'), path.join(harness, 'init-writing-agent'), { recursive: true });
  const local = path.join(harness, 'write-interview-answer');
  fs.cpSync(workflow, local, { recursive: true });
  fs.unlinkSync(path.join(local, 'prompts/revision.md'));
  const result = invoke(local, f);
  assert.notEqual(result.status, 0);
  assert.equal(result.stdout, '');
  assert.match(result.stderr, /revision\.md/);
  assert.equal(f.calls().length, 0);
});

test('unstructured reviewer output is not published as a successful final answer', (t) => {
  const f = fixture(t);
  const result = invoke(workflow, f, context, { INTERVIEW_TEST_FINAL: 'An answer without the requested sections.' });
  assert.notEqual(result.status, 0);
  assert.equal(result.stdout, '');
  assert.match(result.stderr, /section|Narrative issues|Revised spoken answer/);
});

test('interruption terminates the active stage and cleans intermediate results', async (t) => {
  const f = fixture(t);
  assert.ok(fs.existsSync(runner), 'interview workflow runner is not implemented');
  const child = spawn('/bin/bash', [path.join(workflow, 'scripts/invoke.sh')], {
    cwd: f.root, env: { ...f.env, INTERVIEW_TEST_WAIT: 'writer' }, stdio: ['pipe', 'pipe', 'pipe'],
  });
  t.after(() => { if (child.exitCode === null) { child.kill('SIGKILL'); } });
  let output = '';
  child.stdout.on('data', (chunk) => { output += chunk; });
  child.stderr.resume();
  child.stdin.end(JSON.stringify(context));
  const closed = new Promise((resolve, reject) => {
    child.once('error', reject);
    child.once('close', (code, signal) => resolve({ code, signal }));
  });
  for (let attempt = 0; attempt < 100 && f.calls().length === 0; attempt++) {
    await delay(30);
  }
  assert.equal(f.calls().length, 1);
  child.kill('SIGTERM');
  const result = await Promise.race([closed, delay(5000).then(() => { throw new Error('runner did not stop after interruption'); })]);
  assert.equal(result.code, 143);
  assert.equal(output, '');
  assert.equal(f.calls().length, 1);
  assert.equal(fs.existsSync(path.dirname(f.calls()[0].output)), false);
});

test('initialized projects discover public workflow and use their local instruction resources', (t) => {
  const f = fixture(t);
  const target = path.join(f.root, 'project with spaces');
  const init = spawnSync(process.execPath, [path.join(repository, 'bin/scaffold.js'), 'init', target], { encoding: 'utf8' });
  assert.equal(init.status, 0, init.stderr);
  const local = path.join(target, '.scaffold/skills/write-interview-answer');
  assert.ok(fs.existsSync(path.join(local, 'scripts/run.cjs')), 'initialization must include interview workflow');
  for (const host of ['.agents', '.claude']) {
    assert.equal(fs.realpathSync(path.join(target, host, 'skills/write-interview-answer')), local);
    assert.equal(fs.existsSync(path.join(target, host, 'skills/draft-interview-answer')), false);
  }
  const result = invoke(local, f);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout, finalAnswer);
  assert.equal(f.calls()[0].soulPath, path.join(target, '.scaffold/skills/init-writing-agent/SOUL.md'));
  assert.ok(f.calls()[1].input.includes(path.join(local, 'skills/revise-interview-answer/SKILL.md')));
});

const limits = '## Material limitations\nNo measurements were supplied.\n';
const invalidRevisions = [
  '## Revised spoken answer\nAnswer.\n## Narrative issues\nNone.\n',
  finalAnswer + '## Material limitations\n  \n',
  finalAnswer + limits + limits,
  finalAnswer + limits + '##\nUnexpected.\n',
  '```markdown\n' + finalAnswer + '```\n',
  '~~~\n' + finalAnswer + '~~~\n',
  finalAnswer + '## Material limitations, if any\nNone.\n',
  finalAnswer.replace(draft, '  \n') + limits,
  finalAnswer + '## Narrative issues\nExtra.\n',
];

test('the revision prompt and validator agree on the ordered optional final section', () => {
  const { validateFinal } = require(runner);
  for (const output of invalidRevisions) {
    assert.throws(() => validateFinal(output), /section/);
  }
  const nested = finalAnswer.replace('No material', '````md\n```\n## Revised spoken answer\n````\nNo material');
  for (const output of [finalAnswer, finalAnswer + limits, nested.replaceAll('\n', '\r\n')]) {
    assert.equal(validateFinal(output), output);
  }
  const prompt = fs.readFileSync(path.join(workflow, 'prompts/revision.md'), 'utf8');
  assert.deepEqual(prompt.match(/^## .+$/gm), ['## Narrative issues', '## Revised spoken answer', '## Material limitations']);
});

test('invalid revisions fail before stdout delivery through the Bash entry', (t) => {
  for (const output of invalidRevisions) {
    const f = fixture(t);
    const result = invoke(workflow, f, context, { INTERVIEW_TEST_FINAL: output });
    assert.equal(result.status, 1, output);
    assert.equal(result.stdout, '');
    assert.match(result.stderr, /section/);
    assert.equal(f.calls().length, 2);
  }
  const valid = invoke(workflow, fixture(t), context, { INTERVIEW_TEST_FINAL: finalAnswer + limits });
  assert.equal(valid.status, 0, valid.stderr);
  assert.equal(valid.stdout, finalAnswer + limits);
});
