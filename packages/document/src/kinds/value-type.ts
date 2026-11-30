import type { ComparesAs } from './compares-as'
import type { Operator } from './operator'
import type { SettingOption } from './setting'
import type { TextContext } from './text-context'

/**
 * A value type of form documents: what type of answer a field gives, how a value of that type is
 * recognised, the value a field starts with, when an answer counts as given, how a condition
 * compares it and how it is described. Built with {@link defineValueType}; the package ships the
 * built-in ones as {@link valueTypes}.
 *
 * @typeParam TValue - The value of an answer of this type.
 * @typeParam TName - The value type's name.
 * @typeParam TDescribed - How {@link describeAnswers} describes an answer of this type, next to the
 *   value type's name.
 */
export type ValueType<
  TValue = unknown,
  TName extends string = string,
  TDescribed extends object = object,
> = {
  /** The value type's name, unique in a catalog. */
  readonly name: TName
  /** The value a field of this type starts with, which counts as no answer. */
  readonly emptyValue: TValue | undefined
  /** Whether an answer chooses among the options the field's setting `options` lists. */
  readonly readsOptions: boolean
  /** The operators a condition may compare a field of this type with, by name. */
  readonly operators: Readonly<Partial<Record<string, Operator<TValue>>>>
  /**
   * How another field is compared with an answer of this type through `valueFrom`; `undefined` when
   * no condition may compare with it.
   */
  readonly comparesAs: ComparesAs<TValue> | undefined
  /**
   * Prepares a value as it is read, before anything else sees it, such as text trimmed of its
   * surrounding spaces; a value it does not know it returns as it is.
   */
  normalize(value: unknown): unknown
  /** Whether a value has the shape of an answer of this type, such as a value from a request. */
  fits(value: unknown): value is TValue
  /** Whether a value of the right shape holds an answer, such as text that is not blank. */
  isFilled(value: TValue): boolean
  /** The values of the options an answer chooses; none for a value type that reads no options. */
  chosenOf(value: TValue): readonly string[]
  /**
   * Describes an answer, given the field's options; `undefined` leaves the answer out, such as a
   * choice that is no option of the field.
   */
  describe(value: TValue, options: readonly SettingOption[]): TDescribed | undefined
  /**
   * Writes an answer as text, for a placeholder that names its field, given the field's options
   * and the language.
   */
  toText(value: TValue, context: TextContext): string
}
