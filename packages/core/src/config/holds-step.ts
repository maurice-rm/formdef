type Step = { step: unknown }

/** Whether the entries of a layout, as a union, hold a step. */
export type HoldsStep<TEntry> = [Extract<TEntry, Step>] extends [never] ? false : true

/** Whether the entries of a layout, as a union, hold an entry that is no step. */
export type HoldsNonStep<TEntry> = [Exclude<TEntry, Step>] extends [never] ? false : true
