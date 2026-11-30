import type { HoldsNonStep, HoldsStep } from './holds-step'

type StepsOnly = 'formdef: a root layout that holds a step holds only steps'

type IsMixed<TEntry> = HoldsStep<TEntry> extends true ? HoldsNonStep<TEntry> : false

/**
 * Checks the root `layout` of a config written as `TConfig`: a layout that holds a step and any
 * other entry turns into a message saying that it holds only steps.
 */
export type StepsOnlyLayout<TConfig> = TConfig extends { layout: readonly (infer TEntry)[] }
  ? IsMixed<TEntry> extends true
    ? { layout: StepsOnly }
    : unknown
  : unknown
