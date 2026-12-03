import { useEffect } from 'react';
import { defaultTitle, owner } from '@/content/site';

/** Sets the document title to "<pageTitle> | <owner>" (or the default title) while mounted. */
export function usePageTitle(pageTitle?: string) {
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} | ${owner.name}` : defaultTitle;
    return () => {
      document.title = defaultTitle;
    };
  }, [pageTitle]);
}
