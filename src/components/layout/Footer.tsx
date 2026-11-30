import { Link } from 'react-router'
import { privacyPolicy, termsOfUse } from '../../data/legal'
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
          <Link to={privacyPolicy.path}>Privacy</Link>
          <Link to={termsOfUse.path}>Terms</Link>
        </div>
      </div>
    </footer>
  )
}
