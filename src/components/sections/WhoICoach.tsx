import { AUDIENCES } from '../../data/content'
import './sections.css'
import './WhoICoach.css'

export function WhoICoach() {
  return (
    <section id="who" className="who container" aria-labelledby="who-title">
      <h2 id="who-title" className="section-title who__title">
        Who I coach
      </h2>
      <p className="who__lead">
        Different starting points, the same standard: you understand every solution well enough to explain it.
      </p>
      <div className="grid-4">
        {AUDIENCES.map((a) => (
          <div key={a.title} className="card lift">
            <div className="mono-kicker who__kicker">{a.kicker}</div>
            <h3 className="card__title who__card-title">{a.title}</h3>
            <p className="card__copy">{a.copy}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
