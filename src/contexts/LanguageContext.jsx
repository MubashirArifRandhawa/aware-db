'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { IntlProvider } from 'next-intl';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [locale, setLocale] = useState('en');
  const [messages, setMessages] = useState(null);

  useEffect(() => {
    // Load saved language from localStorage
    const savedLanguage = localStorage.getItem('contentLanguage');
    if (savedLanguage) {
      loadLanguage(savedLanguage);
    } else {
      loadLanguage('en');
    }
  }, []);

  const loadLanguage = async (language) => {
    try {
      const languageMap = {
        'English': 'en',
        'Urdu': 'ur',
        'Hindi': 'hi',
        'Spanish': 'es',
        'French': 'fr',
        'German': 'de',
        'Arabic': 'ar',
        'Chinese': 'zh'
      };

      const localeCode = languageMap[language] || 'en';
      const msgs = await import(`../../messages/${localeCode}.json`);
      
      setLocale(localeCode);
      setMessages(msgs.default);
      localStorage.setItem('contentLanguage', language);
    } catch (error) {
      console.error('Error loading language:', error);
      // Fallback to English
      const msgs = await import(`../../messages/en.json`);
      setMessages(msgs.default);
      setLocale('en');
    }
  };

  const changeLanguage = (language) => {
    loadLanguage(language);
  };

  if (!messages) {
    return <div>Loading...</div>;
  }

  return (
    <LanguageContext.Provider value={{ locale, changeLanguage }}>
      <IntlProvider locale={locale} messages={messages}>
        {children}
      </IntlProvider>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
