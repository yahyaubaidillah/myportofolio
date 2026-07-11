import { createContext, useEffect, useMemo, useState } from 'react'

export const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'id'
  })

  useEffect(() => {
    localStorage.setItem('language', language)
    document.documentElement.lang = language === 'id' ? 'id' : 'en'
  }, [language])

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'id' ? 'en' : 'id'))
  }

  const value = useMemo(() => {
    return {
      language,
      setLanguage,
      toggleLanguage,
      isIndonesian: language === 'id',
      isEnglish: language === 'en',
    }
  }, [language])

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}
