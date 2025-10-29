import { DEFAULT_LANGUAGE, LANGUAGE_STORAGE_KEY, RTL_LANGUAGES } from './config';

// Import all locale files
import en from './locales/en.json';
import te from './locales/te.json';
import hi from './locales/hi.json';
import ta from './locales/ta.json';
import es from './locales/es.json';
import fr from './locales/fr.json';
import ar from './locales/ar.json';

export const translations = { en, te, hi, ta, es, fr, ar };

// Re-export DEFAULT_LANGUAGE for use in other files
export { DEFAULT_LANGUAGE, LANGUAGE_STORAGE_KEY, RTL_LANGUAGES };

export const getTranslation = (language, key) => {
  console.log(`Getting translation for language: ${language}, key: ${key}`);
  
  const lang = translations[language] || translations[DEFAULT_LANGUAGE];
  console.log('Available languages:', Object.keys(translations));
  
  if (!lang) {
    console.error(`Language ${language} not found in translations`);
    return key;
  }
  
  const keys = key.split('.');
  let value = lang;
  
  for (const k of keys) {
    value = value?.[k];
    if (value === undefined) {
      console.warn(`Translation key "${key}" not found in language "${language}"`);
      break;
    }
  }
  
  const result = value !== undefined ? value : translations[DEFAULT_LANGUAGE][key] || key;
  console.log(`Translation result: ${result}`);
  return result;
};

export const detectBrowserLanguage = () => {
  const browserLang = navigator.language.split('-')[0];
  const detected = Object.keys(translations).includes(browserLang) ? browserLang : DEFAULT_LANGUAGE;
  console.log('Browser language detection:', navigator.language, '->', detected);
  return detected;
};

export const saveLanguagePreference = (language) => {
  console.log('Saving language preference:', language);
  localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
};

export const getSavedLanguagePreference = () => {
  const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
  console.log('Retrieved saved language preference:', saved);
  return saved;
};

export const isRTL = (language) => {
  return RTL_LANGUAGES.includes(language);
};

export const getTextAlignment = (language, isRTLAlignment = false) => {
  if (isRTL(language)) {
    return isRTLAlignment ? 'right' : 'left';
  }
  return isRTLAlignment ? 'left' : 'right';
};

export const getFlexDirection = (language) => {
  return isRTL(language) ? 'row-reverse' : 'row';
};