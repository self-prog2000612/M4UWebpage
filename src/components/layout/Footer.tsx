import { LINKEDIN_URL } from '../../data/site'
import './Footer.css'

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div>
          <span className="footer__brand">MENTOR4U</span> · Amit Kumar Mohanty, Founder &amp; Lead Educator
        </div>
        <div className="footer__links">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          {/* Privacy and Terms pages are not part of the design yet — see the v1 open questions. */}
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
        </div>
      </div>
    </footer>
  )
}
