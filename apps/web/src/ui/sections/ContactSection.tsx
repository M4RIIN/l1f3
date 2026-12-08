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
        <div className="contact__content">
          <a className="contact__mail" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <div className="notice" role="note">
            <p className="notice__title">Disponibilité</p>
            <p className="notice__body">{contact.availability}</p>
          </div>
        </div>
        <div className="contact__horizon">
          <PerspectiveGrid />
        </div>
      </div>
    </Section>
  );
}
