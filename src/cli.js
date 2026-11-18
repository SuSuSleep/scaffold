'use strict';

const fs = require('node:fs');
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

function decideHostIntegration(filename, proposed) {
  if (!process.stdin.isTTY || !process.stdout.isTTY) return 'leave';
  const readAnswer = () => {
    const buffer = Buffer.alloc(1024);
    const bytes = fs.readSync(0, buffer, 0, buffer.length, null);
    return buffer.subarray(0, bytes).toString('utf8').trim().toLowerCase();
  };
  process.stdout.write(`\n${filename} is host-owned and has no Scaffold block.\n[a]dd Scaffold instruction, [l]eave unchanged, or [s]how proposed change: `);
  let answer = readAnswer();
  if (answer === 's' || answer === 'show') {
    process.stdout.write(`\n${proposed}\nChoose [a]dd or [l]eave unchanged: `);
    answer = readAnswer();
  }
  return answer === 'a' || answer === 'add' ? 'add' : 'leave';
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
  const result = command === 'init' ? initProject(options)
    : command === 'status' ? inspectProject(options)
      : diffProject(directory, options.packageRoot);

  for (const line of result.lines) output.log(line);
  return result.ok ? 0 : 1;
}

module.exports = { HELP, run };
