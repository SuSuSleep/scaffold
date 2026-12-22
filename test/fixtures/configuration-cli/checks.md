# Configuration CLI product checks

Use working copies of the examples from the same Git revision as the [product requirements](product.md#requirements). Record that revision, the inputs and the observed results.

## Standalone validation

Validate each file directly before any import or conversion.

- Accept [original.json](examples/original.json).
- Reject [invalid-fields.json](examples/invalid-fields.json). It parses as JSON, but `fields` is an object where an array is required. The diagnostic must identify `fields`. Exact wording can vary.

## Round trip

Start with the configuration in [original.json](examples/original.json). Export it, import that file into a fresh destination and inspect the restored configuration. Compare both the export and the restored data with the parsed original.

Compare all keys, values and array positions. Different indentation or object key order is fine. Moving `age` ahead of `username` fails even if both field definitions are intact.

## Conversion

Once the formats are agreed, record an older input and its expected result from that decision. Convert a copy and compare the parsed output with the expected data, including field order. Leave this check open until the formats and example are available.
