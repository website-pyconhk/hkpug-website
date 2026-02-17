import { describe, it, expect } from 'vitest';
import { getLangFromUrl, useTranslations, getLocalizedPath, getAlternateLocales } from '../../src/i18n/utils';

describe('i18n utilities', () => {
  describe('getLangFromUrl', () => {
    it('should return "en" for English URLs', () => {
      const url = new URL('https://python.hk/en/about');
      expect(getLangFromUrl(url)).toBe('en');
    });

    it('should return "zh-hk" for Chinese URLs', () => {
      const url = new URL('https://python.hk/zh-hk/about');
      expect(getLangFromUrl(url)).toBe('zh-hk');
    });

    it('should return default language for root URLs', () => {
      const url = new URL('https://python.hk/');
      expect(getLangFromUrl(url)).toBe('en');
    });
  });

  describe('useTranslations', () => {
    it('should return English translations', () => {
      const t = useTranslations('en');
      expect(t('nav.home')).toBe('Home');
      expect(t('nav.about')).toBe('About');
    });

    it('should return Chinese translations', () => {
      const t = useTranslations('zh-hk');
      expect(t('nav.home')).toBe('首頁');
      expect(t('nav.about')).toBe('關於我們');
    });

    it('should fallback to key if translation missing', () => {
      const t = useTranslations('en');
      expect(t('nonexistent.key' as any)).toBe('nonexistent.key');
    });
  });

  describe('getLocalizedPath', () => {
    it('should generate English path', () => {
      expect(getLocalizedPath('/about', 'en')).toBe('/en/about');
    });

    it('should generate Chinese path', () => {
      expect(getLocalizedPath('/about', 'zh-hk')).toBe('/zh-hk/about');
    });

    it('should handle paths without leading slash', () => {
      expect(getLocalizedPath('about', 'en')).toBe('/en/about');
    });
  });

  describe('getAlternateLocales', () => {
    it('should return alternate locales for a path', () => {
      const alternates = getAlternateLocales('/en/about');
      expect(alternates).toHaveLength(2);
      expect(alternates.find(a => a.lang === 'en')?.path).toBe('/en/about');
      expect(alternates.find(a => a.lang === 'zh-hk')?.path).toBe('/zh-hk/about');
    });

    it('should handle root path', () => {
      const alternates = getAlternateLocales('/en');
      expect(alternates).toHaveLength(2);
    });
  });
});
