import { useState, useEffect, useCallback } from 'react';
import {
  getTranslation,
  detectBrowserLanguage,
  saveLanguagePreference,
  getSavedLanguagePreference,
  isRTL,
  getTextAlignment,
  getFlexDirection,
  DEFAULT_LANGUAGE
} from '../i18n/utils';
import languageNames from '../i18n/languageNames';

const useI18n = () => {
  const [currentLanguage, setCurrentLanguage] = useState(DEFAULT_LANGUAGE);
  const [languageVersion, setLanguageVersion] = useState(0);

  // Initialize language on component mount
  useEffect(() => {
    const initializeLanguage = () => {
      const savedLanguage = getSavedLanguagePreference();
      
      if (savedLanguage) {
        setCurrentLanguage(savedLanguage);
      } else {
        const browserLang = detectBrowserLanguage();
        setCurrentLanguage(browserLang);
        saveLanguagePreference(browserLang);
      }
    };

    initializeLanguage();
  }, []);

  // Apply language changes to document and force re-renders
  useEffect(() => {
    if (currentLanguage) {
      document.documentElement.dir = isRTL(currentLanguage) ? 'rtl' : 'ltr';
      document.documentElement.lang = currentLanguage;
      
      // Force re-render by updating version
      setLanguageVersion(prev => prev + 1);
    }
  }, [currentLanguage]);

  const t = useCallback((key) => {
    return getTranslation(currentLanguage, key);
  }, [currentLanguage]); // Remove languageVersion from dependencies

  const changeLanguage = useCallback((newLanguage) => {
    setCurrentLanguage(newLanguage);
    saveLanguagePreference(newLanguage);
  }, []);

  const getTextAlign = useCallback((isRTLAlignment = false) => {
    return getTextAlignment(currentLanguage, isRTLAlignment);
  }, [currentLanguage]);

  const getFlexDir = useCallback(() => {
    return getFlexDirection(currentLanguage);
  }, [currentLanguage]);

  return {
    currentLanguage,
    t,
    changeLanguage,
    languageNames,
    getTextAlign,
    getFlexDir,
    isRTL: isRTL(currentLanguage),
    languageVersion
  };
};

export default useI18n;