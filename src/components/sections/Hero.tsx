import { Fragment } from 'react'
import { APPROACH_STEPS, HERO_FACTS, HERO_PHRASES } from '../../data/content'
import { WHATSAPP_URL } from '../../data/site'
import { problems } from '../../data/walkthroughs/problems'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useTypewriter } from '../../hooks/useTypewriter'
import { useWalkthroughCarousel } from '../../hooks/useWalkthroughCarousel'
import { ControlButton } from '../common/ControlButton'
import { WhatsAppIcon } from '../common/icons'
import { FrameView } from '../visualizer/FrameView'
import './Hero.css'

export function Hero() {
  const reduced = useReducedMotion()
  const typed = useTypewriter(HERO_PHRASES, !reduced)
  const carousel = useWalkthroughCarousel(problems)
  const active = problems[carousel.index]
  const announce = `${active.title}: ${active.frames[carousel.step].msg}`

  return (
    <section id="top" className="hero container">
      <div className="hero__copy">
        <div className="hero__eyebrow">
          <span className="live-dot" aria-hidden="true" />
          LIVE · 1:1 · DSA + LEETCODE
        </div>
        <h1
          className="hero__heading"
          aria-label="One-to-one DSA coaching, LeetCode practice, and first-principles problem solving"
        >
          <span className="hero__rotator" aria-hidden="true">
            {typed}
            <span className="hero__caret" />
          </span>
        </h1>
        <p className="hero__summary">
          Live one-to-one DSA coaching built around real LeetCode-style problems. Learn from first principles:
          understand what the problem is asking, build an approach, compare alternatives, and reason about why the
          optimal solution works — including its time and space trade-offs — before writing the final code.
        </p>

        <div className="approach" role="group" aria-label="The learning process: Brute Force, then Better, then Optimal">
          <div className="approach__kicker">HOW WE THINK THROUGH A PROBLEM</div>
          <div className="approach__steps" aria-hidden="true">
            {APPROACH_STEPS.map((step, i) => (
              <Fragment key={step.number}>
                {i > 0 && <span className="approach__arrow">→</span>}
                <div className={`approach__stage approach__stage--${i + 1}`}>
                  <span className="approach__number">{step.number}</span>
                  <strong>{step.title}</strong>
                  <small>{step.copy}</small>
                </div>
              </Fragment>
            ))}
          </div>
        </div>

        <div className="hero__facts">
          {HERO_FACTS.map((fact) => (
            <div key={fact.title}>
              <div className="hero__fact-title">{fact.title}</div>
              <div className="hero__fact-copy">{fact.copy}</div>
            </div>
          ))}
        </div>

        <a className="hero__cta" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon size={21} />
          Discuss your learning goals on WhatsApp
        </a>
        <p className="hero__cta-note">
          Students and parents can message directly. The message is pre-written; nothing is sent until you press send.
        </p>
      </div>

      <div className="live-card">
        <div className="live-card__bar">
          <span className="live-dot live-card__dot" aria-hidden="true" />
          <span className="live-card__label">LIVE CLASS</span>
          <span className="live-card__who">· You &amp; Amit · shared whiteboard</span>
          <span className="live-card__count">
            {carousel.index + 1} / {problems.length}
          </span>
        </div>

        <div className="live-card__viewport">
          <div className="track" style={{ transform: `translateX(-${carousel.index * 100}%)` }}>
            {problems.map((problem, i) => {
              const step = carousel.stepFor(i)
              return (
                <div key={problem.title} className="live-card__slide" aria-hidden={i !== carousel.index}>
                  <div className="live-card__head">
                    <div>
                      <div className="live-card__pattern">{problem.pattern}</div>
                      <div className="live-card__title">{problem.title}</div>
                    </div>
                    <div className="live-card__cx">{problem.cx}</div>
                  </div>
                  <div className="live-card__ask">{problem.ask}</div>
                  <div className="live-card__stage">
                    <FrameView frame={problem.frames[step]} />
                  </div>
                  <div className="live-card__msg">
                    <strong>
                      Step {step + 1} of {problem.frames.length}:
                    </strong>{' '}
                    {problem.frames[step].msg}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="live-card__progress">
          <div
            style={{
              width: `${active.frames.length > 1 ? (100 * carousel.step) / (active.frames.length - 1) : 100}%`,
            }}
          />
        </div>

        <div className="live-card__controls">
          <ControlButton aria-label="Previous problem" onClick={carousel.prev}>
            ←
          </ControlButton>
          <div className="live-card__dots">
            {problems.map((problem, i) => (
              <button
                key={problem.title}
                type="button"
                className={`live-card__pip ${i === carousel.index ? 'live-card__pip--on' : ''}`}
                aria-label={problem.title}
                aria-current={i === carousel.index}
                title={problem.title}
                onClick={() => carousel.goTo(i)}
              />
            ))}
          </div>
          <ControlButton aria-label="Next problem" onClick={carousel.next}>
            →
          </ControlButton>
        </div>

        <div className="visually-hidden" aria-live="polite">
          {announce}
        </div>
      </div>
    </section>
  )
}
