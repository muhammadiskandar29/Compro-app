import React from 'react';
import { useTranslation } from 'react-i18next';

const languages = [
  { code: "en", lang: "EN" },
  { code: "in", lang: "ID" },
];

const LanguageSelector = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div>
      <select
        value={i18n.language}
        onChange={(e) => changeLanguage(e.target.value)}
        className="text-white bg-navy border-none p-1" // You can assign your custom CSS class here
        style={{
          width: "80px",
          padding: "0px",
          fontSize: "20px",
        
             

          /* Add any other inline styles you want */
        }}
      >
        {languages.map((lng) => (
          <option key={lng.code} value={lng.code}>
            {lng.lang}
          </option>
        ))}
              </select>
              
    </div>
  );
};

export default LanguageSelector;
