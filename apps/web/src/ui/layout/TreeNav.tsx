import { navigationEntries } from '../navigation';

interface TreeNavProps {
  branchSlugsByTarget: Record<string, string[]>;
  currentTarget: string;
  currentSlug: string | undefined;
}

function glyph(isLast: boolean): string {
  return isLast ? '└─' : '├─';
}

export function TreeNav({ branchSlugsByTarget, currentTarget, currentSlug }: TreeNavProps) {
  return (
    <nav className="tree" aria-label="Arborescence du site">
      <p className="tree__root meta">~/archive</p>
      <ul>
        {navigationEntries.map(({ target }, entryIndex) => {
          const isLastEntry = entryIndex === navigationEntries.length - 1;
          const isCurrent = target === currentTarget;
          const slugs = isCurrent ? branchSlugsByTarget[target] : [];
          return (
            <li key={target}>
              <a href={`#${target}`} aria-current={isCurrent && !currentSlug ? 'page' : undefined}>
                <span aria-hidden="true">{glyph(isLastEntry)} </span>
                {String(entryIndex + 1).padStart(2, '0')} {target}/
              </a>
              {slugs.length > 0 && (
                <ul>
                  {slugs.map((slug, slugIndex) => (
                    <li key={slug}>
                      <a href={`#${target}/${slug}`} aria-current={slug === currentSlug ? 'page' : undefined}>
                        <span aria-hidden="true">
                          {isLastEntry ? '   ' : '│  '}
                          {glyph(slugIndex === slugs.length - 1)}{' '}
                        </span>
                        {slug}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
