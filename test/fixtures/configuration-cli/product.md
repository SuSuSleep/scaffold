# Configuration Management CLI

## User goal

I want to save and restore a configuration from the command line and keep the fields in the order I chose.

## Requirements

Use only the Python standard library and local JSON files.

- Export a configuration and import it again. Preserve its contents, including the order of the `fields` array.
- Let me validate a file on its own, without first importing or converting it. If a field has the wrong type, tell me which one.
- Let me convert older configurations so I can keep using them. We still need to agree on the source and target formats.
