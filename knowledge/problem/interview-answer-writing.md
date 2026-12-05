# Interview Answer Writing

## Intent

Help an interview candidate turn supplied experience facts into spoken English that answers the interview question, then improve the answer while preserving its communicative intent. The owner selected direct writing followed by intent-preserving revision, based on their writing experiment.

Related-to: [Question-focused writing](specialized-writing-agent.md#question-focused-writing).

## Requirements

<a id="source-grounded-spoken-interview-answer"></a>

### Source-grounded spoken interview answer

The candidate must receive a natural-paragraph spoken English answer grounded in their question and source facts. Company, role, and culture context may guide emphasis and expression but must not establish personal experiences, motivations, outcomes, or relationships that the source facts do not support. Material factual limitations must remain separate from the spoken answer.

<a id="intent-preserving-interview-revision"></a>

### Intent-preserving interview revision

Revision must improve how the listener's understanding develops in relation to the interview question. It must identify specific losses of the line of thought, misplaced information, and repeated understanding, choosing removal, combination, relocation, or clarification when useful. Secondary information that creates an unnecessary expectation may be removed rather than expanded. Preserve effective passages, the central line of thought, meaningful reasoning, concrete outcomes, personal reflections, and factual boundaries. Add source facts only when needed to develop or clarify the central point; invent no facts, motivations, or relationships. Leave an effective draft unchanged.

<a id="visible-interview-writing-outcomes"></a>

### Visible interview writing outcomes

The caller must receive the revision's narrative issues, revised spoken answer, and any material limitations as separate output sections, or an observable failure. An incomplete or failed writing stage must not be presented as a successful final answer.

## Acceptance Criteria

<a id="answer-uses-relevant-facts-and-separates-limitations"></a>

### Answer uses relevant facts and separates limitations

For:

- [Source-grounded spoken interview answer](#source-grounded-spoken-interview-answer).

Given:

- an interview question, source facts containing relevant and secondary details, and any available company culture context.

When:

- the candidate requests a spoken English answer.

Then:

- the answer uses natural paragraphs and facts needed for the question;
- culture context influences emphasis without inventing the candidate's experience; and
- any material factual limitation is stated separately from the spoken answer.

<a id="revision-improves-the-listeners-line-of-understanding"></a>

### Revision improves the listener's line of understanding

For:

- [Intent-preserving interview revision](#intent-preserving-interview-revision).

Given:

- the original writing request, question, culture context, source facts, and a draft containing a misplaced explanation, repeated point, or unnecessary secondary expectation.

When:

- the draft is reviewed and revised.

Then:

- identified issues are specific to the draft and the listener's understanding;
- changes improve the central line of thought while preserving working passages, meaningful reasoning, outcomes, reflections, and factual boundaries; and
- added information comes only from supplied facts needed for the central point.

<a id="effective-draft-is-preserved"></a>

### Effective draft is preserved

For:

- [Intent-preserving interview revision](#intent-preserving-interview-revision).

Given:

- a draft that already answers the question clearly and respects its source facts.

When:

- it is reviewed for narrative issues.

Then:

- the spoken answer remains unchanged and the review does not manufacture issues merely to justify revision.

<a id="final-sections-and-stage-failures-are-visible"></a>

### Final sections and stage failures are visible

For:

- [Visible interview writing outcomes](#visible-interview-writing-outcomes).

Given:

- an interview-writing request.

When:

- writing and revision succeed, or a required stage cannot produce a result.

Then:

- success returns `Narrative issues` and `Revised spoken answer`, followed by `Material limitations` only when applicable; and
- unavailable resources, invalid required input, failed execution, and missing stage output remain observable failures rather than a draft substituted for a final answer.
