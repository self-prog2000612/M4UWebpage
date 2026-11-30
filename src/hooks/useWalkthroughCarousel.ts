import { useCallback, useEffect, useState } from 'react'
import { useReducedMotion } from './useReducedMotion'

const STEP_MS = 1200
const HOLD_STEPS = 2

interface Options {
  /** Stop auto-advancing (e.g. while the visitor hovers the section). */
  paused?: boolean
}

/**
 * Auto-plays through a list of walkthroughs: steps through each one's frames,
 * holds on the last frame, then moves to the next walkthrough.
 * With reduced motion it never auto-plays and always shows the final frame.
 */
export function useWalkthroughCarousel(items: readonly { frames: readonly unknown[] }[], { paused = false }: Options = {}) {
  const reduced = useReducedMotion()
  const [state, setState] = useState({ index: 0, step: 0, hold: 0 })

  useEffect(() => {
    if (reduced || paused) return
    const id = window.setInterval(() => {
      setState((s) => {
        const lastStep = items[s.index].frames.length - 1
        if (s.step < lastStep) return { ...s, step: s.step + 1 }
        if (s.hold < HOLD_STEPS) return { ...s, hold: s.hold + 1 }
        return { index: (s.index + 1) % items.length, step: 0, hold: 0 }
      })
    }, STEP_MS)
    return () => window.clearInterval(id)
  }, [items, reduced, paused])

  const goTo = useCallback(
    (i: number) => setState({ index: (i + items.length) % items.length, step: 0, hold: 0 }),
    [items.length],
  )

  const lastStepOf = (i: number) => items[i].frames.length - 1
  const step = reduced ? lastStepOf(state.index) : Math.min(state.step, lastStepOf(state.index))

  return {
    index: state.index,
    step,
    goTo,
    next: () => goTo(state.index + 1),
    prev: () => goTo(state.index - 1),
    /** step to show for slide `i` — only the active slide animates */
    stepFor: (i: number) => (i === state.index ? step : reduced ? lastStepOf(i) : 0),
  }
}
