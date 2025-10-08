"use client"

import { useTranslate } from "@tolgee/react"

export default function FreeShippingText() {
  const { t } = useTranslate()

  return (
    <span className="hidden md:inline text-xs font-semibold bg-white/25 px-3 py-1 rounded-full">
      {t("free-shipping")}
    </span>
  )
}
