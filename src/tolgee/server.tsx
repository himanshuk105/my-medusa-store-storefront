"use server"

import { getLanguage } from "./language"
import { TolgeeBase } from "./shared"

// Create server-side Tolgee instance
export async function getTolgee() {
  const language = await getLanguage()
  return TolgeeBase().init({
    observerOptions: {
      fullKeyEncode: true,
    },
    language,
  })
}

// Server-side translate function
export async function getTranslate(key?: string) {
  const tolgee = await getTolgee()
  return tolgee.t
}

// For server components
export async function T({
  keyName,
  params,
}: {
  keyName: string
  params?: Record<string, any>
}) {
  const tolgee = await getTolgee()
  return tolgee.t(keyName, params)
}
