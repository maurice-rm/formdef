# @formdef/document

## 0.2.0

### Minor Changes

- [#149](https://github.com/maurice-rm/formdef/pull/149) [`1049155`](https://github.com/maurice-rm/formdef/commit/10491550dc2b88428b6b2e4b289e4f2b6df60534) Thanks [@maurice-rm](https://github.com/maurice-rm)! - `rule.decimal` takes a `separator`, so a catalog for a language that groups thousands with a dot accepts only the comma, and `20.000` is no decimal there.

- [#149](https://github.com/maurice-rm/formdef/pull/149) [`1049155`](https://github.com/maurice-rm/formdef/commit/10491550dc2b88428b6b2e4b289e4f2b6df60534) Thanks [@maurice-rm](https://github.com/maurice-rm)! - `createDocumentForm` fills `options.defaultValues`, such as stored answers, with the empty values of the fields they leave out, in each entry of a repeat too, instead of replacing the empty values as a whole.

- [#149](https://github.com/maurice-rm/formdef/pull/149) [`1049155`](https://github.com/maurice-rm/formdef/commit/10491550dc2b88428b6b2e4b289e4f2b6df60534) Thanks [@maurice-rm](https://github.com/maurice-rm)! - `createDocumentForm` shows a message for the whole form from `onSubmitAsync` above the items, or at the top of each step, and takes a component of its own for it as `formError`.

- [#149](https://github.com/maurice-rm/formdef/pull/149) [`1049155`](https://github.com/maurice-rm/formdef/commit/10491550dc2b88428b6b2e4b289e4f2b6df60534) Thanks [@maurice-rm](https://github.com/maurice-rm)! - `checkDocument` reports an `in` or `notIn` condition with an empty list of options as `valueLimit`, and `setting.optionList` takes a `minCount`.

- [#149](https://github.com/maurice-rm/formdef/pull/149) [`1049155`](https://github.com/maurice-rm/formdef/commit/10491550dc2b88428b6b2e4b289e4f2b6df60534) Thanks [@maurice-rm](https://github.com/maurice-rm)! - A value type takes `normalize`, which prepares an answer as it is read; the built-in `text`, `decimal` and `date` trim surrounding spaces, so rules, conditions, placeholders and the validator's `value` see the trimmed answer.

### Patch Changes

- Updated dependencies [[`1049155`](https://github.com/maurice-rm/formdef/commit/10491550dc2b88428b6b2e4b289e4f2b6df60534), [`1049155`](https://github.com/maurice-rm/formdef/commit/10491550dc2b88428b6b2e4b289e4f2b6df60534), [`1049155`](https://github.com/maurice-rm/formdef/commit/10491550dc2b88428b6b2e4b289e4f2b6df60534)]:
  - @formdef/core@0.6.0

## 0.1.0

### Minor Changes

- [#131](https://github.com/maurice-rm/formdef/pull/131) [`fb91dd0`](https://github.com/maurice-rm/formdef/commit/fb91dd0e7cfeb1f8306b4916e2662ed93e99ed75) Thanks [@maurice-rm](https://github.com/maurice-rm)! - First release: describe a form as data, a form document, for form builders and forms stored in a database. `readDocument` and `checkDocument` check a document, each problem with the position of its item and a text the project may give, `readDocument` within limits on its size, `defineFieldKind` defines what its fields may be, with settings a builder renders and `checkDocument` holds to their constraints, `defineBlockKind` content between them that gives no answer, with formatted text settings, `defineDisplayKind` how the form of steps, a step, a section, a row or a repeat looks, `defineValueType` adds types of answer, with the operators conditions compare them by, with a fixed value or another answer, to the built-in `valueTypes`, and `createCatalog` collects them, texts may be translated into the document's `languages`, follow an answer and name earlier answers as `{key}`, numbers written in the document's language or the catalog's `language`, a field may carry its own error texts and checks against other answers, a form may open with an intro, a form without steps ends with a submit button its document labels, steps jump forward on an answer or end the form, items repeat as entries the person adds and removes, `endingOf` tells which of the document's endings applies, computed values work things out from the answers, options may carry a score, descriptions render limited Markdown, `createValidator` validates its answers in the form and on a server, `describeAnswers` describes them, edit operations change a document and duplicate a step or item with new keys, and `createDocumentForm` from `@formdef/document/react` renders it through your registry.

### Patch Changes

- Updated dependencies [[`fb91dd0`](https://github.com/maurice-rm/formdef/commit/fb91dd0e7cfeb1f8306b4916e2662ed93e99ed75), [`fb91dd0`](https://github.com/maurice-rm/formdef/commit/fb91dd0e7cfeb1f8306b4916e2662ed93e99ed75), [`fb91dd0`](https://github.com/maurice-rm/formdef/commit/fb91dd0e7cfeb1f8306b4916e2662ed93e99ed75), [`fb91dd0`](https://github.com/maurice-rm/formdef/commit/fb91dd0e7cfeb1f8306b4916e2662ed93e99ed75), [`fb91dd0`](https://github.com/maurice-rm/formdef/commit/fb91dd0e7cfeb1f8306b4916e2662ed93e99ed75), [`fb91dd0`](https://github.com/maurice-rm/formdef/commit/fb91dd0e7cfeb1f8306b4916e2662ed93e99ed75), [`fb91dd0`](https://github.com/maurice-rm/formdef/commit/fb91dd0e7cfeb1f8306b4916e2662ed93e99ed75), [`fb91dd0`](https://github.com/maurice-rm/formdef/commit/fb91dd0e7cfeb1f8306b4916e2662ed93e99ed75)]:
  - @formdef/core@0.5.0
