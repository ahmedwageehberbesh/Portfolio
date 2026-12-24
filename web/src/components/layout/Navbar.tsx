import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';

import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';

const control =
  'inline-flex h-11 min-w-11 shrink-0 items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-bg-muted';

/** Id of the home section currently under the header, or null on other pages. */
function useCurrentSection(ids: string[], enabled: boolean) {
  const [current, setCurrent] = useState<string | null>(null);
  const key = ids.join();

  useEffect(() => {
    if (!enabled) {
      setCurrent(null);
      return;
    }
    const update = () => {
      const line = window.innerHeight * 0.35;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      const reached = key
        .split(',')
        .filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line);
      setCurrent(atEnd ? key.split(',').at(-1)! : (reached.at(-1) ?? null));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [key, enabled]);

  return current;
}

export function Navbar({ onHome }: { onHome: boolean }) {
  const { copy, locale, toggleLocale } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const current = useCurrentSection(
    copy.nav.map((item) => item.id),
    onHome,
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      document.getElementById('menu-toggle')?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg-primary px-4 sm:px-6 lg:px-10">
      <div className="mx-auto flex h-16 max-w-[1150px] items-center gap-1">
        <a href="#hero" className="me-auto text-lg font-bold">
          {copy.footer.name}
        </a>

        <nav
          id="primary-nav"
          aria-label={copy.navLabels.primary}
          className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col border-b border-border bg-bg-primary px-4 py-3 sm:px-6 md:static md:me-3 md:flex md:flex-row md:border-0 md:p-0`}
        >
          {copy.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              aria-current={current === item.id ? 'location' : undefined}
              className="px-3 py-3 text-base font-medium text-text-secondary underline-offset-8 transition-colors hover:text-text-primary aria-[current]:text-text-primary aria-[current]:underline aria-[current]:decoration-seat aria-[current]:decoration-4 md:py-2 md:text-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={toggleLocale}
          className={`${control} px-3`}
          lang={locale === 'en' ? 'ar' : 'en'}
        >
          {locale === 'en' ? copy.language.ar : copy.language.en}
        </button>
        <button
          type="button"
          onClick={toggleTheme}
          className={control}
          aria-label={theme === 'dark' ? copy.theme.switchToLight : copy.theme.switchToDark}
        >
          {theme === 'dark' ? <Sun className="size-5" aria-hidden /> : <Moon className="size-5" aria-hidden />}
        </button>
        <button
          id="menu-toggle"
          type="button"
          onClick={() => setOpen(!open)}
          className={`${control} md:hidden`}
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? copy.navLabels.closeMenu : copy.navLabels.openMenu}
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </div>
    </header>
  );
}
