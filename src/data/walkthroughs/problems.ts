import type { Frame, Problem } from '../../types/walkthrough'
import { tags, toCells } from './helpers'

/*
 * Hero walkthroughs — one entry per LeetCode-style problem.
 * To add a problem: write a `build…` function that returns frames, then add it to `problems`.
 */

function buildTwoSum(): Frame[] {
  const a = [3, 8, 4, 11, 6]
  const target = 10
  const frames: Frame[] = []
  const seen: string[] = []
  const index: Record<number, number> = {}
  frames.push({
    cells: toCells(a),
    aux: { label: 'seen', items: [] },
    vars: [['target', target]],
    msg: 'For each number, ask: have I already seen the number that completes it?',
  })
  for (let i = 0; i < a.length; i++) {
    const need = target - a[i]
    if (need in index) {
      frames.push({
        cells: toCells(a, (_v, k) =>
          k === i || k === index[need]
            ? { t: 'found', tag: k === i ? 'i' : 'match' }
            : k < i
              ? { t: 'cmp' }
              : {},
        ),
        aux: { label: 'seen', items: seen.slice() },
        vars: [['need', need]],
        msg: `Need ${need} — already seen at index ${index[need]}. Answer [${index[need]}, ${i}] in one pass, instead of checking every pair.`,
      })
      break
    }
    index[a[i]] = i
    seen.push(`${a[i]}→${i}`)
    frames.push({
      cells: toCells(a, (_v, k) => (k === i ? { t: 'hot', tag: 'i' } : k < i ? { t: 'cmp' } : {})),
      aux: { label: 'seen', items: seen.slice() },
      vars: [['need', need]],
      msg: `Need 10 − ${a[i]} = ${need}. Not seen yet, so remember ${a[i]}.`,
    })
  }
  return frames
}

function buildReverseList(): Frame[] {
  const vals = [3, 7, 1, 9]
  const nx = [1, 2, 3, -1]
  const frames: Frame[] = []
  let prev = -1
  let curr = 0
  let nxt: number | null = null
  const push = (msg: string, changed: number) =>
    frames.push({ list: { vals, nx: nx.slice(), prev, curr, nxt, changed }, msg })
  push('prev = null, curr = head.', -9)
  while (curr !== -1) {
    nxt = nx[curr]
    push(`Save next (${nxt === -1 ? 'null' : vals[nxt]}) so it is not lost.`, -9)
    nx[curr] = prev
    push(`Point ${vals[curr]} back to ${prev === -1 ? 'null' : vals[prev]}.`, curr)
    prev = curr
    curr = nxt
    nxt = null
    push('Move prev and curr forward.', -9)
  }
  push('Done: 9 → 1 → 7 → 3. One pass, no extra list.', -9)
  return frames
}

function buildParentheses(): Frame[] {
  const s = '({[]})'.split('')
  const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' }
  const stack: string[] = []
  const frames: Frame[] = []
  const snap = (i: number, msg: string) =>
    frames.push({
      cells: toCells(s, (_v, k) => (k === i ? { t: 'hot', tag: 'i' } : k < i ? { t: 'done' } : {})),
      aux: { label: 'stack', items: stack.slice() },
      msg,
    })
  snap(-1, 'A stack remembers which brackets are still open.')
  for (let i = 0; i < s.length; i++) {
    if (pairs[s[i]]) {
      snap(i, `${s[i]} closes; the top is ${stack[stack.length - 1]}, a match — pop it.`)
      stack.pop()
    } else {
      stack.push(s[i])
      snap(i, `${s[i]} opens — push it.`)
    }
  }
  snap(s.length, 'Stack empty at the end: balanced.')
  return frames
}

function buildBinarySearch(): Frame[] {
  const a = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
  const target = 23
  const frames: Frame[] = []
  let lo = 0
  let hi = a.length - 1
  let checks = 0
  const snap = (mid: number, found: boolean, msg: string) =>
    frames.push({
      cells: toCells(a, (_v, k) => ({
        t: found && k === mid ? 'found' : k === mid ? 'hot' : k < lo || k > hi ? 'dim' : 'cmp',
        tag: tags(k === lo ? 'lo' : '', k === mid ? 'mid' : '', k === hi ? 'hi' : ''),
      })),
      vars: [['target', target]],
      msg,
    })
  snap(-1, false, 'The whole sorted array is the search space.')
  while (lo <= hi) {
    const mid = (lo + hi) >> 1
    checks++
    if (a[mid] === target) {
      snap(mid, true, `Found 23 in ${checks} checks instead of up to 10: O(log n).`)
      break
    }
    snap(
      mid,
      false,
      a[mid] + (a[mid] < target ? ' < 23, so discard the left half.' : ' > 23, so discard the right half.'),
    )
    if (a[mid] < target) lo = mid + 1
    else hi = mid - 1
  }
  return frames
}

function buildStock(): Frame[] {
  const p = [7, 1, 5, 3, 6, 4]
  const frames: Frame[] = []
  let min = Infinity
  let minIdx = -1
  let best = 0
  frames.push({
    cells: toCells(p),
    vars: [
      ['min', '—'],
      ['best', 0],
    ],
    msg: 'Walk once, remembering the cheapest day so far.',
  })
  for (let i = 0; i < p.length; i++) {
    let msg: string
    if (p[i] < min) {
      min = p[i]
      minIdx = i
      msg = `${p[i]} is the cheapest so far: the best day to buy.`
    } else {
      const profit = p[i] - min
      if (profit > best) {
        best = profit
        msg = `Sell at ${p[i]}: ${p[i]} − ${min} = ${profit}. New best profit.`
      } else {
        msg = `Selling at ${p[i]} gives ${profit}. Best stays ${best}.`
      }
    }
    frames.push({
      cells: toCells(p, (_v, k) =>
        k === i ? { t: 'hot', tag: 'day' } : k === minIdx ? { t: 'cmp', tag: 'buy' } : k < i ? { t: 'done' } : {},
      ),
      vars: [
        ['min', min],
        ['best', best],
      ],
      msg,
    })
  }
  frames.push({
    cells: toCells(p, (_v, k) =>
      k === 1 || k === 4 ? { t: 'found', tag: k === 1 ? 'buy' : 'sell' } : { t: 'done' },
    ),
    vars: [
      ['min', min],
      ['best', best],
    ],
    msg: 'Buy at 1, sell at 6: profit 5. One pass, no pairs.',
  })
  return frames
}

function buildKadane(): Frame[] {
  const a = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
  const frames: Frame[] = []
  let cur = a[0]
  let best = a[0]
  let start = 0
  let bestStart = 0
  let bestEnd = 0
  frames.push({
    cells: toCells(a, (_v, k) => (k === 0 ? { t: 'hot', tag: 'i' } : {})),
    vars: [
      ['current', cur],
      ['best', best],
    ],
    msg: 'Start with −2. At each step: extend the run, or start fresh?',
  })
  for (let i = 1; i < a.length; i++) {
    let msg: string
    if (a[i] > cur + a[i]) {
      cur = a[i]
      start = i
      msg = `Starting fresh at ${a[i]} beats carrying the old run.`
    } else {
      cur += a[i]
      msg = `Extend the run: sum ${cur}.`
    }
    if (cur > best) {
      best = cur
      bestStart = start
      bestEnd = i
      msg += ` New best ${best}.`
    }
    frames.push({
      cells: toCells(a, (_v, k) =>
        k === i ? { t: 'hot', tag: 'i' } : k >= start && k < i ? { t: 'cmp' } : {},
      ),
      vars: [
        ['current', cur],
        ['best', best],
      ],
      msg,
    })
  }
  frames.push({
    cells: toCells(a, (_v, k) => (k >= bestStart && k <= bestEnd ? { t: 'found' } : { t: 'done' })),
    vars: [
      ['current', cur],
      ['best', best],
    ],
    msg: 'Best sum 6 from [4, −1, 2, 1]. One pass, O(1) memory.',
  })
  return frames
}

function buildDuplicate(): Frame[] {
  const a = [4, 1, 3, 1, 5]
  const frames: Frame[] = []
  const seen: number[] = []
  frames.push({ cells: toCells(a), aux: { label: 'set', items: [] }, msg: 'Keep a set of values seen so far.' })
  for (let i = 0; i < a.length; i++) {
    if (seen.includes(a[i])) {
      frames.push({
        cells: toCells(a, (v, k) =>
          v === a[i] && k <= i ? { t: 'found', tag: k === i ? 'i' : 'seen' } : k < i ? { t: 'cmp' } : {},
        ),
        aux: { label: 'set', items: seen.slice() },
        msg: `${a[i]} is already in the set: duplicate found. O(1) lookup instead of a nested loop.`,
      })
      break
    }
    seen.push(a[i])
    frames.push({
      cells: toCells(a, (_v, k) => (k === i ? { t: 'hot', tag: 'i' } : k < i ? { t: 'cmp' } : {})),
      aux: { label: 'set', items: seen.slice() },
      msg: `${a[i]} is new — add it to the set.`,
    })
  }
  return frames
}

function buildMoveZeroes(): Frame[] {
  const a = [0, 1, 0, 3, 12]
  const frames: Frame[] = []
  let w = 0
  frames.push({
    cells: toCells(a, (_v, k) => (k === 0 ? { tag: 'w r' } : {})),
    msg: 'w marks where the next non-zero goes; r reads ahead.',
  })
  for (let r = 0; r < a.length; r++) {
    let msg: string
    if (a[r] !== 0) {
      const tmp = a[w]
      a[w] = a[r]
      a[r] = tmp
      msg = `Non-zero: swap it to position ${w}, then move w.`
      w++
    } else {
      msg = 'Zero: leave it, r moves on.'
    }
    frames.push({
      cells: toCells(a.slice(), (_v, k) => ({
        t: k === r ? 'hot' : k < w ? 'done' : 'base',
        tag: tags(k === w ? 'w' : '', k === r ? 'r' : ''),
      })),
      msg,
    })
  }
  frames.push({
    cells: toCells(a.slice(), (v) => ({ t: v === 0 ? 'dim' : 'found' })),
    msg: 'Done in place: [1, 3, 12, 0, 0].',
  })
  return frames
}

function buildStairs(): Frame[] {
  const n = 6
  const dp: (number | null)[] = new Array(n + 1).fill(null)
  const frames: Frame[] = []
  const snap = (i: number, msg: string) =>
    frames.push({
      cells: toCells(
        dp.map((v) => (v === null ? '·' : v)),
        (_v, k) => ({
          t:
            k === i
              ? 'hot'
              : i > 1 && (k === i - 1 || k === i - 2)
                ? 'cmp'
                : dp[k] !== null
                  ? 'done'
                  : 'empty',
          tag: String(k),
        }),
      ),
      msg,
    })
  snap(-1, 'Store each answer once, then reuse it.')
  dp[0] = 1
  snap(0, 'Base case: 1 way to stand at step 0.')
  dp[1] = 1
  snap(1, 'Base case: 1 way to reach step 1.')
  for (let i = 2; i <= n; i++) {
    dp[i] = (dp[i - 1] as number) + (dp[i - 2] as number)
    snap(i, `dp[${i}] = dp[${i - 1}] + dp[${i - 2}] = ${dp[i]}.`)
  }
  snap(-1, '13 ways. The table turns exponential recursion into O(n).')
  return frames
}

function buildLongestSubstring(): Frame[] {
  const s = 'pwwkew'.split('')
  const last: Record<string, number> = {}
  const frames: Frame[] = []
  let l = 0
  let best = 0
  frames.push({
    cells: toCells(s),
    vars: [
      ['window', '""'],
      ['best', 0],
    ],
    msg: 'Grow a window of unique letters; shrink it when a letter repeats.',
  })
  for (let r = 0; r < s.length; r++) {
    let msg = `Add ${s[r]}.`
    if (last[s[r]] !== undefined && last[s[r]] >= l) {
      l = last[s[r]] + 1
      msg = `${s[r]} repeats — move the left edge past its last position.`
    }
    last[s[r]] = r
    best = Math.max(best, r - l + 1)
    frames.push({
      cells: toCells(s, (_v, k) =>
        k === r
          ? { t: 'hot', tag: k === l ? 'l r' : 'r' }
          : k >= l && k < r
            ? { t: 'cmp', tag: k === l ? 'l' : '' }
            : k < l
              ? { t: 'dim' }
              : {},
      ),
      vars: [
        ['window', `"${s.slice(l, r + 1).join('')}"`],
        ['best', best],
      ],
      msg,
    })
  }
  frames.push({
    cells: toCells(s, (_v, k) => (k >= 2 && k <= 4 ? { t: 'found' } : { t: 'done' })),
    vars: [['best', best]],
    msg: 'Longest is 3 ("wke"). Each letter enters and leaves once: O(n).',
  })
  return frames
}

function buildIslands(): Frame[] {
  const g = [
    [1, 1, 0, 0, 0],
    [1, 1, 0, 0, 1],
    [0, 0, 1, 0, 1],
    [0, 0, 0, 1, 1],
  ]
  const R = 4
  const C = 5
  const frames: Frame[] = []
  const label = g.map((row) => row.map(() => 0))
  let count = 0
  let cur: [number, number] | null = null
  const snap = (msg: string) =>
    frames.push({
      grid: {
        R,
        C,
        cells: g.map((row, i) =>
          row.map((v, j) => ({
            v,
            t:
              cur && cur[0] === i && cur[1] === j
                ? 'hot'
                : label[i][j]
                  ? (`isl${(label[i][j] - 1) % 3}` as 'isl0' | 'isl1' | 'isl2')
                  : v
                    ? 'base'
                    : 'dim',
          })),
        ),
      },
      vars: [['islands', count]],
      msg,
    })
  snap('Scan the grid. Each new 1 starts an island; flood it so it is counted once.')
  for (let i = 0; i < R; i++) {
    for (let j = 0; j < C; j++) {
      if (g[i][j] !== 1 || label[i][j]) continue
      count++
      const queue: [number, number][] = [[i, j]]
      label[i][j] = count
      cur = [i, j]
      snap(`New land at (${i}, ${j}): island ${count}. Flood its neighbours.`)
      while (queue.length) {
        const [x, y] = queue.shift() as [number, number]
        for (const [dx, dy] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ]) {
          const a = x + dx
          const b = y + dy
          if (a >= 0 && b >= 0 && a < R && b < C && g[a][b] === 1 && !label[a][b]) {
            label[a][b] = count
            queue.push([a, b])
            cur = [a, b]
            snap(`(${a}, ${b}) joins island ${count}.`)
          }
        }
      }
    }
  }
  cur = null
  snap('3 islands. Every cell visited once: O(m·n).')
  return frames
}

function buildMajority(): Frame[] {
  const a = [2, 2, 1, 1, 1, 2, 2]
  const frames: Frame[] = []
  let candidate: number | null = null
  let count = 0
  frames.push({
    cells: toCells(a),
    vars: [
      ['candidate', '—'],
      ['count', 0],
    ],
    msg: 'Pair off different values; the majority survives.',
  })
  for (let i = 0; i < a.length; i++) {
    let msg: string
    if (count === 0) {
      candidate = a[i]
      count = 1
      msg = `Count is 0: ${a[i]} becomes the candidate.`
    } else if (a[i] === candidate) {
      count++
      msg = `${a[i]} matches: count up to ${count}.`
    } else {
      count--
      msg = `${a[i]} differs: count down to ${count}.`
    }
    frames.push({
      cells: toCells(a, (_v, k) => (k === i ? { t: 'hot', tag: 'i' } : k < i ? { t: 'done' } : {})),
      vars: [
        ['candidate', candidate as number],
        ['count', count],
      ],
      msg,
    })
  }
  frames.push({
    cells: toCells(a, (v) => ({ t: v === 2 ? 'found' : 'done' })),
    vars: [['answer', candidate as number]],
    msg: 'Majority is 2, using O(1) memory.',
  })
  return frames
}

export const problems: Problem[] = [
  { title: 'Two Sum', pattern: 'Hash map', cx: 'O(n) time · O(n) space', ask: 'Find two numbers that add up to 10.', frames: buildTwoSum() },
  { title: 'Reverse Linked List', pattern: 'Pointers', cx: 'O(n) time · O(1) space', ask: 'Reverse the list in place.', frames: buildReverseList() },
  { title: 'Valid Parentheses', pattern: 'Stack', cx: 'O(n) time · O(n) space', ask: 'Is every bracket closed in the right order?', frames: buildParentheses() },
  { title: 'Binary Search', pattern: 'Divide & conquer', cx: 'O(log n) time', ask: 'Find 23 in a sorted array.', frames: buildBinarySearch() },
  { title: 'Best Time to Buy and Sell Stock', pattern: 'Running minimum', cx: 'O(n) time · O(1) space', ask: 'One buy, one later sell: maximum profit?', frames: buildStock() },
  { title: 'Maximum Subarray', pattern: 'Kadane’s algorithm', cx: 'O(n) time · O(1) space', ask: 'Largest sum of a contiguous run.', frames: buildKadane() },
  { title: 'Contains Duplicate', pattern: 'Hash set', cx: 'O(n) time · O(n) space', ask: 'Does any value appear twice?', frames: buildDuplicate() },
  { title: 'Move Zeroes', pattern: 'Two pointers', cx: 'O(n) time · O(1) space', ask: 'Push zeros to the end, keep the order.', frames: buildMoveZeroes() },
  { title: 'Climbing Stairs', pattern: 'Dynamic programming', cx: 'O(n) time', ask: 'Ways to climb 6 stairs, 1 or 2 at a time.', frames: buildStairs() },
  { title: 'Longest Substring Without Repeating', pattern: 'Sliding window', cx: 'O(n) time', ask: 'Longest run of unique characters in "pwwkew".', frames: buildLongestSubstring() },
  { title: 'Number of Islands', pattern: 'Grid BFS', cx: 'O(m·n) time', ask: 'Count groups of connected land (1s).', frames: buildIslands() },
  { title: 'Majority Element', pattern: 'Boyer–Moore voting', cx: 'O(n) time · O(1) space', ask: 'Which value appears more than half the time?', frames: buildMajority() },
]
