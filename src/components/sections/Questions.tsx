import { QUESTIONS } from '../../data/content'
import './sections.css'
import './Questions.css'

export function Questions() {
  return (
    <section className="questions container" aria-labelledby="questions-title">
      <div className="eyebrow">THE QUESTIONS WE ANSWER ON EVERY PROBLEM</div>
      <h2 id="questions-title" className="section-title questions__title">
        Not just the answer — how you get to it
      </h2>
      <div className="grid-4">
        {QUESTIONS.map((q) => (
          <div key={q.n} className="card lift questions__card">
            <div className="mono-kicker">{q.n}</div>
            <h3 className="card__title questions__card-title">{q.title}</h3>
            <p className="card__copy">{q.copy}</p>
            <div className="questions__example">{q.example}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
