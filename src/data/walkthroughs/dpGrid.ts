import type { DpGridFrame } from '../../types/walkthrough'

/** "Unique paths" on a 4 × 6 grid, filled one cell at a time. */
export const DP_ROWS = 4
export const DP_COLS = 6

function buildDpGrid(): DpGridFrame[] {
  const d: (number | null)[][] = Array.from({ length: DP_ROWS }, () => new Array<number | null>(DP_COLS).fill(null))
  const frames: DpGridFrame[] = []
  const snap = (ci: number, cj: number, msg: string) => frames.push({ d: d.map((row) => row.slice()), ci, cj, msg })
  const at = (i: number, j: number) => d[i][j] as number

  snap(-1, -1, 'Counting every path one by one grows fast. Instead, each cell will store how many ways reach it.')
  for (let j = 0; j < DP_COLS; j++) d[0][j] = 1
  snap(0, -1, 'Base case: along the top row you can only move right, so each cell has exactly 1 way.')
  for (let i = 0; i < DP_ROWS; i++) d[i][0] = 1
  snap(-1, 0, 'Base case: down the left column you can only move down, so again 1 way each.')
  for (let i = 1; i < DP_ROWS; i++) {
    for (let j = 1; j < DP_COLS; j++) {
      d[i][j] = at(i - 1, j) + at(i, j - 1)
      snap(i, j, `You arrive from above (${at(i - 1, j)}) or from the left (${at(i, j - 1)}), so ${at(i - 1, j)} + ${at(i, j - 1)} = ${at(i, j)}.`)
    }
  }
  snap(-2, -2, `The bottom-right cell holds the answer: ${at(DP_ROWS - 1, DP_COLS - 1)} paths, each sub-problem solved once.`)
  return frames
}

export const dpGridFrames: DpGridFrame[] = buildDpGrid()
