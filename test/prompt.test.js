'use strict';

const assert = require('node:assert/strict');
const { PassThrough } = require('node:stream');
const test = require('node:test');
const { decideHostIntegration } = require('../src/cli');

function terminal(t) {
  const input = new PassThrough();
  const output = new PassThrough();
  input.isTTY = output.isTTY = true;
  let transcript = '';
  output.on('data', (chunk) => { transcript += chunk; });
  t.after(() => { input.destroy(); output.destroy(); });
  return { input, output, transcript: () => transcript };
}

for (const [answer, expected] of [['a', 'add'], [' ADD ', 'add'], ['l', 'leave'], ['invalid', 'leave']]) {
  test(`host prompt waits for input and handles ${JSON.stringify(answer)}`, async (t) => {
    const streams = terminal(t);
    let settled = false;
    const decision = decideHostIntegration('AGENTS.md', 'proposed block', streams);
    decision.finally(() => { settled = true; });
    await new Promise(setImmediate);
    assert.equal(settled, false);
    assert.match(streams.transcript(), /AGENTS.md is host-owned/);
    streams.input.write(`${answer}\n`);
    assert.equal(await decision, expected);
    assert.equal(streams.input.listenerCount('data'), 0);
  });
}

for (const answer of ['a', 'l']) {
  test(`host prompt previews the change before ${answer}`, async (t) => {
    const streams = terminal(t);
    const decision = decideHostIntegration('CLAUDE.md', 'proposed block', streams);
    streams.input.write('show\n');
    await new Promise(setImmediate);
    assert.match(streams.transcript(), /proposed block\nChoose/);
    streams.input.write(`${answer}\n`);
    assert.equal(await decision, answer === 'a' ? 'add' : 'leave');
  });
}

test('host prompt preserves queued preview and confirmation lines', async (t) => {
  const streams = terminal(t);
  const decision = decideHostIntegration('AGENTS.md', 'proposed block', streams);
  streams.input.write('s\na\n');
  assert.equal(await decision, 'add');
});

test('host prompt leaves existing instructions unchanged on EOF', async (t) => {
  const streams = terminal(t);
  const decision = decideHostIntegration('AGENTS.md', 'proposed block', streams);
  streams.input.end();
  assert.equal(await decision, 'leave');
});

test('host prompt skips non-interactive input or output', async (t) => {
  for (const stream of ['input', 'output']) {
    const streams = terminal(t);
    streams[stream].isTTY = false;
    assert.equal(await decideHostIntegration('AGENTS.md', 'proposed block', streams), 'leave');
    assert.equal(streams.transcript(), '');
  }
});

test('host prompt skips input that already ended before another host file', async (t) => {
  const streams = terminal(t);
  const first = decideHostIntegration('AGENTS.md', 'proposed block', streams);
  streams.input.end();
  assert.equal(await first, 'leave');
  assert.equal(await decideHostIntegration('CLAUDE.md', 'proposed block', streams), 'leave');
  assert.doesNotMatch(streams.transcript(), /CLAUDE.md/);
});
