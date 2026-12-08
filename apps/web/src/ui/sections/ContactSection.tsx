import { ContactDetails } from '../../domain/portfolio';
import { PerspectiveGrid } from '../shared/PerspectiveGrid';

interface ContactSectionProps {
  contact: ContactDetails;
}

export function ContactSection({ contact }: ContactSectionProps) {
  return (
    <section id="contact" className="hud hud--contact" aria-labelledby="contact-titre">
      <div className="hud-panel hud__list">
        <h2 id="contact-titre" className="hud-panel__caption">
          Contact
        </h2>
        <dl className="readouts">
          <div>
            <dt>Délai</dt>
            <dd>{contact.responseTime}</dd>
          </div>
          <div>
            <dt>Lieu</dt>
            <dd>{contact.location}</dd>
          </div>
          <div>
            <dt>Statut</dt>
            <dd>{contact.availability}</dd>
          </div>
        </dl>
      </div>
      <div className="hud-panel hud__visual contact__horizon">
        <p className="hud-panel__caption">Signal</p>
        <PerspectiveGrid />
      </div>
      <div className="hud-panel hud__detail">
        <p className="hud-panel__caption">Télégramme · Priorité</p>
        <div className="telegram cut-box">
          <p className="telegram__message">{contact.availability}</p>
          <a className="telegram__mail" href={`mailto:${contact.email}`}>
            {contact.email}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        <h3 className="detail-title">Pour quoi m’écrire</h3>
        <ul className="contact__topics">
          {contact.topics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
