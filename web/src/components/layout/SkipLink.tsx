import { useLanguage } from '../../context/LanguageContext';

const labels = { en: 'Skip to main content', ar: 'تخطي إلى المحتوى الرئيسي' };

export function SkipLink() {
  const { locale } = useLanguage();
  return (
    <a
      href="#main"
      className="fixed start-4 top-4 z-[100] -translate-y-20 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white focus:translate-y-0 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-white"
    >
      {labels[locale]}
    </a>
  );
}