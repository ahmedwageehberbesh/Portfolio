import { useEffect, useState } from 'react';

import { parseCaseStudyRoute, type CaseStudyRoute } from '../content/case-studies';

const readRoute = () => parseCaseStudyRoute(window.location.hash);

export function useCaseStudyRoute(): CaseStudyRoute | null {
  const [route, setRoute] = useState<CaseStudyRoute | null>(readRoute);

  useEffect(() => {
    const onHashChange = () => setRoute(readRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return route;
}
