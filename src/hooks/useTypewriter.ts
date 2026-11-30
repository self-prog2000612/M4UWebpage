import { useEffect, useState } from 'react'

const TICK_MS = 72
const HOLD_TICKS = 13

/**
 * Types and deletes each phrase in turn. With `animate` false it shows the first phrase.
 */
export function useTypewriter(phrases: readonly string[], animate: boolean): string {
  const [text, setText] = useState(phrases[0])

  useEffect(() => {
    if (!animate) return
    let phraseIndex = 0
    let chars = phrases[0].length
    let deleting = false
    let hold = 0

    const id = window.setInterval(() => {
      const phrase = phrases[phraseIndex]
      if (!deleting) {
        if (chars < phrase.length) chars++
        else if (++hold >= HOLD_TICKS) {
          deleting = true
          hold = 0
        }
      } else if (chars > 0) {
        chars--
      } else {
        phraseIndex = (phraseIndex + 1) % phrases.length
        deleting = false
      }
      setText(phrases[phraseIndex].slice(0, chars))
    }, TICK_MS)

    return () => window.clearInterval(id)
  }, [phrases, animate])

  return animate ? text : phrases[0]
}
