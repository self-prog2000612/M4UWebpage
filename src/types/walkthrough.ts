/** Visual state of one cell in a walkthrough frame. */
export type CellTone =
  | 'base'
  | 'hot'
  | 'cmp'
  | 'found'
  | 'done'
  | 'dim'
  | 'empty'
  | 'gap'
  | 'isl0'
  | 'isl1'
  | 'isl2'

export interface Cell {
  v: string | number
  t: CellTone
  /** small label drawn under the cell, e.g. "i", "lo mid" */
  tag: string
}

/** Auxiliary structure drawn under the main one (stack, set, map, queue…). */
export interface Aux {
  label: string
  items: (string | number)[]
}

export type Variable = [name: string, value: string | number]

export interface LinkedListState {
  vals: number[]
  nx: number[]
  prev: number
  curr: number
  nxt: number | null
  changed: number
}

export interface GridState {
  R: number
  C: number
  cells: { v: number; t: CellTone }[][]
}

export type Point = [x: number, y: number]

export interface GraphState {
  P: Record<string, Point>
  E: [string, string][]
  seen: Set<string>
  done: Set<string>
  cur: string | null
  /** edges highlighted in this frame */
  used: [string, string][]
}

/** One step of a walkthrough: exactly one of cells / list / grid / graph is set. */
export interface Frame {
  cells?: Cell[]
  list?: LinkedListState
  grid?: GridState
  graph?: GraphState
  aux?: Aux
  vars?: Variable[]
  msg: string
}

export interface Problem {
  title: string
  pattern: string
  /** time / space complexity */
  cx: string
  ask: string
  frames: Frame[]
}

export interface Pattern {
  title: string
  cx: string
  when: string
  ask: string
  frames: Frame[]
}

export interface DpGridFrame {
  d: (number | null)[][]
  ci: number
  cj: number
  msg: string
}
