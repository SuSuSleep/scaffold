# Trace obligations to evidence

Use the project's own concepts and locators. Keep the trace in the existing plan or working brief, with references to the sources, cases and results as they become available. No new knowledge section or fixed table is needed.

## Check each case before implementation

- Before selecting tests, read this guide and the complete applicable plan or Task Brief. Retrieve any omitted sections, linked cases and tables. Compare the cases with the accepted contract and affected paths, including valid edges and nearby invalid inputs.
- For each required case, record the test and assertion or other check at each required boundary in the working brief. Match the trigger and expected result, including prohibited effects, to the specific test and parameter row. Identify what can be reused and what is missing.
- Inspect the actual inputs and assertions. If the check could pass despite the violation, mark a gap. A converter raising an error leaves the importer's zero-write obligation untested until a check observes the destination.
- Before production edits, close local gaps for this increment and recheck the mapping against the tests as written. Revisit affected checks when a case surfaces late. Keep planned checks distinct from passing evidence.
- Hold only dependent work for missing prerequisites or unclear expectations. Return shared gaps in checks, ownership or evidence to the main agent for correction and applicable readback. Preserve the owner and timing of later integration checks.

## Required cases and expected results

For each obligation, name the violation each required case could expose. Pair the starting state and trigger with the expected result, prohibited effects and evidence the owner will collect. Keep these pairs together in the plan or cite their exact versioned location. Share common setup and ownership across cases.

Choose cases from the accepted contract and affected paths. Where a boundary matters, include a valid edge and a nearby invalid input that a faulty implementation might accept. Separate cases when one can pass while another violates a different guarantee. For a repair, include the original trigger, expected recovery and neighboring behavior that must survive. Resolve unclear expectations from accepted sources or flag the gap before relying on the case.

For example, suppose a converter accepts only lists of strings, including empty lists. The importer appends each converted list once. The owner checks the converter and observes writes through the real importer.

| Trigger | Expected result | Violation exposed |
| --- | --- | --- |
| Empty list | Return an empty list and append it once | Rejecting a valid empty input |
| Tuple of strings | Raise the agreed validation error and append nothing | Accepting any sequence |
| List with a valid string followed by a number | Raise the same error and append nothing | Persisting a valid prefix before rejection |

## Determine scope

Start from accepted behavior, design, repair evidence and applicable Rules. Follow callers through data, dependencies, failure handling and downstream effects. Include compatibility, preserved invariants and interactions across assignments. Check the working revision before implementation and the actual diff and execution paths afterward. Changed files and existing tests can reveal more obligations but cannot establish completeness.

For each affected obligation identify its source and revision, the conditions for acceptance, and **all** required observations. Preserve the primary owner of each criterion and the criterion each verification expectation supports where the Model makes those distinctions. Trace a constraint or Rule directly to its check without inventing a product criterion.

When a separate verification item is absent, an accepted source must establish equivalent scope, required real interactions and expected evidence. Cite its locator, revision, criterion and required checks in the plan. Reuse that basis without changing K or creating a nominal record. If the expectation is missing, conflicting or materially unclear, identify the unanswered question and return dependent work for definition and independent knowledge acceptance. Code and green tests cannot decide what must be observed.

Explain exclusions, including unrelated historical gaps. Revisit them when the change reaches a new caller, dependency or contract. Add affected gaps and preserve independent exclusions. Record the reason, source and affected checks for each adjustment. Hold only dependent work.

## Check the plan and results

For every required observation identify the responsible owner, scenario, check level, real boundary, permissible substitutes, prerequisites and expected evidence. A local case can use an accepted contract while a provider is unfinished. Keep the real interaction assigned to an owner and a specific integration point. Never substitute the interaction being demonstrated.

Compare each case's expected result and prohibited effects with actual observations. If order matters, compare unsorted input with the actual sequence. Set equality would miss sorting. Keep missing or failed cases visible even when other cases for the same criterion pass. A single test may cover several obligations if it demonstrates each observation separately.

Keep the original criteria and failures. Neither a test count, linked record count nor a coverage percentage demonstrates satisfaction.
