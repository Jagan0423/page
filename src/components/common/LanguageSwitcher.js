import React from 'react';
import useI18n from '../../hooks/useI18n'; // This is correct

const LanguageSwitcher = () => {
  const { currentLanguage, changeLanguage, languageNames, t } = useI18n();

  const handleLanguageChange = (event) => {
    const newLanguage = event.target.value;
    console.log('Language selector changing to:', newLanguage);
    changeLanguage(newLanguage);
  };

  return (
    <div style={{ padding: '10px', border: '1px solid #ccc', margin: '10px' }}>
      <label>{t('language')}: </label>
      <select 
        value={currentLanguage} 
        onChange={handleLanguageChange}
        style={{ marginLeft: '10px', padding: '5px' }}
      >
        {Object.entries(languageNames).map(([code, name]) => (
          <option key={code} value={code}>
            {name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSwitcher;