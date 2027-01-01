# Trace obligations to evidence

Use the project's own concepts and locators. Keep the trace in the existing plan or working brief, with references to the sources, cases and results as they become available. No new knowledge section or fixed table is needed.

## Determine scope

Start from accepted behavior, design, repair evidence and applicable Rules. Follow callers through data, dependencies, failure handling and downstream effects. Include compatibility, preserved invariants and interactions across assignments. Check the working revision before implementation and the actual diff and execution paths afterward. Changed files and existing tests can reveal more obligations but cannot establish completeness.

For each affected obligation identify its source and revision, the conditions for acceptance, and **all** required observations. Preserve the primary owner of each criterion and the criterion each verification expectation supports where the Model makes those distinctions. Trace a constraint or Rule directly to its check without inventing a product criterion.

When a separate verification item is absent, an accepted source must establish equivalent scope, required real interactions and expected evidence. Cite its locator, revision, criterion and required checks in the plan. Reuse that basis without changing K or creating a nominal record. If the expectation is missing, conflicting or materially unclear, identify the unanswered question and return dependent work for definition and independent knowledge acceptance. Code and green tests cannot decide what must be observed.

Explain exclusions, including unrelated historical gaps. Revisit them when the change reaches a new caller, dependency or contract. Add affected gaps and preserve independent exclusions. Record the reason, source and affected checks for each adjustment. Hold only dependent work.

## Check the plan and results

For every required observation identify the responsible owner, scenario, check level, real boundary, permissible substitutes, prerequisites and expected evidence. A local case can use an accepted contract while a provider is unfinished. Keep the real interaction assigned to an owner and a specific integration point. Never substitute the interaction being demonstrated.

Compare each check with its cases, then with actual evidence. A single test may cover several obligations if it demonstrates each observation separately. Ask which violation the case would expose. A set comparison can pass after sorting an ordered list. Compare the sequence using unsorted input when order matters.

Fill missing local cases before editing. Send omissions or changes in shared checks, responsibilities or required evidence to the main agent for plan correction and applicable readback. Keep the original criteria and failures. Neither a test count, linked record count nor a coverage percentage demonstrates satisfaction.
