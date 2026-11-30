import { VS_COACH, VS_COURSE } from '../../data/content'
import './WhyOneOnOne.css'

export function WhyOneOnOne() {
  return (
    <section className="band-surface" aria-labelledby="why-title">
      <div className="why container">
        <div className="eyebrow">WHY ONE-ON-ONE</div>
        <h2 id="why-title" className="section-title why__title">
          A course gives you answers.
          <br />A coach changes how you think.
        </h2>
        <div className="why__grid">
          <div className="why__panel">
            <h3 className="why__label why__label--muted">Recorded courses</h3>
            <ul className="why__list">
              {VS_COURSE.map((item) => (
                <li key={item} className="why__item why__item--muted">
                  <span aria-hidden="true">–</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="why__panel why__panel--accent">
            <h3 className="why__label why__label--accent">Live 1:1 coaching with MENTOR4U</h3>
            <ul className="why__list">
              {VS_COACH.map((item) => (
                <li key={item} className="why__item">
                  <span className="why__tick" aria-hidden="true">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
