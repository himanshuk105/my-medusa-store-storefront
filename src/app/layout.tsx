import { getBaseURL } from "@lib/util/env"
import { Metadata } from "next"
import "styles/globals.css"
import { TolgeeNextProvider } from "tolgee/client"
import { getLanguage } from "tolgee/language"
import { getTolgee } from "tolgee/server"

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const locale = await getLanguage()
  const tolgee = await getTolgee()
  // serializable data that are passed to client components

  return (
    <html lang={locale} data-mode="light">
      <body>
        <TolgeeNextProvider language={locale}>
          <main className="relative">{props.children}</main>
        </TolgeeNextProvider>
      </body>
    </html>
  )
}
