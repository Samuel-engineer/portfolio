"use client"

import { createContext, useCallback, useContext, useEffect, useState } from "react"

import { dictionaries, LANGUAGES, type Dictionary, type Language } from "@/lib/translations"

const STORAGE_KEY = "lang"
const DEFAULT_LANGUAGE: Language = "en"

type LanguageContextValue = {
  lang: Language
  setLang: (lang: Language) => void
  t: Dictionary
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function isLanguage(value: unknown): value is Language {
  return typeof value === "string" && (LANGUAGES as readonly string[]).includes(value)
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Anglais par défaut (comme le HTML statique). Seul un choix explicite du visiteur, mémorisé, change la langue.
  const [lang, setLangState] = useState<Language>(DEFAULT_LANGUAGE)

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (isLanguage(stored)) {
      setLangState(stored)
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((next: Language) => {
    setLangState(next)
    window.localStorage.setItem(STORAGE_KEY, next)
  }, [])

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: dictionaries[lang] }}>{children}</LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used inside <LanguageProvider>")
  }
  return context
}
