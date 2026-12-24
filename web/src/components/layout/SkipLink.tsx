import { useLanguage } from '../../context/LanguageContext';

const labels = { en: 'Skip to main content', ar: 'تخطي إلى المحتوى الرئيسي' };

export function SkipLink() {
  const { locale } = useLanguage();
  return (
    <a
      href="#main"
      onClick={(event) => {
        // The hash is the router, so "#main" would leave an open case study.
        event.preventDefault();
        const main = document.getElementById('main');
        main?.focus({ preventScroll: true });
        main?.scrollIntoView();
      }}
      className="fixed start-4 top-4 z-[100] -translate-y-24 rounded-md bg-seat px-4 py-2 text-sm font-semibold text-ink focus:translate-y-0"
    >
      {labels[locale]}
    </a>
  );
}
