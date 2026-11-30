import { COACHING_FACTS, TRACKS } from '../../data/content'
import './Coaching.css'

export function Coaching() {
  return (
    <section id="coaching" className="band-surface" aria-labelledby="coaching-title">
      <div className="coaching container">
        <h2 id="coaching-title" className="section-title coaching__title">
          How coaching is arranged
        </h2>
        <div className="coaching__tracks">
          {TRACKS.map((track) => (
            <div key={track.kicker} className="coaching__track">
              <div className="mono-kicker coaching__kicker">{track.kicker}</div>
              <h3 className="coaching__track-title">{track.title}</h3>
              <p className="coaching__track-copy">{track.copy}</p>
            </div>
          ))}
        </div>
        <div className="coaching__facts">
          {COACHING_FACTS.map((fact) => (
            <div key={fact.title}>
              <div className="coaching__fact-title">{fact.title}</div>
              <div className="coaching__fact-copy">{fact.copy}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
