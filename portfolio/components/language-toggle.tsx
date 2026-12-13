"use client"

import { useLanguage } from "@/lib/i18n"
import { LANGUAGES } from "@/lib/translations"
import { cn } from "@/lib/utils"

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.toggle.label}
      className={cn("inline-flex rounded-full border border-slate-700 bg-slate-900/60 p-0.5 backdrop-blur-sm", className)}
    >
      {LANGUAGES.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={cn(
            "rounded-full px-2.5 py-1 font-mono text-xs font-semibold uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            lang === code ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white" : "text-slate-400 hover:text-white",
          )}
        >
          {code}
        </button>
      ))}
    </div>
  )
}
