import { useCallback, useEffect, useState } from 'react'

const STEP_MS = 1200

/** Play / pause / scrub controller for a fixed number of steps. */
export function useStepPlayer(total: number) {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const last = total - 1

  // While playing, advance one step per tick and stop on the final step.
  useEffect(() => {
    if (!playing) return
    const id = window.setTimeout(() => {
      if (step >= last) setPlaying(false)
      else setStep(step + 1)
    }, STEP_MS)
    return () => window.clearTimeout(id)
  }, [playing, step, last])

  const goTo = useCallback(
    (i: number) => {
      setPlaying(false)
      setStep(Math.max(0, Math.min(last, i)))
    },
    [last],
  )

  const togglePlay = useCallback(() => {
    if (!playing && step >= last) setStep(0)
    setPlaying(!playing)
  }, [playing, step, last])

  return { step, last, playing, goTo, togglePlay }
}
