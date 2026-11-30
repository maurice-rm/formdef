import { fieldsOf } from '../fields-of'
import type { DocumentItem } from '../form-document'
import { isPlainObject } from '../is-plain-object'
import type { Catalog } from '../kinds/create-catalog'
import { kindOf } from '../kinds/kind-of'
import type { ValueType } from '../kinds/value-type'
import { repeatsOf } from '../repeats-of'

type Values = Record<string, unknown>

/**
 * The values of one level of items, such as a step, the root or a repeat's entry: those given,
 * with each field they leave out at its empty value, each entry of a repeat filled the same way,
 * and a repeat they leave out with as many empty entries as its `min`.
 */
export function fillLevel(
  items: readonly DocumentItem[],
  { given, catalog }: { given: unknown; catalog: Catalog<unknown, ValueType> },
): Values {
  const level: Values = isPlainObject(given) ? { ...given } : {}
  for (const field of fieldsOf(items)) {
    if (level[field.key] === undefined) {
      level[field.key] = kindOf(catalog, field).valueType.emptyValue
    }
  }
  for (const repeat of repeatsOf(items)) {
    const entries = level[repeat.key]
    level[repeat.key] = Array.isArray(entries)
      ? entries.map((entry: unknown) => fillLevel(repeat.items, { given: entry, catalog }))
      : Array.from({ length: repeat.min ?? 0 }, () =>
          fillLevel(repeat.items, { given: undefined, catalog }),
        )
  }
  return level
}
