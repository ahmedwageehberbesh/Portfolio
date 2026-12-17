import { profile } from '../../content';
import { useLanguage } from '../../context/LanguageContext';

export function Footer() {
  const { copy } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border px-4 py-10 md:px-8 lg:px-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 text-center text-sm text-text-secondary md:flex-row md:items-center md:justify-between md:text-start">
        <p>
          © {year} {profile.name}. {copy.footer.tagline}
        </p>
        <p className="text-text-secondary/80">{profile.professionalTitle}</p>
      </div>
    </footer>
  );
}