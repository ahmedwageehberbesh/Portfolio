import { useLanguage } from '../../context/LanguageContext';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';

export function About() {
  const { copy } = useLanguage();

  return (
    <Section id="about" className="border-t border-border bg-bg-muted" ariaLabel={copy.about.title}>
      <SectionHeading title={copy.about.title} />
      <div className="flex max-w-3xl flex-col gap-6">
        {copy.about.paragraphs.map((paragraph, index) => (
          <Reveal key={index} delay={index * 0.06}>
            <p className="text-lg leading-relaxed text-text-secondary">{paragraph}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}