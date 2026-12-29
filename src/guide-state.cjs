'use strict';

const START = '<!-- scaffold:state:start -->';
const END = '<!-- scaffold:state:end -->';

function conflict(reason) {
  throw new Error(`Scaffold project state conflict in agent-guide.md (${reason}). Preserve local guidance and resolve the final state section before retrying.`);
}

// Use original string offsets so replacing a section never reformats local guidance.
function parseGuide(text) {
  const markers = [];
  let fence;
  for (const { 0: line, index } of text.matchAll(/^.*$/gm)) {
    if (fence) {
      if (fence.test(line)) {
        fence = undefined;
      }
      continue;
    }
    const opening = line.match(/^ {0,3}(`{3,}(?!.*`)|~{3,})/);
    if (opening) {
      const run = opening[1];
      fence = new RegExp(`^ {0,3}${run[0]}{${run.length},}[ \\t]*$`);
    } else if (/^ {0,3}<!-- scaffold:state:(?:start|end) -->[ \t]*$/.test(line)) {
      markers.push({ index: index + line.indexOf('<'), marker: line.trim() });
    }
  }
  if (fence) {
    conflict('unclosed code fence');
  }
  if (!markers.length) {
    return { prefix: text, suffix: '', state: null };
  }
  const [start, end] = markers;
  if (markers.length !== 2 || start.marker !== START || end.marker !== END) {
    conflict('expected one marker pair');
  }
  const suffix = text.slice(end.index + END.length);
  if (suffix.trim()) {
    conflict('content after the state section');
  }

  const lines = text.slice(start.index, end.index).split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  if (lines[1] !== '## Scaffold Project State') {
    conflict('missing section heading');
  }
  const fields = new Map();
  for (const line of lines.slice(2)) {
    const field = line.match(/^(Initialization|Last Reviewed Scaffold Version|Installed At|Last Updated):(.*)$/);
    if (!field || fields.has(field[1])) {
      conflict('unexpected content or duplicate field');
    }
    fields.set(field[1], field[2].trim());
  }
  return {
    prefix: text.slice(0, start.index),
    suffix,
    state: {
      complete: fields.get('Initialization') === 'complete' && Boolean(fields.get('Installed At')),
      lastReviewedVersion: fields.get('Last Reviewed Scaffold Version'),
      installedAt: fields.get('Installed At'),
      updatedAt: fields.get('Last Updated'),
    },
  };
}

module.exports = { parseGuide };
