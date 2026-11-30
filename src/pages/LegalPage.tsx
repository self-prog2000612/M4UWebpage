import { useEffect } from 'react'
import { Link } from 'react-router'
import type { LegalDocument } from '../data/legal'
import './LegalPage.css'

const SITE_TITLE = 'MENTOR4U'

export function LegalPage({ doc }: { doc: LegalDocument }) {
  useEffect(() => {
    const previous = document.title
    document.title = `${doc.title} — ${SITE_TITLE}`
    return () => {
      document.title = previous
    }
  }, [doc.title])

  return (
    <article className="legal">
      <Link className="legal__back" to="/">
        ← Back to home
      </Link>
      <h1 className="legal__title">{doc.title}</h1>
      <p className="legal__updated">Last updated {doc.updated}</p>
      <p className="legal__intro">{doc.intro}</p>
      {doc.sections.map((section) => (
        <section key={section.heading} className="legal__section">
          <h2>{section.heading}</h2>
          {section.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
    </article>
  )
}
