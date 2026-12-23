import { Download, Mail } from 'lucide-react';
import { useState } from 'react';

import { profile } from '../../content';
import { useLanguage } from '../../context/LanguageContext';
import { Reveal } from '../ui/Reveal';
import { ButtonLink } from '../ui/Button';
import { IconGithub, IconLinkedin } from '../ui/SocialIcons';
import { Section } from '../layout/Section';

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function Hero() {
  const { copy } = useLanguage();
  const [photoFailed, setPhotoFailed] = useState(false);
  const showPhoto = Boolean(profile.photo) && !photoFailed;

  const social = [
    { href: profile.github, icon: IconGithub, label: 'GitHub' },
    { href: profile.linkedin, icon: IconLinkedin, label: 'LinkedIn' },
    { href: profile.email ? `mailto:${profile.email}` : '', icon: Mail, label: 'Email' },
  ].filter((s) => s.href);

  return (
    <Section id="hero" className="pb-12 pt-32 md:pt-36" ariaLabel="Introduction">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-14">
        <div className="max-w-2xl">
          <Reveal>
            <p className="mb-2 text-sm font-medium text-text-secondary">
              {profile.professionalTitle}
            </p>
            <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-text-primary md:text-5xl">
              {profile.name}
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-5 text-lg font-medium leading-snug text-text-primary md:text-xl">
              {copy.hero.headline}
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-text-secondary">
              {copy.hero.description}
            </p>
          </Reveal>
          <Reveal delay={0.16} className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="#projects" variant="primary">
              {copy.hero.viewProjects}
            </ButtonLink>
            {profile.cvPath ? (
              <ButtonLink
                href={`${import.meta.env.BASE_URL}${profile.cvPath}`}
                variant="secondary"
                download={profile.cvFileName}
                type="application/pdf"
              >
                <Download className="size-4" aria-hidden />
                {copy.hero.downloadCv}
              </ButtonLink>
            ) : null}
          </Reveal>
          {social.length > 0 ? (
            <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-3">
              {social.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-border text-text-secondary transition-colors hover:bg-bg-muted hover:text-text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  aria-label={label}
                >
                  <Icon className="size-5" aria-hidden />
                </a>
              ))}
            </Reveal>
          ) : null}
        </div>

        <Reveal delay={0.1} className="mx-auto lg:mx-0">
          <div className="size-56 overflow-hidden rounded-2xl border border-border bg-bg-muted md:size-64 lg:size-72">
              {showPhoto ? (
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="size-full object-cover"
                  width={320}
                  height={320}
                  onError={() => setPhotoFailed(true)}
                />
              ) : (
                <div
                  className="flex size-full items-center justify-center font-display text-4xl font-semibold text-accent"
                  aria-label={profile.name}
                >
                  {initials(profile.name)}
                </div>
              )}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}