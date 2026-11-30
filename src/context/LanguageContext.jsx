
import React, { createContext, useContext, useState } from "react";

const LanguageContext = createContext(null);

const translations = {
  en: {
    home: "Home",
    courses: "Courses",
    about: "About Us",
    team: "Our Team",
    contact: "Contact Us",
  },
  mr: {
    home: "मुख्यपृष्ठ",
    courses: "अभ्यासक्रम",
    about: "आमच्याबद्दल",
    team: "आमची टीम",
    contact: "संपर्क",
  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(
    () => localStorage.getItem("systel-language") || "en"
  );

  const changeLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem("systel-language", lang);
  };

  const t = (key) => translations[language]?.[key] || key;

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
};
