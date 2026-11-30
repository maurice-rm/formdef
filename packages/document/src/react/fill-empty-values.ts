import type { DocumentValues } from '../document-values'
import { fieldsOf } from '../fields-of'
import type { DocumentItem, FormDocument } from '../form-document'
import { isPlainObject } from '../is-plain-object'
import type { Catalog } from '../kinds/create-catalog'
import type { ValueType } from '../kinds/value-type'
import { repeatsOf } from '../repeats-of'
import { fillLevel } from './fill-level'

const holdsValues = (items: readonly DocumentItem[]): boolean =>
  fieldsOf(items).length > 0 || repeatsOf(items).length > 0

/**
 * The values a form of the document starts with: those given, such as stored answers, with every
 * field they leave out at its empty value, step by step in a document with steps.
 */
export function fillEmptyValues(
  document: FormDocument,
  { given, catalog }: { given: unknown; catalog: Catalog<unknown, ValueType> },
): DocumentValues {
  if (document.steps === undefined) {
    return fillLevel(document.items, { given, catalog })
  }
  const values: DocumentValues = isPlainObject(given) ? { ...given } : {}
  for (const step of document.steps) {
    if (holdsValues(step.items)) {
      values[step.key] = fillLevel(step.items, { given: values[step.key], catalog })
    }
  }
  return values
}
