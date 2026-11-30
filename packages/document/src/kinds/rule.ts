import { dayOf } from '../day-of'
import type { JsonValue } from '../json-value'
import { numberOf } from '../number-of'

/**
 * A fixed check of a field kind on a filled value. It carries a code and the parameters an error
 * text needs; the text itself comes from the project. Whether a field is filled at all is checked
 * apart from its rules, through `required`.
 *
 * @typeParam TValue - The values the rule checks.
 */
export type Rule<TValue> = {
  /** Names the check, for the error text: `min`, `maxLength`, `email`, or a code of the project's own. */
  code: string
  /** What the error text names, such as the bound that was missed. */
  params: Record<string, JsonValue>
  /** Whether a filled value passes the check. */
  passes: (value: TValue) => boolean
}

/** What `rule.custom` takes. */
type CustomRule<TValue> = {
  /** Names the check, for the error text. */
  code: string
  /**
   * What the error text names; `label` is reserved for the field's label, which every error text
   * receives.
   *
   * @defaultValue `{}`
   */
  params?: Record<string, JsonValue>
  /** Whether a filled value passes the check. */
  passes: (value: TValue) => boolean
}

/** What `rule.decimal` takes. */
type DecimalRule = {
  /**
   * The one character that separates the decimals, for a language that groups thousands with the
   * other: `','` in German, where `20.000` is twenty thousand, `'.'` in English.
   *
   * @defaultValue either, a comma or a dot
   */
  separator?: ',' | '.'
}

/** The rules a field kind builds from its settings. */
type Rules = {
  /** At least `min`, for numbers and decimals; none when `min` is not set. */
  min: (min: number | undefined) => Rule<number | string> | undefined
  /** At most `max`, for numbers and decimals; none when `max` is not set. */
  max: (max: number | undefined) => Rule<number | string> | undefined
  /** A whole number, as a number or as text. */
  integer: () => Rule<number | string>
  /**
   * A decimal written with a comma or a dot, such as `120,5`, or only with the `separator` given.
   */
  decimal: (options?: DecimalRule) => Rule<string>
  /** At most `maxLength` characters; none when `maxLength` is not set. */
  maxLength: (maxLength: number | undefined) => Rule<string> | undefined
  /** At least `minCount` choices; none when `minCount` is not set. */
  minCount: (minCount: number | undefined) => Rule<readonly unknown[]> | undefined
  /** At most `maxCount` choices; none when `maxCount` is not set. */
  maxCount: (maxCount: number | undefined) => Rule<readonly unknown[]> | undefined
  /**
   * On or after `earliest`, an ISO date; none when `earliest` is not set. A date with a time is
   * compared by its day.
   */
  earliest: (earliest: string | undefined) => Rule<string> | undefined
  /**
   * On or before `latest`, an ISO date; none when `latest` is not set. A date with a time is
   * compared by its day.
   */
  latest: (latest: string | undefined) => Rule<string> | undefined
  /** The shape of an email address. */
  email: () => Rule<string>
  /**
   * A check of the project's own, such as a national postal code.
   *
   * @typeParam TValue - The values the rule checks.
   */
  custom: <TValue>(rule: CustomRule<TValue>) => Rule<TValue>
}

const DECIMAL = /^-?\d+([.,]\d+)?$/
const DECIMAL_WITH: Readonly<Record<',' | '.', RegExp>> = {
  ',': /^-?\d+(,\d+)?$/,
  '.': /^-?\d+(\.\d+)?$/,
}
const INTEGER = /^-?\d+$/
const WHITESPACE = /\s/
const AT = '@'
const DOT = '.'

// A local part, one `@`, and a domain with a dot that has text on both sides. Written without a
// regular expression over the parts, whose backtracking a crafted address makes quadratic.
const isEmailAddress = (value: string): boolean => {
  const parts = value.split(AT)
  if (parts.length !== 2 || WHITESPACE.test(value)) {
    return false
  }
  const [local = '', domain = ''] = parts
  return local !== '' && domain.lastIndexOf(DOT, domain.length - 2) >= 1
}

const bounded = <TBound, TValue>(
  code: string,
  bound: TBound | undefined,
  passes: (value: TValue, bound: TBound) => boolean,
): Rule<TValue> | undefined =>
  bound === undefined
    ? undefined
    : { code, params: { [code]: bound as JsonValue }, passes: (value) => passes(value, bound) }

/**
 * The rules a field kind builds from its settings, in `rules`. A rule whose bound is not set comes
 * back as `undefined`, so settings pass straight through.
 *
 * @example
 * ```ts
 * rules: ({ min, max }) => [rule.decimal(), rule.min(min), rule.max(max)]
 * ```
 */
export const rule: Rules = {
  min: (min) => bounded('min', min, (value: number | string, bound) => numberOf(value) >= bound),
  max: (max) => bounded('max', max, (value: number | string, bound) => numberOf(value) <= bound),
  integer: () => ({
    code: 'integer',
    params: {},
    passes: (value) => (typeof value === 'number' ? Number.isInteger(value) : INTEGER.test(value)),
  }),
  decimal: ({ separator } = {}) => {
    const pattern = separator === undefined ? DECIMAL : DECIMAL_WITH[separator]
    return { code: 'decimal', params: {}, passes: (value) => pattern.test(value) }
  },
  maxLength: (maxLength) =>
    bounded('maxLength', maxLength, (value: string, bound) => value.length <= bound),
  minCount: (minCount) =>
    bounded('minCount', minCount, (value: readonly unknown[], bound) => value.length >= bound),
  maxCount: (maxCount) =>
    bounded('maxCount', maxCount, (value: readonly unknown[], bound) => value.length <= bound),
  earliest: (earliest) =>
    bounded('earliest', earliest, (value: string, bound) => dayOf(value) >= dayOf(bound)),
  latest: (latest) =>
    bounded('latest', latest, (value: string, bound) => dayOf(value) <= dayOf(bound)),
  email: () => ({ code: 'email', params: {}, passes: isEmailAddress }),
  custom: ({ code, params = {}, passes }) => ({ code, params, passes }),
}
