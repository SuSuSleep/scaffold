'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const test = require('node:test');

const repository = path.resolve(__dirname, '..');
const tools = process.env.SCAFFOLD_LINT_TEST_TOOLS;
const ruff = process.env.SCAFFOLD_RUFF;

function run(command, args, cwd) {
  const result = spawnSync(command, args, { cwd, encoding: 'utf8' });
  assert.ifError(result.error);
  return result;
}

function fixture(t, beforeInit = () => {}) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'scaffold-lint-test-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  beforeInit(directory);
  const result = run(process.execPath, [path.join(repository, 'bin/scaffold.js'), 'init', directory], directory);
  assert.equal(result.status, 0, result.stderr);
  return directory;
}

function select(directory, language, config) {
  const rule = path.join(directory, `.scaffold/rules/coding/lint-${language}.md`);
  const content = fs.readFileSync(rule, 'utf8');
  assert.match(content, /^- Configuration source: `[^`]+`\./m);
  fs.writeFileSync(rule, content.replace(/^- Configuration source: `[^`]+`\./m, `- Configuration source: \`${config}\`.`));
}

test('CLI materialization preserves explicit sources and local presets while supplying active defaults', (t) => {
  const localRule = '# coding.lint-javascript-typescript\n\n## Applies When\n\n- JS changes\n\n## Guidance\n\n- Configuration source: `config/team.mjs`.\n';
  const directory = fixture(t, (root) => {
    const rules = path.join(root, '.scaffold/rules/coding');
    const configs = path.join(root, '.scaffold/skills/lint-code/configs');
    fs.mkdirSync(rules, { recursive: true });
    fs.mkdirSync(configs, { recursive: true });
    fs.writeFileSync(path.join(rules, 'lint-javascript-typescript.md'), localRule);
    fs.writeFileSync(path.join(configs, 'eslint.config.mjs'), '// project-owned preset\n');
  });
  assert.equal(fs.readFileSync(path.join(directory, '.scaffold/rules/coding/lint-javascript-typescript.md'), 'utf8'), localRule);
  assert.equal(fs.readFileSync(path.join(directory, '.scaffold/skills/lint-code/configs/eslint.config.mjs'), 'utf8'), '// project-owned preset\n');
  assert.match(fs.readFileSync(path.join(directory, '.scaffold/rules/coding/lint-python.md'), 'utf8'), /Configuration source: `\.scaffold\/skills\/lint-code\/configs\/ruff\.toml`/);
  assert.ok(fs.existsSync(path.join(directory, '.scaffold/skills/lint-code/configs/ruff.toml')));
  assert.ok(fs.existsSync(path.join(directory, '.scaffold/skills/lint-code/SKILL.md')));
  assert.equal(fs.existsSync(path.join(directory, '.agents/skills/lint-code')), false);
  const status = run(process.execPath, [path.join(repository, 'bin/scaffold.js'), 'status', directory], directory);
  assert.equal(status.status, 0, status.stderr);
  assert.match(status.stdout, /Rule: coding\.lint-javascript-typescript/);
  assert.doesNotMatch(status.stdout, /Duplicate project Project Rule identity/);
  const diff = run(process.execPath, [path.join(repository, 'bin/scaffold.js'), 'diff', directory], directory);
  assert.match(diff.stdout, /changed: skills\/lint-code\/configs\/eslint\.config\.mjs/);
  assert.match(diff.stdout, /changed: rules\/coding\/lint-javascript-typescript\.md/);
});

test('CLI init leaves existing configuration adoption to the initialize-project Skill', (t) => {
  const eslint = 'export default [{ rules: { "no-debugger": "off" } }];\n';
  const python = '[tool.ruff.lint]\nselect = ["F"]\n';
  const directory = fixture(t, (root) => {
    fs.writeFileSync(path.join(root, 'eslint.config.mjs'), eslint);
    fs.mkdirSync(path.join(root, 'backend'));
    fs.writeFileSync(path.join(root, 'backend/pyproject.toml'), python);
  });
  assert.equal(fs.readFileSync(path.join(directory, 'eslint.config.mjs'), 'utf8'), eslint);
  assert.equal(fs.readFileSync(path.join(directory, 'backend/pyproject.toml'), 'utf8'), python);
  for (const [language, config] of [['javascript-typescript', 'eslint.config.mjs'], ['python', 'ruff.toml']]) {
    const rule = fs.readFileSync(path.join(directory, `.scaffold/rules/coding/lint-${language}.md`), 'utf8');
    assert.ok(rule.includes(`- Configuration source: \`.scaffold/skills/lint-code/configs/${config}\`.`));
    assert.equal(rule.includes('unselected'), false);
  }
});

test('real ESLint checks and repairs JS/TS using the explicit preset instead of discoverable config', {
  skip: !tools && 'Set SCAFFOLD_LINT_TEST_TOOLS to a directory containing the documented node_modules toolchain',
}, (t) => {
  const directory = fixture(t);
  fs.symlinkSync(path.join(path.resolve(tools), 'node_modules'), path.join(directory, 'node_modules'), process.platform === 'win32' ? 'junction' : 'dir');
  const cli = path.join(directory, 'node_modules/eslint/bin/eslint.js');
  const config = '.scaffold/skills/lint-code/configs/eslint.config.mjs';
  select(directory, 'javascript-typescript', config);
  // A competing discoverable config must not replace or merge into the selection.
  fs.writeFileSync(path.join(directory, 'eslint.config.mjs'), 'export default [{ rules: { "no-debugger": "off" } }];\n');
  const jsFile = path.join(directory, 'sample with spaces.mjs');
  const tsFile = path.join(directory, 'sample.ts');
  fs.writeFileSync(jsFile, 'export function choose(value) {\n  let fallback = 1;\n  if (typeof value == "number") return fallback;\n  debugger;\n  return value;\n}\n');
  fs.writeFileSync(tsFile, 'export function read(value: any): number {\n  let count: number = 1;\n  if (value) return count;\n  return 0;\n}\n');
  const files = ['sample with spaces.mjs', 'sample.ts'];
  const args = [cli, '--no-config-lookup', '--config', config, '--no-cache', '--max-warnings', '0'];
  const check = () => run(process.execPath, [...args, '--', ...files], directory);
  const initial = check();
  assert.equal(initial.status, 1, initial.stderr);
  assert.match(initial.stdout, /no-debugger/);
  assert.match(initial.stdout, /@typescript-eslint\/no-explicit-any/);
  assert.match(initial.stdout, /prefer-const/);
  const fixed = run(process.execPath, [...args, '--fix', '--', ...files], directory);
  assert.equal(fixed.status, 1, fixed.stderr); // Manual repairs remain necessary.
  assert.match(fs.readFileSync(jsFile, 'utf8'), /const fallback/);
  assert.match(fs.readFileSync(tsFile, 'utf8'), /const count/);
  fs.writeFileSync(jsFile, fs.readFileSync(jsFile, 'utf8').replace('  debugger;\n', ''));
  fs.writeFileSync(tsFile, fs.readFileSync(tsFile, 'utf8').replace('value: any', 'value: unknown'));
  const before = files.map((file) => fs.readFileSync(path.join(directory, file), 'utf8'));
  const final = check();
  assert.equal(final.status, 0, final.stdout + final.stderr);
  assert.deepEqual(files.map((file) => fs.readFileSync(path.join(directory, file), 'utf8')), before);
  // Explicitly selecting the project config must not bring preset rules back in.
  fs.writeFileSync(jsFile, 'debugger;\n');
  const custom = run(process.execPath, [cli, '--no-config-lookup', '--config', 'eslint.config.mjs', '--', files[0]], directory);
  assert.equal(custom.status, 0, custom.stdout + custom.stderr);
  const missing = run(process.execPath, [cli, '--no-config-lookup', '--config', 'missing.mjs', '--', files[0]], directory);
  assert.equal(missing.status, 2);
  // Import failure is a configuration failure, not a pass or a reason to fall back.
  fs.writeFileSync(path.join(directory, 'broken.mjs'), 'import "scaffold-test-nonexistent-plugin";\nexport default [];\n');
  assert.equal(run(process.execPath, [cli, '--config', 'broken.mjs', '--', files[0]], directory).status, 2);
});

test('real Ruff checks, safe fixes, coverage and non-mutating verification honor the explicit source', {
  skip: !ruff && 'Set SCAFFOLD_RUFF to the Ruff executable',
}, (t) => {
  const directory = fixture(t);
  const config = '.scaffold/skills/lint-code/configs/ruff.toml';
  select(directory, 'python', config);
  fs.writeFileSync(path.join(directory, 'ruff.toml'), '[lint]\nignore = ["F401", "F821"]\n');
  const file = path.join(directory, 'sample with spaces.py');
  fs.writeFileSync(file, 'import os\n\ndef answer():\n    return missing_name\n');
  const args = ['check', '--config', config, '--no-cache', '--force-exclude'];
  const files = ['sample with spaces.py'];
  const check = () => run(ruff, [...args, '--no-fix', '--no-fix-only', '--', ...files], directory);
  const coverage = run(ruff, [...args, '--show-files', '--', ...files], directory);
  assert.equal(coverage.status, 0, coverage.stderr);
  assert.ok(coverage.stdout.includes(files[0]));
  const initial = check();
  assert.equal(initial.status, 1, initial.stderr);
  assert.match(initial.stdout, /F401/);
  assert.match(initial.stdout, /F821/);
  const fixed = run(ruff, [...args, '--fix', '--no-fix-only', '--no-unsafe-fixes', '--', ...files], directory);
  assert.equal(fixed.status, 1, fixed.stderr);
  assert.doesNotMatch(fs.readFileSync(file, 'utf8'), /import os/);
  fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace('missing_name', '42'));
  const before = fs.readFileSync(file, 'utf8');
  const final = check();
  assert.equal(final.status, 0, final.stdout + final.stderr);
  assert.equal(fs.readFileSync(file, 'utf8'), before);
  fs.writeFileSync(file, 'import os\n');
  assert.equal(run(ruff, ['check', '--config', 'ruff.toml', '--no-fix', '--', ...files], directory).status, 0);
  assert.equal(run(ruff, ['check', '--config', 'missing.toml', '--', ...files], directory).status, 2);
  fs.writeFileSync(path.join(directory, 'broken.toml'), '[lint]\nselect = ["NOT_A_RULE"]\n');
  assert.equal(run(ruff, ['check', '--config', 'broken.toml', '--', ...files], directory).status, 2);
  // A selected config can enable fixes globally; final check flags must still prevent writes.
  fs.writeFileSync(path.join(directory, 'fixing.toml'), 'fix = true\nfix-only = true\n[lint]\nselect = ["F401"]\n');
  assert.equal(run(ruff, ['check', '--config', 'fixing.toml', '--no-fix', '--no-fix-only', '--', ...files], directory).status, 1);
  assert.equal(fs.readFileSync(file, 'utf8'), 'import os\n');
  fs.writeFileSync(path.join(directory, 'excluded.toml'), 'exclude = ["sample with spaces.py"]\n');
  const excluded = run(ruff, ['check', '--config', 'excluded.toml', '--force-exclude', '--show-files', '--', ...files], directory);
  assert.equal(excluded.status, 0, excluded.stderr);
  assert.equal(excluded.stdout.trim(), '');
});
