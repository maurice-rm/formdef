import type { Setting } from '../kinds/setting'

/** The fewest entries of a list setting, which a list breaks with fewer. */
export type CountLimit = { minCount: number }

/** The fewest entries of a list setting when the list has fewer; `undefined` when it has enough. */
export function countLimitBroken(
  list: readonly unknown[],
  setting: Setting<unknown>,
): CountLimit | undefined {
  if (setting.minCount === undefined || list.length >= setting.minCount) {
    return undefined
  }
  return { minCount: setting.minCount }
}
