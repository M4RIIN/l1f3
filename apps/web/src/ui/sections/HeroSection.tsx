import { Identity } from '../../domain/portfolio';
import { Portrait } from '../shared/Portrait';
import { entranceStep } from '../shared/entranceStep';

interface HeroSectionProps {
  identity: Identity;
}

export function HeroSection({ identity }: HeroSectionProps) {
  const { firstName, role, tagline, introduction, facts } = identity;

  return (
    <section id="presentation" className="hero" aria-labelledby="titre-principal">
      <div className="wrap hero__grid">
        <div className="hero__text" data-enter>
          <p className="meta meta--spaced" style={entranceStep(0)}>
            Base de connaissances personnelle
          </p>
          <h1 id="titre-principal" style={entranceStep(1)}>
            {firstName},
            <br />
            {role.toLowerCase()}.
          </h1>
          <p className="hero__tagline" style={entranceStep(2)}>
            {tagline}
          </p>
          <p className="hero__intro" style={entranceStep(3)}>
            {introduction}
          </p>
          <div className="hero__actions" style={entranceStep(4)}>
            <a className="button button--primary" href="#contact">
              Écrire à {firstName}
            </a>
            <a className="button" href="#realisations">
              Voir les réalisations
            </a>
          </div>
        </div>
        <div className="hero__portrait" data-enter>
          <div style={entranceStep(2)}>
            <Portrait firstName={firstName} />
          </div>
        </div>
        <dl className="hero__facts" data-enter>
          {facts.map(({ value, label }, index) => (
            <div key={label} style={entranceStep(5 + index)}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
