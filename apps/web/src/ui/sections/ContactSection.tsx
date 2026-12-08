import { ContactDetails } from '../../domain/portfolio';
import { Section } from '../shared/Section';

interface ContactSectionProps {
  contact: ContactDetails;
}

export function ContactSection({ contact }: ContactSectionProps) {
  return (
    <Section id="contact" number="05" title="Contact">
      <p className="contact__availability">{contact.availability}</p>
      <a className="contact__mail" href={`mailto:${contact.email}`}>
        {contact.email}
      </a>
    </Section>
  );
}
