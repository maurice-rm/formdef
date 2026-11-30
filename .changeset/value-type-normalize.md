---
'@formdef/document': minor
---

A value type takes `normalize`, which prepares an answer as it is read; the built-in `text`, `decimal` and `date` trim surrounding spaces, so rules, conditions, placeholders and the validator's `value` see the trimmed answer.
