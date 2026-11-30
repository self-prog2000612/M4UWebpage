import { useState } from 'react'
import { WHATSAPP_URL } from '../../data/site'
import { patterns } from '../../data/walkthroughs/patterns'
import { useWalkthroughCarousel } from '../../hooks/useWalkthroughCarousel'
import { ControlButton } from '../common/ControlButton'
import { FrameView } from '../visualizer/FrameView'
import './Patterns.css'

export function Patterns() {
  // Hovering the section holds the current step so it can be read.
  const [paused, setPaused] = useState(false)
  const carousel = useWalkthroughCarousel(patterns, { paused })
  const active = patterns[carousel.index]
  const announce = `${active.title}: ${active.frames[carousel.step].msg}`

  return (
    <section
      id="intuition"
      className="patterns container"
      aria-labelledby="patterns-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="patterns__head">
        <div>
          <div className="eyebrow">SEE THE INTUITION</div>
          <h2 id="patterns-title" className="section-title">
            10 patterns, one move at a time
          </h2>
        </div>
        <div className="patterns__nav">
          <span className="patterns__count">
            {carousel.index + 1} / {patterns.length}
          </span>
          <ControlButton aria-label="Previous pattern" onClick={carousel.prev}>
            ←
          </ControlButton>
          <ControlButton aria-label="Next pattern" onClick={carousel.next}>
            →
          </ControlButton>
        </div>
      </div>

      <div className="patterns__tabs" role="tablist" aria-label="Patterns">
        {patterns.map((p, i) => (
          <button
            key={p.title}
            type="button"
            role="tab"
            aria-selected={i === carousel.index}
            className={`patterns__tab ${i === carousel.index ? 'patterns__tab--on' : ''}`}
            onClick={() => carousel.goTo(i)}
          >
            {p.title}
          </button>
        ))}
      </div>

      <div className="patterns__card">
        <div className="patterns__viewport">
          <div className="track" style={{ transform: `translateX(-${carousel.index * 100}%)` }}>
            {patterns.map((p, i) => {
              const step = carousel.stepFor(i)
              const frame = p.frames[step]
              return (
                <div key={p.title} className="patterns__slide" aria-hidden={i !== carousel.index}>
                  <div className="patterns__visual">
                    <FrameView frame={frame} large />
                  </div>
                  <div className="patterns__info">
                    <div className="patterns__kicker">
                      PATTERN {i + 1} · {p.cx}
                    </div>
                    <h3 className="patterns__name">{p.title}</h3>
                    <p className="patterns__when">
                      <strong>Use it when:</strong> {p.when}
                    </p>
                    <p className="patterns__ask">{p.ask}</p>
                    <p className="patterns__msg">{frame.msg}</p>
                    <div className="patterns__step">
                      step {step + 1} / {p.frames.length}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        <div className="patterns__progress">
          <div
            style={{
              width: `${active.frames.length > 1 ? (100 * carousel.step) / (active.frames.length - 1) : 100}%`,
            }}
          />
        </div>
      </div>

      <div className="visually-hidden" aria-live="polite">
        {announce}
      </div>

      <div className="patterns__foot">
        <span>Plays on its own; hover to hold a step, or pick any pattern above.</span>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
          Want to learn these live? Message me →
        </a>
      </div>
    </section>
  )
}
