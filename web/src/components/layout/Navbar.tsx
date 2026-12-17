import {
  BookOpen,
  FolderKanban,
  GraduationCap,
  Home,
  Languages,
  Layers,
  Mail,
  Moon,
  Sun,
  UserRound,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useState } from 'react';

import { profile } from '../../content';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';

const iconBtn =
  'inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-text-secondary transition-colors hover:bg-bg-muted hover:text-text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

const navIcons: Record<string, LucideIcon> = {
  hero: Home,
  about: UserRound,
  skills: Layers,
  learning: BookOpen,
  projects: FolderKanban,
  education: GraduationCap,
  contact: Mail,
};

export function Navbar() {
  const { copy, locale, toggleLocale } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-border bg-bg-primary/95 backdrop-blur-md transition-shadow ${scrolled ? 'shadow-sm' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-center gap-2 py-3 sm:gap-3">
          <a
            href="#hero"
            className="font-display text-base font-semibold tracking-tight text-text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {profile.name.split(' ')[0]}
          </a>

          <div className="flex shrink-0 items-center gap-1.5 border-s border-border ps-2 sm:ps-3">
            <button
              type="button"
              onClick={toggleTheme}
              className={iconBtn}
              aria-label={
                theme === 'dark' ? copy.theme.switchToLight : copy.theme.switchToDark
              }
            >
              {theme === 'dark' ? (
                <Sun className="size-4" aria-hidden />
              ) : (
                <Moon className="size-4" aria-hidden />
              )}
            </button>
            <button
              type="button"
              onClick={toggleLocale}
              className={`${iconBtn} w-auto gap-1.5 px-3 text-xs font-medium`}
              aria-label={`${copy.language.switchTo}: ${locale === 'en' ? copy.language.ar : copy.language.en}`}
            >
              <Languages className="size-3.5 shrink-0" aria-hidden />
              <span>{locale === 'en' ? copy.language.ar : copy.language.en}</span>
            </button>
          </div>
        </div>

        <nav
          className="scrollbar-none flex items-center justify-center gap-1 overflow-x-auto border-t border-border py-2.5 sm:flex-wrap sm:gap-2 sm:overflow-visible sm:pb-3"
          aria-label="Primary"
        >
          {copy.nav.map((item) => {
            const Icon = navIcons[item.id] ?? Home;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-transparent px-2.5 py-2 text-sm font-medium text-text-secondary transition-colors hover:border-border hover:bg-bg-muted hover:text-text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span
                  className="inline-flex size-8 shrink-0 items-center justify-center rounded-md bg-bg-muted text-accent"
                  aria-hidden
                >
                  <Icon className="size-4" strokeWidth={2} />
                </span>
                <span className="whitespace-nowrap">{item.label}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}