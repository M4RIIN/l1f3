import { ContactDetails } from '../../domain/portfolio';
import { Section } from '../shared/Section';

interface ContactSectionProps {
  contact: ContactDetails;
}

export function ContactSection({ contact }: ContactSectionProps) {
  return (
    <Section id="contact" number="06" title="Contact" path={['contact']} command="cat telegramme.txt">
      <div className="contact">
        <div className="telegram cut-box">
          <p className="telegram__head">Télégramme · Priorité</p>
          <dl className="telegram__routing">
            <div>
              <dt>De</dt>
              <dd>Marin</dd>
            </div>
            <div>
              <dt>À</dt>
              <dd>Vous</dd>
            </div>
          </dl>
          <p className="telegram__message">{contact.availability}</p>
          <p className="telegram__end">Fin de message</p>
          <a className="telegram__mail" href={`mailto:${contact.email}`}>
            {contact.email}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="contact__panel">
          <dl className="contact__facts">
            <div>
              <dt>Délai</dt>
              <dd>{contact.responseTime}</dd>
            </div>
            <div>
              <dt>Lieu</dt>
              <dd>{contact.location}</dd>
            </div>
          </dl>
          <h3>Pour quoi m’écrire</h3>
          <ul className="contact__topics">
            {contact.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
