'use strict';

const readline = require('node:readline');
const path = require('node:path');
const { initProject, inspectProject, diffProject } = require('./project');
const packageInfo = require('../package.json');

const HELP = `Scaffold ${packageInfo.version}

Usage:
  scaffold init [directory]     Initialize Scaffold in a repository
  scaffold status [directory]   Inspect effective artifacts and update-review state
  scaffold diff [directory]     Compare local Harness artifacts and inspect agent skill links

Scaffold materializes active Harness guidance in .scaffold/. The installed package
is only an initialization and update candidate bundle. Use adopt-harness-update to
review changes and record completion in the project-local agent guide.`;

async function decideHostIntegration(filename, proposed, { input = process.stdin, output = process.stdout } = {}) {
  if (!input.isTTY || !output.isTTY || input.readableEnded || input.destroyed) return 'leave';
  const reader = readline.createInterface({ input, terminal: false });
  const answers = reader[Symbol.asyncIterator]();
  const readAnswer = async (prompt) => {
    output.write(prompt);
    const { value, done } = await answers.next();
    return done ? '' : value.trim().toLowerCase();
  };
  try {
    let answer = await readAnswer(`\n${filename} is host-owned and has no Scaffold block.\n[a]dd Scaffold instruction, [l]eave unchanged, or [s]how proposed change: `);
    if (answer === 's' || answer === 'show') {
      answer = await readAnswer(`\n${proposed}\nChoose [a]dd or [l]eave unchanged: `);
    }
    return answer === 'a' || answer === 'add' ? 'add' : 'leave';
  } finally {
    reader.close();
  }
}

async function run(args, { cwd = process.cwd(), output = console } = {}) {
  const [command, ...rest] = args;
  if (!command || command === '--help' || command === '-h') {
    output.log(HELP);
    return 0;
  }
  if (command === '--version' || command === '-v') {
    output.log(packageInfo.version);
    return 0;
  }
  if (!['init', 'status', 'diff'].includes(command)) {
    output.error(`Unknown command: ${command}`);
    output.error('Run "scaffold --help" for usage.');
    return 1;
  }
  const directoryArgument = rest[0];
  if (rest.length > 1 || directoryArgument?.startsWith('-')) {
    output.error(`${command} accepts at most one directory path.`);
    return 1;
  }

  const directory = path.resolve(cwd, directoryArgument || '.');
  const options = { directory, version: packageInfo.version, packageRoot: path.resolve(__dirname, '..'), decideHostIntegration };
  const result = command === 'init' ? await initProject(options)
    : command === 'status' ? inspectProject(options)
      : diffProject(directory, options.packageRoot);

  for (const line of result.lines) output.log(line);
  return result.ok ? 0 : 1;
}

module.exports = { HELP, run, decideHostIntegration };
