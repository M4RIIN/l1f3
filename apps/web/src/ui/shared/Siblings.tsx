import { branchHash } from '../navigation';

export interface SiblingLink {
  slug: string;
  meta: string;
}

interface SiblingsProps {
  target: string;
  items: SiblingLink[];
  currentSlug: string;
}

export function Siblings({ target, items, currentSlug }: SiblingsProps) {
  return (
    <nav className="siblings" aria-label="Autres entrées de la rubrique">
      <p className="siblings__prompt meta">$ ls ../</p>
      <ul>
        {items.map(({ slug, meta }) => (
          <li key={slug}>
            <a href={branchHash(target, slug)} aria-current={slug === currentSlug ? 'page' : undefined}>
              <span>{slug}</span>
              <span>{meta}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
