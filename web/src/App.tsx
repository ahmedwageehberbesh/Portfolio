import { useEffect, useRef } from 'react';

import { ProjectCaseStudy } from './components/case-study/ProjectCaseStudy';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { SkipLink } from './components/layout/SkipLink';
import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';
import { Education } from './components/sections/Education';
import { Hero } from './components/sections/Hero';
import { LearningRoadmap } from './components/sections/LearningRoadmap';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';
import { getCaseStudy } from './content/case-studies';
import { useLanguage } from './context/LanguageContext';
import { useCaseStudyRoute } from './hooks/useCaseStudyRoute';

export default function App() {
  const route = useCaseStudyRoute();
  const { locale, copy } = useLanguage();
  const id = route?.id ?? null;
  const section = route?.section ?? null;
  const previousId = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    document.title = id
      ? `${getCaseStudy(id, locale).hero.title} | ${copy.footer.name}`
      : copy.meta.title;
  }, [id, locale, copy]);

  useEffect(() => {
    const firstLoad = previousId.current === undefined;
    const pageChanged = previousId.current !== id;
    previousId.current = id;

    // Moving between home sections is ordinary anchor scrolling; the browser handles it.
    if (!pageChanged && !section) return;

    // The target did not exist when the browser handled the hash, so scroll now that it does.
    const targetId = id ? section : window.location.hash.slice(1);
    const target = targetId ? document.getElementById(targetId) : null;
    if (target) target.scrollIntoView({ behavior: pageChanged ? 'instant' : undefined });
    else if (!firstLoad) window.scrollTo({ top: 0, behavior: 'instant' });

    if (pageChanged && !firstLoad) document.getElementById('main')?.focus({ preventScroll: true });

    if (!target || document.fonts.status !== 'loading') return;

    // The web font changes text heights when it arrives, which moves the target. Scroll to it
    // again, unless the visitor has started scrolling on their own.
    const cancel = new AbortController();
    for (const type of ['wheel', 'touchmove', 'keydown', 'pointerdown']) {
      window.addEventListener(type, () => cancel.abort(), { signal: cancel.signal, passive: true });
    }
    void document.fonts.ready.then(() => {
      if (!cancel.signal.aborted) target.scrollIntoView();
      cancel.abort();
    });
    return () => cancel.abort();
  }, [id, section]);

  return (
    <>
      <SkipLink />
      <Navbar onHome={!id} />
      <main id="main" tabIndex={-1}>
        {id ? (
          <ProjectCaseStudy id={id} />
        ) : (
          <>
            <Hero />
            <Projects />
            <Skills />
            <About />
            <Education />
            <LearningRoadmap />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
