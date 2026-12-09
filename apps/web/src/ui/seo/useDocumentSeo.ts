import { useEffect } from 'react';
import { Portfolio } from '../../domain/portfolio';
import { applySeo } from './applySeo';
import { buildPageSeo } from './pageSeo';

export function useDocumentSeo(portfolio: Portfolio, target: string, activeSlug: string | undefined) {
  useEffect(() => {
    const origin = window.location.origin;
    applySeo(buildPageSeo(portfolio, target, activeSlug, origin), origin);
  }, [portfolio, target, activeSlug]);
}
