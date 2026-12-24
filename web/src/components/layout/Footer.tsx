import { profile } from '../../content';
import { useLanguage } from '../../context/LanguageContext';

export function Footer() {
  const { copy } = useLanguage();

  return (
    <footer className="px-4 py-8 text-sm text-text-secondary sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-[1150px] flex-wrap justify-between gap-x-8 gap-y-2 border-t border-border pt-6">
        <p>
          © {new Date().getFullYear()} {copy.footer.name}
        </p>
        <p>
          {copy.footer.tagline}{' '}
          <a className="font-medium text-accent underline underline-offset-4" href={profile.github}>
            GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}
