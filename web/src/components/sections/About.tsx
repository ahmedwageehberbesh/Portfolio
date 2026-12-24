import { useState } from 'react';

import { profile } from '../../content';
import { useLanguage } from '../../context/LanguageContext';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';

export function About() {
  const { copy } = useLanguage();
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <Section id="about" ariaLabel={copy.about.title}>
      <div className="grid items-start gap-10 md:grid-cols-[17rem_1fr] md:gap-14 lg:grid-cols-[21rem_1fr]">
        {photoFailed ? null : (
          <div className="relative aspect-[4/5] w-full max-w-72 overflow-hidden rounded-t-[4rem] rounded-b-lg bg-bg-muted md:max-w-none">
            {/* Crops the full photo in public/images to head and shoulders. */}
            <img
              src={`${import.meta.env.BASE_URL}${profile.photo}`}
              alt={copy.footer.name}
              width={960}
              height={1280}
              loading="lazy"
              className="absolute left-[-68%] top-[-46%] h-auto w-[222%] max-w-none"
              onError={() => setPhotoFailed(true)}
            />
          </div>
        )}
        <div>
          <SectionHeading title={copy.about.title} />
          <div className="-mt-4 flex max-w-2xl flex-col gap-5 md:-mt-8">
            {copy.about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-text-secondary first:text-lg first:text-text-primary">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
