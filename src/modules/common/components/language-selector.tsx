"use client"

import { useState, useTransition, useEffect, ChangeEvent } from "react"
import { setLanguage } from "../../../tolgee/language"
import { useTolgee } from "@tolgee/react"

const languages = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "zh", name: "中文", flag: "🇨🇳" },
]

// function getCurrentLanguage(): string {
//   if (typeof window === "undefined") return "en"

//   // Check for saved language in cookie
//   const cookies = document.cookie.split(";")
//   const langCookie = cookies.find((cookie) =>
//     cookie.trim().startsWith("NEXT_LOCALE=")
//   )
//   if (langCookie) {
//     const lang = langCookie.split("=")[1]
//     if (languages.some((l) => l.code === lang)) {
//       return lang
//     }
//   }

//   return "en"
// }

export default function LanguageSelector() {
  const [isOpen, setIsOpen] = useState(false)
  const [isPending, startTransition] = useTransition()
  const tolgee = useTolgee(["language"])
  const currentLang = tolgee.getLanguage()

  const handleLanguageChange = (lang: string) => {
    startTransition(async () => {
      // Close the dropdown immediately
      setIsOpen(false)
      // Update Tolgee language immediately for client-side
      await tolgee.changeLanguage(lang)
      // Set the cookie for server-side
      await setLanguage(lang)
    })
  }

  const currentLanguage = languages.find((lang) => lang.code === currentLang)

  console.log(currentLang)

  return (
    <div className="relative z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 hover:opacity-80 transition-opacity duration-200 px-2 py-1 rounded-md hover:bg-white/10"
        disabled={isPending}
      >
        <span className="text-sm">{currentLanguage?.flag}</span>
        <span className="font-medium text-xs hidden sm:inline">
          {currentLanguage?.name}
        </span>
        <svg
          className={`w-3 h-3 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          {/* Dropdown */}
          <div className="absolute right-0 top-full mt-1 w-32 bg-white rounded-md shadow-lg border border-gray-200 z-20">
            {languages.map((language) => (
              <button
                key={language.code}
                onClick={() => handleLanguageChange(language.code)}
                className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2 first:rounded-t-md last:rounded-b-md transition-colors duration-200 ${
                  currentLang === language.code
                    ? "bg-orange-50 text-[#CD7F32]"
                    : "text-gray-700"
                }`}
                disabled={isPending}
              >
                <span>{language.flag}</span>
                <span>{language.name}</span>
                {currentLang === language.code && (
                  <svg
                    className="w-3 h-3 ml-auto"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
