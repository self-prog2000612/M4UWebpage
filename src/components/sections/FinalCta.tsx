import { WHATSAPP_MESSAGE, WHATSAPP_URL } from '../../data/site'
import { WhatsAppIcon } from '../common/icons'
import './FinalCta.css'

export function FinalCta() {
  return (
    <section className="band-dark" aria-labelledby="cta-title">
      <div className="cta">
        <div className="cta__eyebrow">
          <span className="live-dot" aria-hidden="true" />
          LIVE ONE-ON-ONE DSA COACHING
        </div>
        <h2 id="cta-title" className="cta__title">
          Your first algorithm, traced together.
        </h2>
        <p className="cta__lead">
          Students or parents: message me with where you are and where you want to be. I'll reply personally and
          we'll plan the first class.
        </p>
        <a className="cta__button" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon size={22} />
          Discuss your learning goals on WhatsApp
        </a>
        <div className="cta__preview">
          <div className="cta__preview-label">PRE-FILLED MESSAGE · edit before sending</div>
          <p>{WHATSAPP_MESSAGE}</p>
        </div>
      </div>
    </section>
  )
}
