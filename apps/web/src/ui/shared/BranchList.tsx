import { branchHash } from '../navigation';

export interface BranchLink {
  slug: string;
  meta: string;
  label: string;
  note?: string;
}

interface BranchListProps {
  target: string;
  label: string;
  items: BranchLink[];
}

export function BranchList({ target, label, items }: BranchListProps) {
  return (
    <ul className="branches" aria-label={label}>
      {items.map(({ slug, meta, label: itemLabel, note }) => (
        <li key={slug}>
          <a className="branch" href={branchHash(target, slug)}>
            <span className="branch__meta">{meta}</span>
            <span className="branch__label">{itemLabel}</span>
            {note && <span className="branch__note">{note}</span>}
            <span className="branch__go" aria-hidden="true">
              ►
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
