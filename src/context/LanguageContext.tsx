import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

type Lang = 'en' | 'ar';

interface LanguageContextType {
  lang: Lang;
  toggleLang: () => void;
  t: (en: string, ar: string) => string;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  toggleLang: () => {},
  t: (en: string) => en,
  isRtl: false,
});

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('noor_lang');
    return saved === 'ar' ? 'ar' : 'en';
  });

  const isRtl = lang === 'ar';

  const toggleLang = useCallback(() => {
    setLang(prev => prev === 'en' ? 'ar' : 'en');
  }, []);

  const t = useCallback((en: string, ar: string) => {
    return lang === 'ar' ? ar : en;
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('noor_lang', lang);
    const html = document.documentElement;
    html.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    html.setAttribute('lang', lang);
    document.title = isRtl
      ? 'نور الشفاء العربي | الأدوية والمعدات الطبية'
      : 'Noor Alshifa Alarabi | Medicines & Medical Equipment';
  }, [lang, isRtl]);

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t, isRtl }}>
      {children}
    </LanguageContext.Provider>
  );
};
