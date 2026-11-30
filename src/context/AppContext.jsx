import { createContext, useContext, useEffect, useMemo, useCallback, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import {
  CURRENCIES,
  DEFAULT_LANGUAGE,
  DEFAULT_CURRENCY,
  STORAGE_KEYS,
  LANGUAGES,
} from '../utils/constants'
import { DICTS, t as translate, activeDict, languageMeta } from '../locales'

export const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [language, setLanguage] = useLocalStorage(
    STORAGE_KEYS.language.replace('dzairplan.', ''),
    DEFAULT_LANGUAGE
  )
  const [currency, setCurrency] = useLocalStorage(
    STORAGE_KEYS.currency.replace('dzairplan.', ''),
    DEFAULT_CURRENCY
  )

  // Keep the effective language valid.
  useEffect(() => {
    if (!LANGUAGES.find((l) => l.code === language)) setLanguage(DEFAULT_LANGUAGE)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language])

  useEffect(() => {
    if (!CURRENCIES[currency]) setCurrency(DEFAULT_CURRENCY)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currency])

  // Apply direction + lang attributes to <html>.
  useEffect(() => {
    const root = document.documentElement
    const meta = languageMeta(language)
    root.lang = meta.lang || language
    root.dir = meta.dir || 'ltr'
  }, [language])

  const dict = activeDict(language)
  const fallbackDict = activeDict('en')

  const t = useCallback(
    (key, params) => {
      let value = translate(key, dict, fallbackDict)
      if (value && params) {
        for (const [k, v] of Object.entries(params)) {
          value = value.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v))
        }
      }
      return value
    },
    [dict, fallbackDict]
  )

  const currencyInfo = CURRENCIES[currency] || CURRENCIES[DEFAULT_CURRENCY]

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      dir: languageMeta(language).dir || 'ltr',
      currency,
      setCurrency,
      currencyInfo,
      t,
      dict,
    }),
    [language, setLanguage, currency, setCurrency, currencyInfo, t, dict]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within <AppProvider>')
  return ctx
}
