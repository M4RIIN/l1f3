import { ContactDetails } from '../../domain/portfolio';
import { PerspectiveGrid } from '../shared/PerspectiveGrid';
import { Section } from '../shared/Section';

interface ContactSectionProps {
  contact: ContactDetails;
}

export function ContactSection({ contact }: ContactSectionProps) {
  return (
    <Section id="contact" number="05" title="Contact">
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
        <div className="contact__horizon">
          <PerspectiveGrid />
        </div>
      </div>
    </Section>
  );
}
