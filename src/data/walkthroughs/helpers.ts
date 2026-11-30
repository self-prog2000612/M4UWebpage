import type { Cell } from '../../types/walkthrough'

type CellPatch = Partial<Omit<Cell, 'v'>>

/** Turn an array of values into cells, letting `style` override tone / tag per cell. */
export function toCells<T extends string | number>(
  values: readonly T[],
  style: (value: T, index: number) => CellPatch | void = () => ({}),
): Cell[] {
  return values.map((v, k) => ({ v, t: 'base', tag: '', ...style(v, k) }))
}

/** Join non-empty tag fragments, e.g. "lo mid". */
export function tags(...parts: string[]): string {
  return parts.filter(Boolean).join(' ')
}
