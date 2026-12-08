import { Identity } from '../../domain/portfolio';
import { Barcode } from '../shared/Barcode';
import { Portrait } from '../shared/Portrait';
import { entranceStep } from '../shared/entranceStep';

interface HeroSectionProps {
  identity: Identity;
}

const DOSSIER_LABELS = [
  { label: 'Dossier n°', value: '001' },
  { label: 'Classe', value: 'Public' },
  { label: 'Édition', value: '2026' },
];

export function HeroSection({ identity }: HeroSectionProps) {
  const { firstName, role, tagline, introduction, facts } = identity;

  return (
    <section id="presentation" className="hud hud--cover" aria-labelledby="titre-principal" data-enter>
      <div className="hud-panel cover__identity" style={entranceStep(0)}>
        <p className="hud-panel__caption">Identité</p>
        <h1 id="titre-principal">
          <span className="hero__name">{firstName}</span>
          <span className="hero__role">{role}</span>
        </h1>
        <p className="hero__tagline">{tagline}</p>
        <dl className="readouts">
          {DOSSIER_LABELS.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <Barcode />
      </div>
      <div className="hud-panel cover__portrait" style={entranceStep(2)}>
        <Portrait firstName={firstName} />
      </div>
      <div className="hud-panel cover__stats" style={entranceStep(4)}>
        <p className="hud-panel__caption">Statistiques</p>
        <dl className="stat-rows">
          {facts.map(({ value, label }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="hero__intro">{introduction}</p>
        <div className="hero__actions">
          <a className="button button--primary" href="#contact">
            Écrire à {firstName}
          </a>
          <a className="button" href="#projets">
            Voir les projets
          </a>
        </div>
      </div>
    </section>
  );
}
