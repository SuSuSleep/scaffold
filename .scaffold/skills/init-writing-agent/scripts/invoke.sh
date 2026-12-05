#!/usr/bin/env bash
set -euo pipefail

if ! command -v codex >/dev/null 2>&1; then
  printf '%s\n' 'Writing Agent: Codex CLI is required on PATH.' >&2
  exit 127
fi
if ! command -v node >/dev/null 2>&1; then
  printf '%s\n' 'Writing Agent: Node.js 20 or later is required on PATH.' >&2
  exit 127
fi

SKILL_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd -P)"
SOUL_PATH="$SKILL_DIR/SOUL.md"
if [[ ! -f "$SOUL_PATH" || ! -r "$SOUL_PATH" || ! -s "$SOUL_PATH" ]]; then
  printf 'Writing Agent: required SOUL.md is missing, unreadable, or empty: %s\n' "$SOUL_PATH" >&2
  exit 1
fi

# JSON string encoding is also valid for this TOML basic-string value.
SOUL_VALUE="$(node -e 'process.stdout.write(JSON.stringify(process.argv[1]))' "$SOUL_PATH")"
METHOD_PATHS='(none installed)'
if [[ -d "$SKILL_DIR/skills" ]]; then
  METHOD_PATHS="$(node -e '
    const fs = require("node:fs");
    const path = require("node:path");
    const root = process.argv[1];
    const files = fs.readdirSync(root, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => path.join(root, entry.name, "SKILL.md"))
      .filter((file) => fs.existsSync(file) && fs.statSync(file).isFile())
      .sort();
    process.stdout.write(files.length ? files.map((file) => "- " + file).join("\n") : "(none installed)");
  ' "$SKILL_DIR/skills")"
fi
printf -v BOOTSTRAP '%s\n' \
  'You are the already launched Writing Agent. Perform the delegated writing task supplied in the stdin block; you do not inherit the main conversation.' \
  "Your extension root is: $SKILL_DIR" \
  'Available internal writing method files follow. Before writing, read their names and descriptions, choose applicable methods yourself, and read the selected full instructions. Do not select a method based only on its filename.' \
  "$METHOD_PATHS" \
  'Optional task instructions and templates are in prompts/ under that root; read only those relevant to the task. Missing optional directories are normal: use your writing ability under your basic instructions.' \
  'Read supplied source material and relevant project knowledge as needed. Preserve facts and follow the task language and format. Ask for material missing information instead of inventing it.' \
  'Execute the task here; do not invoke init-writing-agent again. Return the requested writing, or explain what information prevents completion.'

exec codex exec "$@" -c "model_instructions_file=$SOUL_VALUE" "$BOOTSTRAP"
