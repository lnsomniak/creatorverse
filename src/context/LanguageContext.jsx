import { createContext, useContext, useState, useEffect } from 'react';
import { translations, languages, languageNames } from '../translations!/translations';

const STORAGE_KEY = 'creatorverse-language';

const LanguageContext = createContext();

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && languages.includes(saved)) {
      return saved;
    }
  } catch {}
  return 'en';
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
    }
  }, [language]);

  const cycleLanguage = () => {
    const currentIndex = languages.indexOf(language);
    const nextIndex = (currentIndex + 1) % languages.length;
    setLanguage(languages[nextIndex]);
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  const currentLanguageName = languageNames[language];
  const nextLanguageName = languageNames[languages[(languages.indexOf(language) + 1) % languages.length]];

  return (
    <LanguageContext.Provider value={{ language, cycleLanguage, t, currentLanguageName, nextLanguageName }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
