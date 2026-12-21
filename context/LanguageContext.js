import React, { createContext, useContext } from 'react';
import { useUserPreference } from './ThemeContext';
import { translations } from '../constants/translations';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useUserPreference('language', 'fr');
  const t = (key) => translations[language]?.[key] ?? key;
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
