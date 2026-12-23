import { useEffect } from 'react';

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
import { useCaseStudyRoute } from './hooks/useCaseStudyRoute';

export default function App() {
  const caseStudyId = useCaseStudyRoute();

  useEffect(() => {
    if (caseStudyId) window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [caseStudyId]);

  return (
    <>
      <SkipLink />
      <Navbar />
      {caseStudyId ? (
        <main id="main">
          <ProjectCaseStudy id={caseStudyId} />
        </main>
      ) : (
        <main id="main">
          <Hero />
          <About />
          <Skills />
          <LearningRoadmap />
          <Projects />
          <Education />
          <Contact />
        </main>
      )}
      <Footer />
    </>
  );
}