import { CREDENTIALS } from '../../data/content'
import './CredentialsStrip.css'

export function CredentialsStrip() {
  return (
    <section className="band-surface" aria-label="Credentials">
      <div className="credentials container">
        {CREDENTIALS.map((item) => (
          <div key={item.title}>
            <div className="credentials__title">{item.title}</div>
            <div className="credentials__copy">{item.copy}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
