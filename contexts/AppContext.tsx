import React, { createContext, useContext, useState, ReactNode } from 'react';
import translations from '../data/translations.json';

export type Language = 'en' | 'pl';
export type Theme = 'light' | 'dark';

interface AppContextType {
  language: Language;
  theme: Theme;
  setLanguage: (lang: Language) => void;
  setTheme: (th: Theme) => void;
  t: (key: string) => string;
  colors: {
    background: string;
    text: string;
    primary: string;
    secondary: string;
    card: string;
    border: string;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const lightColors = {
  background: '#ffffff',
  text: '#000000',
  primary: '#007AFF',
  secondary: '#5856D6',
  card: '#f5f5f5',
  border: '#e0e0e0',
};

const darkColors = {
  background: '#121212',
  text: '#ffffff',
  primary: '#0A84FF',
  secondary: '#5E5CE6',
  card: '#1e1e1e',
  border: '#333333',
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');
  const [theme, setTheme] = useState<Theme>('light');

  const getNestedTranslation = (obj: any, path: string): string => {
    const keys = path.split('.');
    let value = obj;
    for (const key of keys) {
      value = value?.[key];
      if (value === undefined) return path;
    }
    return value || path;
  };

  const t = (key: string): string => {
    const langData = translations[language as keyof typeof translations];
    return getNestedTranslation(langData, key);
  };

  const colors = theme === 'light' ? lightColors : darkColors;

  return (
    <AppContext.Provider
      value={{
        language,
        theme,
        setLanguage,
        setTheme,
        t,
        colors,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

