import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getCategoryLabel, getLocalizedProduct, getTranslation } from '../i18n/translations'
import { readStorage, writeStorage } from '../utils/storage'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => readStorage('golden-crust-language', 'en'))

  useEffect(() => {
    writeStorage('golden-crust-language', language)
    document.documentElement.lang = language === 'hy' ? 'hy' : 'en'
  }, [language])

  const value = useMemo(() => ({
    language,
    setLanguage,
    toggleLanguage: () => setLanguage((current) => current === 'en' ? 'hy' : 'en'),
    t: (key, values) => getTranslation(language, key, values),
    localizeProduct: (product) => getLocalizedProduct(product, language),
    categoryLabel: (category) => getCategoryLabel(language, category),
  }), [language])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  return useContext(LanguageContext)
}
