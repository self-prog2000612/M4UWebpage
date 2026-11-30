import { REVIEWS } from '../../data/content'
import './Reviews.css'

export function Reviews() {
  // The list is doubled so the marquee can loop seamlessly; the copy is hidden from assistive tech.
  const loop = [...REVIEWS, ...REVIEWS]
  return (
    <section id="reviews" className="band-dark" aria-labelledby="reviews-title">
      <div className="reviews__head container">
        <div className="eyebrow reviews__eyebrow">REVIEWS</div>
        <h2 id="reviews-title" className="section-title">
          From students and parents
        </h2>
      </div>
      <div className="reviews__wrap" role="region" aria-label="Student and parent reviews, scrolling. Hover to pause." tabIndex={0}>
        <div className="reviews__marquee">
          {loop.map((r, i) => (
            <figure key={i} className="reviews__card" aria-hidden={i >= REVIEWS.length}>
              <figcaption className="reviews__tag">{r.tag}</figcaption>
              <blockquote className="reviews__quote">“{r.quote}”</blockquote>
              <div className="reviews__who">
                <div className="reviews__avatar" aria-hidden="true" />
                <div>{r.who}</div>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
