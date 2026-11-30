import type { Frame, GraphState, Pattern, Point } from '../../types/walkthrough'
import { tags, toCells } from './helpers'

/*
 * "See the intuition" walkthroughs — one entry per pattern.
 * To add a pattern: write a `build…` function that returns frames, then add it to `patterns`.
 */

function buildSlidingWindow(): Frame[] {
  const a = [2, 1, 5, 1, 3, 2]
  const k = 3
  const frames: Frame[] = []
  let sum = 8
  let best = 8
  frames.push({
    cells: toCells(a, (_v, i) => (i < 3 ? { t: 'cmp' } : {})),
    vars: [
      ['sum', sum],
      ['best', best],
    ],
    msg: 'First window: 2 + 1 + 5 = 8.',
  })
  for (let r = k; r < a.length; r++) {
    const out = a[r - k]
    sum = sum - out + a[r]
    const isBest = sum > best
    if (isBest) best = sum
    frames.push({
      cells: toCells(a, (_v, i) =>
        i === r
          ? { t: 'hot', tag: 'in' }
          : i === r - k
            ? { t: 'dim', tag: 'out' }
            : i > r - k && i < r
              ? { t: 'cmp' }
              : {},
      ),
      vars: [
        ['sum', sum],
        ['best', best],
      ],
      msg: `Slide: −${out} +${a[r]} = ${sum}. ${isBest ? 'New best.' : `Best stays ${best}.`}`,
    })
  }
  frames.push({
    cells: toCells(a, (_v, i) => (i >= 2 && i <= 4 ? { t: 'found' } : { t: 'done' })),
    vars: [['best', best]],
    msg: 'Best is 9 — no window was ever re-added from scratch.',
  })
  return frames
}

function buildTwoPointers(): Frame[] {
  const a = [1, 2, 4, 6, 8, 11]
  const frames: Frame[] = []
  let l = 0
  let r = 5
  const snap = (found: boolean, msg: string) =>
    frames.push({
      cells: toCells(a, (_v, i) => ({
        t: i === l || i === r ? (found ? 'found' : 'hot') : i < l || i > r ? 'dim' : 'base',
        tag: i === l ? 'L' : i === r ? 'R' : '',
      })),
      vars: [['sum', a[l] + a[r]]],
      msg,
    })
  snap(false, 'Start at both ends: 1 + 11.')
  while (l < r) {
    const s = a[l] + a[r]
    if (s === 10) {
      snap(true, '2 + 8 = 10. Found.')
      break
    }
    if (s > 10) {
      r--
      snap(false, `${s} is too big: move R left.`)
    } else {
      l++
      snap(false, `${s} is too small: move L right.`)
    }
  }
  return frames
}

function buildPrefixSum(): Frame[] {
  const a = [3, 1, 4, 1, 5, 9]
  const prefix = [0]
  const frames: Frame[] = []
  frames.push({ cells: toCells(a), aux: { label: 'prefix', items: prefix.slice() }, msg: 'prefix[i] = sum of everything before i.' })
  for (let i = 0; i < a.length; i++) {
    prefix.push(prefix[i] + a[i])
    frames.push({
      cells: toCells(a, (_v, k) => (k === i ? { t: 'hot' } : k < i ? { t: 'done' } : {})),
      aux: { label: 'prefix', items: prefix.slice() },
      msg: `prefix[${i + 1}] = ${prefix[i]} + ${a[i]} = ${prefix[i + 1]}.`,
    })
  }
  frames.push({
    cells: toCells(a, (_v, k) => (k >= 1 && k <= 4 ? { t: 'found' } : { t: 'done' })),
    aux: { label: 'prefix', items: prefix.slice() },
    vars: [['sum a[1..4]', prefix[5] - prefix[1]]],
    msg: 'Any range in one subtraction: prefix[5] − prefix[1] = 14 − 3 = 11.',
  })
  return frames
}

function buildHashCounting(): Frame[] {
  const s = 'banana'.split('')
  const counts: Record<string, number> = {}
  const frames: Frame[] = []
  const items = () => Object.keys(counts).map((key) => `${key}:${counts[key]}`)
  frames.push({ cells: toCells(s), aux: { label: 'counts', items: [] }, msg: 'One pass, one map from letter to count.' })
  s.forEach((c, i) => {
    counts[c] = (counts[c] || 0) + 1
    frames.push({
      cells: toCells(s, (_v, k) => (k === i ? { t: 'hot' } : k < i ? { t: 'done' } : {})),
      aux: { label: 'counts', items: items() },
      msg: `${c} → ${counts[c]}.`,
    })
  })
  frames.push({
    cells: toCells(s, (v) => ({ t: v === 'a' ? 'found' : 'done' })),
    aux: { label: 'counts', items: items() },
    msg: 'Most frequent: a (3). Each lookup is O(1).',
  })
  return frames
}

function buildMonotonicStack(): Frame[] {
  const a = [2, 1, 2, 4, 3]
  const answer: (string | number)[] = a.map(() => '?')
  const stack: number[] = []
  const frames: Frame[] = []
  frames.push({
    cells: toCells(a),
    aux: { label: 'answer', items: answer.slice() },
    msg: 'Keep a stack of items still waiting for a bigger number.',
  })
  for (let i = 0; i < a.length; i++) {
    const resolved: number[] = []
    while (stack.length && a[stack[stack.length - 1]] < a[i]) {
      const j = stack.pop() as number
      answer[j] = a[i]
      resolved.push(a[j])
    }
    stack.push(i)
    frames.push({
      cells: toCells(a, (_v, k) =>
        k === i ? { t: 'hot', tag: 'i' } : stack.includes(k) ? { t: 'cmp', tag: 'wait' } : k < i ? { t: 'done' } : {},
      ),
      aux: { label: 'answer', items: answer.slice() },
      msg: resolved.length
        ? `${a[i]} is the next greater for ${resolved.join(', ')}. Pop them.`
        : `${a[i]} waits on the stack.`,
    })
  }
  stack.forEach((j) => (answer[j] = -1))
  frames.push({
    cells: toCells(a, () => ({ t: 'done' })),
    aux: { label: 'answer', items: answer.slice() },
    msg: 'Left on the stack means none: −1. Each item pushed and popped once.',
  })
  return frames
}

const GRAPH_POINTS: Record<string, Point> = {
  A: [40, 90],
  B: [130, 30],
  C: [130, 150],
  D: [230, 90],
  E: [320, 90],
}
const GRAPH_EDGES: [string, string][] = [
  ['A', 'B'],
  ['A', 'C'],
  ['B', 'D'],
  ['C', 'D'],
  ['D', 'E'],
]

function graphAdjacency(): Record<string, string[]> {
  const adj: Record<string, string[]> = {}
  Object.keys(GRAPH_POINTS).forEach((node) => (adj[node] = []))
  GRAPH_EDGES.forEach(([u, v]) => {
    adj[u].push(v)
    adj[v].push(u)
  })
  Object.keys(adj).forEach((node) => adj[node].sort())
  return adj
}

function graphState(
  seen: Set<string>,
  done: Set<string>,
  cur: string | null,
  used: [string, string][],
): GraphState {
  return { P: GRAPH_POINTS, E: GRAPH_EDGES, seen: new Set(seen), done: new Set(done), cur, used }
}

function buildBfs(): Frame[] {
  const adj = graphAdjacency()
  const seen = new Set(['A'])
  const done = new Set<string>()
  const queue = ['A']
  const frames: Frame[] = []
  let cur: string | null = null
  const snap = (msg: string, used: [string, string][] = []) =>
    frames.push({ graph: graphState(seen, done, cur, used), aux: { label: 'queue', items: queue.slice() }, msg })
  snap('Start at A. A queue serves nearest nodes first.')
  while (queue.length) {
    cur = queue.shift() as string
    const added: string[] = []
    adj[cur].forEach((v) => {
      if (!seen.has(v)) {
        seen.add(v)
        queue.push(v)
        added.push(v)
      }
    })
    snap(
      `Visit ${cur}${added.length ? `; queue ${added.join(' and ')}.` : '; nothing new.'}`,
      added.map((v) => [cur as string, v]),
    )
    done.add(cur)
  }
  cur = null
  snap('Order: A, B, C, D, E — ring by ring.')
  return frames
}

function buildDfs(): Frame[] {
  const adj = graphAdjacency()
  const seen = new Set<string>()
  const done = new Set<string>()
  const path: string[] = []
  const order: string[] = []
  const frames: Frame[] = []
  let cur: string | null = null
  const snap = (msg: string, used: [string, string][] = []) =>
    frames.push({ graph: graphState(seen, done, cur, used), aux: { label: 'path', items: path.slice() }, msg })
  const visit = (u: string, from: string | null) => {
    seen.add(u)
    path.push(u)
    order.push(u)
    cur = u
    snap(`${from ? `Go deeper: ${from} → ${u}` : `Start at ${u}`}.`, from ? [[from, u]] : [])
    adj[u].forEach((v) => {
      if (!seen.has(v)) visit(v, u)
    })
    done.add(u)
    path.pop()
    cur = path[path.length - 1] || null
    if (path.length) snap(`${u} has nothing new: back to ${cur}.`)
  }
  visit('A', null)
  snap(`Order: ${order.join(', ')} — one branch at a time.`)
  return frames
}

function buildCycle(): Frame[] {
  const nodes = [1, 2, 3, 4, 5, 6]
  const next = (i: number) => (i < 5 ? i + 1 : 2)
  const frames: Frame[] = []
  let slow = 0
  let fast = 0
  let steps = 0
  const snap = (msg: string, met: boolean) =>
    frames.push({
      cells: toCells(nodes, (_v, k) => ({
        t: met && k === slow ? 'found' : k === slow || k === fast ? 'hot' : 'base',
        tag: tags(k === slow ? 'slow' : '', k === fast ? 'fast' : ''),
      })),
      aux: { label: 'link', items: ['6 → 3'] },
      msg,
    })
  snap('Slow moves 1 step, fast moves 2. The last node links back to 3.', false)
  do {
    slow = next(slow)
    fast = next(next(fast))
    steps++
    snap(
      slow === fast ? `They meet at ${nodes[slow]}: there is a cycle.` : `slow at ${nodes[slow]}, fast at ${nodes[fast]}.`,
      slow === fast,
    )
  } while (slow !== fast && steps < 10)
  return frames
}

function buildMerge(): Frame[] {
  const A = [1, 4, 7]
  const B = [2, 3, 8]
  const merged: number[] = []
  const frames: Frame[] = []
  let i = 0
  let j = 0
  const row: (string | number)[] = [...A, '|', ...B]
  const snap = (msg: string) =>
    frames.push({
      cells: toCells(row, (x, k) =>
        x === '|'
          ? { t: 'gap' }
          : k < 3
            ? { t: k === i ? 'hot' : k < i ? 'dim' : 'base', tag: k === i ? 'i' : '' }
            : { t: k - 4 === j ? 'hot' : k - 4 < j ? 'dim' : 'base', tag: k - 4 === j ? 'j' : '' },
      ),
      aux: { label: 'merged', items: merged.slice() },
      msg,
    })
  snap('Compare the fronts of both arrays; take the smaller.')
  while (i < 3 || j < 3) {
    if (j >= 3 || (i < 3 && A[i] <= B[j])) {
      merged.push(A[i])
      i++
    } else {
      merged.push(B[j])
      j++
    }
    snap(`Take ${merged[merged.length - 1]}.`)
  }
  frames[frames.length - 1].msg = 'Merged in one pass: [1, 2, 3, 4, 7, 8].'
  return frames
}

function buildDutchFlag(): Frame[] {
  const a = [2, 0, 2, 1, 1, 0]
  const frames: Frame[] = []
  let lo = 0
  let mid = 0
  let hi = 5
  const snap = (msg: string) =>
    frames.push({
      cells: toCells(a.slice(), (_v, k) => ({
        t: k < lo ? 'found' : k > hi ? 'done' : k === mid ? 'hot' : 'base',
        tag: tags(k === lo ? 'lo' : '', k === mid ? 'mid' : '', k === hi ? 'hi' : ''),
      })),
      msg,
    })
  snap('0s go left of lo, 2s go right of hi; mid scans the middle.')
  while (mid <= hi) {
    if (a[mid] === 0) {
      ;[a[lo], a[mid]] = [a[mid], a[lo]]
      lo++
      mid++
      snap('0: swap to the left zone.')
    } else if (a[mid] === 1) {
      mid++
      snap('1: already in the middle, move on.')
    } else {
      ;[a[mid], a[hi]] = [a[hi], a[mid]]
      hi--
      snap('2: swap to the right zone; check the new value.')
    }
  }
  frames[frames.length - 1].msg = 'Sorted in one pass: [0, 0, 1, 1, 2, 2].'
  return frames
}

export const patterns: Pattern[] = [
  { title: 'Sliding window', cx: 'O(n)', when: 'a contiguous run must be scanned and recomputing it each time is wasteful.', ask: 'max sum of 3 in a row', frames: buildSlidingWindow() },
  { title: 'Two pointers', cx: 'O(n)', when: 'the array is sorted and you look for a pair.', ask: 'pair adding to 10', frames: buildTwoPointers() },
  { title: 'Prefix sum', cx: 'O(1) per query', when: 'you need many range sums from the same array.', ask: 'sum of a[1..4]', frames: buildPrefixSum() },
  { title: 'Hash map counting', cx: 'O(n)', when: 'you count, group or look things up by value.', ask: 'letter counts in "banana"', frames: buildHashCounting() },
  { title: 'Monotonic stack', cx: 'O(n)', when: 'each item needs the next greater or smaller element.', ask: 'next greater element', frames: buildMonotonicStack() },
  { title: 'Graph BFS', cx: 'O(V + E)', when: 'you need the nearest nodes first, or shortest steps.', ask: 'visit in rings from A', frames: buildBfs() },
  { title: 'Graph DFS', cx: 'O(V + E)', when: 'you explore a path fully before backtracking.', ask: 'go deep from A', frames: buildDfs() },
  { title: 'Fast & slow pointers', cx: 'O(n) · O(1) space', when: 'you must detect a cycle without extra memory.', ask: 'does the list loop?', frames: buildCycle() },
  { title: 'Merge two sorted arrays', cx: 'O(n + m)', when: 'two sorted inputs must become one sorted output.', ask: 'merge [1,4,7] and [2,3,8]', frames: buildMerge() },
  { title: 'Dutch national flag', cx: 'O(n) · one pass', when: 'values fall into three groups to sort in place.', ask: 'sort 0s, 1s and 2s', frames: buildDutchFlag() },
]
