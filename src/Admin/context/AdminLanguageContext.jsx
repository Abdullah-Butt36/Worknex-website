import React, { createContext, useContext, useState, useEffect } from "react";
import { I18nextProvider, useTranslation } from "react-i18next";
import adminI18n from "../admin-i18n";

const AdminLanguageContext = createContext();

export const AdminLanguageProvider = ({ children }) => {
  return (
    <I18nextProvider i18n={adminI18n}>
      <AdminLanguageProviderInner>{children}</AdminLanguageProviderInner>
    </I18nextProvider>
  );
};

const AdminLanguageProviderInner = ({ children }) => {
  const { t, i18n } = useTranslation();
  const [currentLanguage, setCurrentLanguage] = useState(i18n.language);

  useEffect(() => {
    setCurrentLanguage(i18n.language);
  }, [i18n.language]);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setCurrentLanguage(lng);
  };

  return (
    <AdminLanguageContext.Provider
      value={{ t, i18n, currentLanguage, changeLanguage }}
    >
      {children}
    </AdminLanguageContext.Provider>
  );
};

export const useAdminLanguage = () => {
  const context = useContext(AdminLanguageContext);
  if (context === undefined) {
    throw new Error(
      "useAdminLanguage must be used within an AdminLanguageProvider"
    );
  }
  return context;
};
