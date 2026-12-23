import { useEffect, useState } from 'react';

import { parseCaseStudyRoute, type CaseStudyId } from '../content/case-studies';

function readRoute(): CaseStudyId | null {
  if (typeof window === 'undefined') return null;
  return parseCaseStudyRoute(window.location.hash);
}

export function useCaseStudyRoute(): CaseStudyId | null {
  const [id, setId] = useState<CaseStudyId | null>(readRoute);

  useEffect(() => {
    const onHashChange = () => setId(readRoute());
    window.addEventListener('hashchange', onHashChange);
    onHashChange();
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return id;
}