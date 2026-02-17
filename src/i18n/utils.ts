import { ui, type Language, defaultLang, languages } from './ui';

export function getLangFromUrl(url: URL): Language {
  const [, lang] = url.pathname.split('/');
  if (lang in languages) return lang as Language;
  return defaultLang;
}

export function useTranslations(lang: Language) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
    return ui[lang][key] || ui[defaultLang][key] || key;
  };
}

export function getLocalizedPath(path: string, lang: Language): string {
  // Remove leading slash if present
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `/${lang}/${cleanPath}`;
}

export function getAlternateLocales(currentPath: string): { lang: Language; path: string }[] {
  const pathWithoutLocale = currentPath.replace(/^\/(en|zh-hk)/, '') || '/';
  return Object.keys(languages).map((lang) => ({
    lang: lang as Language,
    path: `/${lang}${pathWithoutLocale === '/' ? '' : pathWithoutLocale}`,
  }));
}
