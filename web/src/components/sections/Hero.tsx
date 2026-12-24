import { Download } from 'lucide-react';

import { profile } from '../../content';
import { useLanguage } from '../../context/LanguageContext';
import { BookingDemo } from '../booking-demo/BookingDemo';
import { Section } from '../layout/Section';
import { ButtonLink } from '../ui/Button';

export function Hero() {
  const { copy } = useLanguage();

  return (
    <Section id="hero" className="pb-16 pt-10 md:pb-24 md:pt-16">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_minmax(0,34rem)] lg:gap-14">
        <div>
          <h1 className="text-4xl font-extrabold ltr:leading-[1.15] ltr:tracking-tight sm:text-5xl">
            {copy.hero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-text-secondary md:text-lg">{copy.hero.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="#projects">{copy.hero.viewProjects}</ButtonLink>
            <ButtonLink
              href={`${import.meta.env.BASE_URL}${profile.cvPath}`}
              variant="secondary"
              download={profile.cvFileName}
            >
              <Download className="size-4" aria-hidden />
              {copy.hero.downloadCv}
            </ButtonLink>
            <a
              href="#contact"
              className="inline-flex min-h-11 items-center px-2 text-sm font-semibold underline underline-offset-4"
            >
              {copy.hero.contact}
            </a>
          </div>
        </div>
        <BookingDemo />
      </div>
    </Section>
  );
}
