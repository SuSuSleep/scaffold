'use strict';

const fs = require('node:fs');
const path = require('node:path');

const { parseGuide } = require('./guide-state.cjs');

const WORKFLOW_FILES = ['SKILL.md', 'agents/openai.yaml'];
const GUIDE_INSTRUCTION = 'Read `.scaffold/agent-guide.md` before meaningful project work.';
const AGENT_FILES = ['AGENTS.md', 'CLAUDE.md'];
const AGENT_SKILL_DIRECTORIES = ['.agents/skills', '.claude/skills'];
const MANAGED_BLOCK = /<!-- scaffold:start -->[\s\S]*?<!-- scaffold:end -->/;
const HARNESS_FILES = ['agent-guide.md', 'knowledge-model.md', 'knowledge-schema.md'];
const HARNESS_DIRECTORIES = ['rules', 'templates', 'skills'];

function isFile(file) {
  return fs.existsSync(file) && fs.statSync(file).isFile();
}

function isDirectory(directory) {
  return fs.existsSync(directory) && fs.statSync(directory).isDirectory();
}

function scaffoldDirectory(directory) {
  return path.join(directory, '.scaffold');
}

function guidePath(directory) {
  return path.join(scaffoldDirectory(directory), 'agent-guide.md');
}

function timestamp() {
  return new Date().toISOString();
}

function projectState({ lastReviewedVersion, installedAt }) {
  const lines = [
    '<!-- scaffold:state:start -->',
    '## Scaffold Project State',
    '',
    'Initialization: complete',
    `Last Reviewed Scaffold Version: ${lastReviewedVersion}`,
    `Installed At: ${installedAt}`,
    `Last Updated: ${installedAt}`,
    '<!-- scaffold:state:end -->',
  ];
  return lines.join('\n');
}

function agentInstruction() {
  return `# Scaffold Project Instructions

<!-- scaffold:start -->
${GUIDE_INSTRUCTION}
<!-- scaffold:end -->
`;
}

function agentIntegration(file) {
  const block = isFile(file) && fs.readFileSync(file, 'utf8').match(MANAGED_BLOCK)?.[0];
  if (!block) {
    return 'integration required';
  }
  return block.split(/\r?\n/).some((line) => line.trim() === GUIDE_INSTRUCTION)
    ? 'configured' : 'integration required (managed block present, guide instruction missing or changed)';
}

function readProjectState(directory) {
  const file = guidePath(directory);
  return isFile(file) ? parseGuide(fs.readFileSync(file, 'utf8')).state : null;
}

function isWorkflow(directory) {
  return WORKFLOW_FILES.every((name) => isFile(path.join(directory, name)));
}

function workflowSkillNames(skillsRoot) {
  return directoryEntries(skillsRoot, (entry) => entry.isDirectory()
    && isWorkflow(path.join(skillsRoot, entry.name))).sort();
}

function entryAt(file) {
  try { return fs.lstatSync(file); } catch (error) {
    if (error.code === 'ENOENT' || error.code === 'ENOTDIR') { return null; }
    throw error;
  }
}

function copyMissing(source, destination, isGuide = false) {
  const sourceEntry = fs.statSync(source);
  const existing = entryAt(destination);
  if (existing && (existing.isSymbolicLink() || existing.isDirectory() !== sourceEntry.isDirectory()
      || (!existing.isDirectory() && !existing.isFile()))) {
    throw new Error(`Harness entry has an incompatible type; existing content preserved: ${destination}`);
  }
  if (sourceEntry.isDirectory()) {
    fs.mkdirSync(destination, { recursive: true });
    for (const name of fs.readdirSync(source)) {
      copyMissing(path.join(source, name), path.join(destination, name));
    }
  } else if (!existing) {
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    // Imported package state must never mark a partially initialized target complete.
    if (isGuide) {
      const { prefix } = parseGuide(fs.readFileSync(source, 'utf8'));
      fs.writeFileSync(destination, prefix, { flag: 'wx' });
    } else {
      fs.copyFileSync(source, destination, fs.constants.COPYFILE_EXCL);
    }
  }
  return !existing;
}

function materializeHarness(directory, packageRoot) {
  const root = scaffoldDirectory(directory);
  const source = scaffoldDirectory(packageRoot);
  const entries = [...HARNESS_FILES, ...HARNESS_DIRECTORIES];
  const created = entries.filter((name) => copyMissing(path.join(source, name), path.join(root, name), name === 'agent-guide.md'));
  return { created, preserved: entries.length - created.length };
}

function synchronizeAgentSkills(directory) {
  const skillsRoot = path.join(scaffoldDirectory(directory), 'skills');
  if (!fs.existsSync(skillsRoot)) { return { linked: [], conflicts: [] }; }
  const linked = [];
  const conflicts = [];
  for (const relativeDirectory of AGENT_SKILL_DIRECTORIES) {
    const agentSkillsRoot = path.join(directory, relativeDirectory);
    fs.mkdirSync(agentSkillsRoot, { recursive: true });
    for (const name of workflowSkillNames(skillsRoot)) {
      const destination = path.join(agentSkillsRoot, name);
      const target = path.relative(agentSkillsRoot, path.join(skillsRoot, name));
      const legacyTarget = path.relative(agentSkillsRoot, path.join(directory, 'skills', name));
      let existing = null;
      try {
        existing = fs.lstatSync(destination);
      } catch (error) {
        if (error.code !== 'ENOENT') { throw error; }
      }
      if (existing) {
        const existingTarget = existing.isSymbolicLink() ? fs.readlinkSync(destination) : null;
        if (existingTarget !== null && isDirectory(destination)
            && fs.realpathSync(destination) === fs.realpathSync(path.join(skillsRoot, name))) {
          linked.push(path.join(relativeDirectory, name));
        } else if (existingTarget === legacyTarget) {
          fs.unlinkSync(destination);
          fs.symlinkSync(target, destination, 'dir');
          linked.push(path.join(relativeDirectory, name));
        } else {
          conflicts.push(path.join(relativeDirectory, name));
        }
        continue;
      }
      fs.symlinkSync(target, destination, 'dir');
      linked.push(path.join(relativeDirectory, name));
    }
  }
  return { linked, conflicts };
}

async function initProject({ directory, version, packageRoot, decideHostIntegration }) {
  const root = scaffoldDirectory(directory);
  if (readProjectState(directory)?.complete) {
    return { ok: false, lines: [`Scaffold is already initialized in ${directory}.`, 'Use "scaffold status" to inspect it or adopt-harness-update to review changes.'] };
  }

  fs.mkdirSync(directory, { recursive: true });
  fs.mkdirSync(root, { recursive: true });
  const harness = materializeHarness(directory, packageRoot);
  const agentSkills = synchronizeAgentSkills(directory);
  const preserved = [];
  for (const filename of AGENT_FILES) {
    const destination = path.join(directory, filename);
    if (fs.existsSync(destination)) {
      const contents = fs.readFileSync(destination, 'utf8');
      if (MANAGED_BLOCK.test(contents)) {
        fs.writeFileSync(destination, contents.replace(MANAGED_BLOCK, agentInstruction().match(MANAGED_BLOCK)[0]), 'utf8');
      } else {
        const decision = await decideHostIntegration?.(filename, agentInstruction()) || 'leave';
        if (decision === 'add') {
          fs.writeFileSync(destination, `${contents}${contents.endsWith('\n') ? '\n' : '\n\n'}${agentInstruction()}`, 'utf8');
        } else {
          preserved.push(filename);
        }
      }
    } else {
      fs.writeFileSync(destination, agentInstruction(), 'utf8');
    }
  }
  const integration = preserved.length
    ? `Existing agent instructions preserved: ${preserved.join(', ')}. Add the Scaffold guidance to them manually.`
    : 'Created AGENTS.md and CLAUDE.md to direct coding agents to the Scaffold guide.';
  const issues = inspectAgentSkills(directory);
  const missing = missingHarnessStructure(directory);
  if (issues.length || missing.length) {
    return { ok: false, lines: [
      'Scaffold initialization is incomplete; existing content is preserved. Resolve the reported entries and retry scaffold init.',
      ...missing.map((name) => `Missing or incorrectly typed Harness entry: ${name}`),
      ...agentSkillLines(issues),
      integration,
    ] };
  }
  const guide = guidePath(directory);
  const { prefix, suffix, state } = parseGuide(fs.readFileSync(guide, 'utf8'));
  const separator = state || !prefix || /\n\r?\n$/.test(prefix) ? '' : prefix.endsWith('\n') ? '\n' : '\n\n';
  const contents = prefix + separator + projectState({ lastReviewedVersion: version, installedAt: timestamp() })
    + (state ? suffix : '\n');
  const temporary = `${guide}.${process.pid}.tmp`;
  try {
    fs.writeFileSync(temporary, contents, 'utf8');
    fs.renameSync(temporary, guide);
  } catch (error) {
    if (fs.existsSync(temporary)) { fs.unlinkSync(temporary); }
    throw error;
  }
  return { ok: true, lines: [
    `Initialized Scaffold in ${directory}.`,
    `Materialized ${harness.created.length} Harness artifact groups in .scaffold/; preserved ${harness.preserved} existing groups.`,
    `Linked ${agentSkills.linked.length} user-invoked skills for Codex and Claude Code.${agentSkills.conflicts.length ? ` Existing agent-skill entries preserved: ${agentSkills.conflicts.join(', ')}.` : ''}`,
    'All active Harness guidance is project-local; the installed package remains an initialization and update candidate bundle.',
    'Recorded initialization completion in .scaffold/agent-guide.md as the final step.',
    integration,
  ] };
}

function directoryEntries(root, predicate) {
  if (!isDirectory(root)) { return []; }
  return fs.readdirSync(root, { withFileTypes: true }).filter(predicate).map((entry) => entry.name);
}

function templateNames(root, relative = '') {
  const directory = path.join(root, relative);
  if (!isDirectory(directory)) { return []; }
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const name = path.join(relative, entry.name);
    if (entry.isDirectory()) { return templateNames(root, name); }
    return entry.isFile() && entry.name.endsWith('.md') ? [name] : [];
  });
}

function markdownFiles(root, relative = '') {
  const directory = path.join(root, relative);
  if (!isDirectory(directory)) { return []; }
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const name = path.join(relative, entry.name);
    if (entry.isDirectory()) { return markdownFiles(root, name); }
    return entry.isFile() && entry.name.endsWith('.md') ? [name] : [];
  });
}

function filesAt(root, relative = '') {
  const directory = path.join(root, relative);
  if (!isDirectory(directory)) { return []; }
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const name = path.join(relative, entry.name);
    if (entry.isDirectory()) { return filesAt(root, name); }
    return entry.isFile() ? [name] : [];
  });
}

function ruleIdentity(file) {
  const heading = fs.readFileSync(file, 'utf8').match(/^# ([a-z][a-z0-9-]*(?:\.[a-z][a-z0-9-]*)+)\s*$/m)?.[1];
  return heading || null;
}

function rulesAt(root) {
  return markdownFiles(root).map((name) => {
    const file = path.join(root, name);
    return { relative: name, path: file, identity: ruleIdentity(file) };
  });
}

function resolvedRules(directory) {
  const rules = rulesAt(path.join(scaffoldDirectory(directory), 'rules'));
  const invalid = rules.filter((rule) => !rule.identity);
  const duplicates = rules.reduce((duplicates, rule) => {
    if (!rule.identity) { return duplicates; }
    const matching = rules.filter((candidate) => candidate.identity === rule.identity);
    if (matching.length > 1 && !duplicates.some((entry) => entry.identity === rule.identity)) {
      duplicates.push({ identity: rule.identity, paths: matching.map((entry) => entry.path) });
    }
    return duplicates;
  }, []);
  return { rules, invalid, duplicates, legacy: path.join(scaffoldDirectory(directory), 'project-rules.md') };
}

function resolvedArtifacts(directory) {
  const localRoot = scaffoldDirectory(directory);
  const artifacts = [
    { label: 'Agent Guide:', name: 'agent-guide.md', path: path.join(localRoot, 'agent-guide.md') },
    { label: 'Knowledge Model:', name: 'knowledge-model.md', path: path.join(localRoot, 'knowledge-model.md') },
    { label: 'Knowledge Schema:', name: 'knowledge-schema.md', path: path.join(localRoot, 'knowledge-schema.md') },
  ];
  const addNamed = (label, type, predicate, filePath) => {
    const localBase = path.join(localRoot, type);
    const names = type === 'templates' ? templateNames(localBase) : directoryEntries(localBase, predicate);
    for (const name of names.sort()) {
      artifacts.push({
        label: `${label}: ${name.replace(/\.md$/, '')}`,
        name: `${type}/${name}`,
        path: path.join(localBase, filePath(name)),
      });
    }
  };
  addNamed('Skill', 'skills', (entry) => entry.isDirectory(), (name) => path.join(name, 'SKILL.md'));
  addNamed('Template', 'templates', (entry) => entry.isFile() && entry.name.endsWith('.md'), (name) => name);
  return artifacts.filter((artifact) => isFile(artifact.path)).map((artifact) => {
    const isSkill = artifact.name.startsWith('skills/');
    const isWorkflowSkill = isSkill && isWorkflow(path.dirname(artifact.path));
    return {
      ...artifact,
      label: isWorkflowSkill ? artifact.label.replace('Skill:', 'Workflow Skill:') : artifact.label,
      source: 'project',
    };
  });
}

function candidateFiles(packageRoot) {
  return projectArtifactFiles(packageRoot);
}

function projectArtifactFiles(directory) {
  const root = scaffoldDirectory(directory);
  const files = new Map();
  const add = (base, prefix = '') => filesAt(base).forEach((name) => files.set(path.join(prefix, name), path.join(base, name)));
  for (const name of HARNESS_FILES) {
    const file = path.join(root, name);
    if (isFile(file)) { files.set(name, file); }
  }
  add(path.join(root, 'rules'), 'rules');
  add(path.join(root, 'templates'), 'templates');
  add(path.join(root, 'skills'), 'skills');
  return files;
}

function missingHarnessStructure(directory) {
  const root = scaffoldDirectory(directory);
  return [
    ...HARNESS_FILES.filter((name) => !isFile(path.join(root, name))),
    ...HARNESS_DIRECTORIES.filter((name) => !isDirectory(path.join(root, name))).map((name) => `${name}/`),
  ];
}

function inspectAgentSkills(directory) {
  const skillsRoot = path.join(scaffoldDirectory(directory), 'skills');
  const expected = workflowSkillNames(skillsRoot);
  const issues = [];
  for (const skill of directoryEntries(skillsRoot, (entry) => entry.isDirectory())) {
    for (const name of WORKFLOW_FILES) {
      const file = path.join(skillsRoot, skill, name);
      if (entryAt(file) && !isFile(file)) {
        issues.push(`wrong-type: ${path.relative(directory, file)} (expected a file)`);
      }
    }
  }
  for (const host of AGENT_SKILL_DIRECTORIES) {
    const hostRoot = path.join(directory, host);
    if (entryAt(hostRoot) && !isDirectory(hostRoot)) {
      issues.push(`wrong-type: ${host} (expected a directory)`);
      continue;
    }
    for (const name of expected) {
      const destination = path.join(hostRoot, name);
      const relative = path.join(host, name);
      const entry = entryAt(destination);
      if (!entry) {
        issues.push(`missing: ${relative}`);
      } else if (!entry.isSymbolicLink()) {
        issues.push(`wrong-type: ${relative} (expected a symbolic link)`);
      } else if (!fs.existsSync(destination)) {
        issues.push(`broken: ${relative} -> ${fs.readlinkSync(destination)}`);
      } else if (!isDirectory(destination)
          || fs.realpathSync(destination) !== fs.realpathSync(path.join(skillsRoot, name))) {
        issues.push(`wrong-target: ${relative} -> ${fs.readlinkSync(destination)}`);
      }
    }
    if (!isDirectory(hostRoot)) { continue; }
    for (const name of fs.readdirSync(hostRoot)) {
      const destination = path.join(hostRoot, name);
      if (expected.includes(name) || !entryAt(destination)?.isSymbolicLink()) { continue; }
      const target = path.resolve(hostRoot, fs.readlinkSync(destination));
      const scaffoldRoots = [skillsRoot, path.join(directory, 'skills')];
      if (scaffoldRoots.some((root) => {
        const relative = path.relative(root, target);
        return relative && relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
      })) {
        issues.push(`stale: ${path.join(host, name)} -> ${fs.readlinkSync(destination)}`);
      }
    }
  }
  return issues;
}

function agentSkillLines(issues) {
  return [`Agent Skill Links: ${issues.length ? 'incomplete' : 'complete'}`, ...issues.map((issue) => `  ${issue}`)];
}

function diffProject(directory, packageRoot) {
  if (!isDirectory(scaffoldDirectory(directory))) {
    return { ok: false, lines: [`Scaffold is not initialized in ${directory}.`, 'Run "scaffold init" first.'] };
  }
  const project = projectArtifactFiles(directory);
  const candidate = candidateFiles(packageRoot);
  const names = new Set([...project.keys(), ...candidate.keys()]);
  const lines = [...names].sort().flatMap((name) => {
    if (!project.has(name)) { return [`added: ${name}`]; }
    if (!candidate.has(name)) { return [`package-removed: ${name}`]; }
    return fs.readFileSync(project.get(name), 'utf8') === fs.readFileSync(candidate.get(name), 'utf8') ? [] : [`changed: ${name}`];
  });
  return { ok: true, lines: [
    ...(lines.length ? lines : ['No Harness artifact differences.']),
    ...agentSkillLines(inspectAgentSkills(directory)),
  ] };
}

function inspectProject({ directory, version, packageRoot }) {
  if (!isDirectory(scaffoldDirectory(directory))) {
    return { ok: false, lines: [`Scaffold is not initialized in ${directory}.`, 'Run "scaffold init" first.'] };
  }
  const details = readProjectState(directory);
  const artifacts = resolvedArtifacts(directory);
  const ruleSet = resolvedRules(directory);
  const reviewRequired = details?.lastReviewedVersion !== version;
  const root = scaffoldDirectory(directory);
  const missingStructure = missingHarnessStructure(directory);
  const artifactLines = [
    ...artifacts.flatMap((artifact) => [artifact.label, `  source: ${artifact.source}`, `  path: ${artifact.path}`]),
    'Project Rules:',
    ...(ruleSet.rules.length ? ruleSet.rules.flatMap((rule) => [
      `  Rule: ${rule.identity}`,
      '    source: project',
      `    path: ${rule.path}`,
    ]) : ['  none discovered']),
  ];
  return { ok: true, lines: [
    `Scaffold project: ${directory}`,
    `Installed Scaffold Version: ${version}`,
    `Initialization Status: ${details?.complete ? 'complete' : 'incomplete or unrecorded'}`,
    `Project Harness Version: ${details?.lastReviewedVersion || 'unknown'}`,
    `Update Review Status: ${!details?.lastReviewedVersion ? 'unknown' : reviewRequired ? 'required' : 'current'}`,
    `Harness Structure: ${missingStructure.length ? 'incomplete' : 'complete'}`,
    ...(missingStructure.length ? [`Missing or incorrectly typed Harness entries: ${missingStructure.join(', ')}`] : []),
    `Package Candidate Root: ${packageRoot}`,
    ...artifactLines,
    'Agent Integration:',
    ...AGENT_FILES.map((filename) => `  ${filename}: ${agentIntegration(path.join(directory, filename))}`),
    ...agentSkillLines(inspectAgentSkills(directory)),
    `Active Harness Artifacts: ${[...projectArtifactFiles(directory).keys()].sort().join(', ') || 'none'}`,
    `Project-local Rules: ${ruleSet.rules.length ? ruleSet.rules.map((rule) => path.relative(scaffoldDirectory(directory), rule.path)).join(', ') : 'none'}`,
    ...(fs.existsSync(ruleSet.legacy) ? [`Legacy monolithic Project Rules require deliberate migration and are ignored: ${ruleSet.legacy}`] : []),
    ...ruleSet.invalid.map((rule) => `Invalid Project Rule identity (expected a dotted identity in the H1 heading): ${rule.path}`),
    ...ruleSet.duplicates.map((duplicate) => `Duplicate project Project Rule identity ${duplicate.identity}: ${duplicate.paths.join(', ')}`),
    ...(fs.existsSync(path.join(root, 'metadata.md')) ? ['Legacy .scaffold/metadata.md is not active lifecycle state; use adopt-harness-update for deliberate migration.'] : []),
    ...(reviewRequired ? ['Run "scaffold diff" and review the candidate changes with adopt-harness-update; its final step records completion in the local agent guide.'] : []),
  ] };
}

module.exports = { initProject, inspectProject, diffProject };
