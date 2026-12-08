import { Identity } from '../../domain/portfolio';
import { Barcode } from '../shared/Barcode';
import { Crosshair } from '../shared/Crosshair';
import { Portrait } from '../shared/Portrait';
import { entranceStep } from '../shared/entranceStep';

interface HeroSectionProps {
  identity: Identity;
}

export function HeroSection({ identity }: HeroSectionProps) {
  const { firstName, role, tagline, introduction, facts } = identity;

  return (
    <section id="presentation" className="hero" aria-labelledby="titre-principal">
      <div className="wrap">
        <div className="sheet" data-enter>
          <div className="sheet__cell sheet__cell--label" style={entranceStep(0)}>
            <span className="meta">Dossier n°</span>
            <strong>001</strong>
          </div>
          <div className="sheet__cell sheet__cell--label" style={entranceStep(0)}>
            <span className="meta">Classe</span>
            <strong>Public</strong>
          </div>
          <div className="sheet__cell sheet__cell--label" style={entranceStep(0)}>
            <span className="meta">Édition</span>
            <strong>2026</strong>
          </div>
          <div className="sheet__cell sheet__cell--code" style={entranceStep(0)}>
            <Barcode />
          </div>

          <div className="sheet__cell sheet__cell--main hero__text">
            <p className="hero__eyebrow" style={entranceStep(1)}>
              <Crosshair />
              <span className="meta meta--signal">Base de connaissances personnelle</span>
            </p>
            <h1 id="titre-principal" style={entranceStep(2)}>
              <span className="hero__name">{firstName}</span>
              <span className="hero__role">{role}</span>
            </h1>
            <p className="hero__tagline" style={entranceStep(3)}>
              {tagline}
            </p>
            <p className="hero__intro" style={entranceStep(4)}>
              {introduction}
            </p>
            <div className="hero__actions" style={entranceStep(5)}>
              <a className="button button--primary" href="#contact">
                Écrire à {firstName}
              </a>
              <a className="button" href="#realisations">
                Ouvrir le journal
              </a>
            </div>
          </div>
          <div className="sheet__cell sheet__cell--portrait" style={entranceStep(3)}>
            <Portrait firstName={firstName} />
          </div>

          {facts.map(({ value, label }, index) => (
            <dl key={label} className="sheet__cell sheet__cell--fact" style={entranceStep(6 + index)}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </dl>
          ))}
        </div>
      </div>
    </section>
  );
}
