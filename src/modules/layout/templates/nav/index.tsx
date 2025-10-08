import { Suspense } from "react"
import { listRegions } from "@lib/data/regions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import SideMenu from "@modules/layout/components/side-menu"
import LanguageSelector from "@modules/common/components/language-selector"
import { getTranslate } from "tolgee/server"
import { DesktopNav } from "@modules/store/components/SimpleNav"

export default async function Nav() {
  const regions = await listRegions().then((regions: StoreRegion[]) => regions)

  const t = await getTranslate()

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-[#CD7F32] to-[#E3963E] text-white shadow-sm">
        <div className="content-container">
          <div className="flex justify-between items-center py-2 text-sm">
            <div className="flex items-center gap-4">
              <a
                href="tel:7146391201"
                className="flex items-center gap-2 hover:opacity-80 transition-opacity duration-200 px-2 py-1 rounded-md hover:bg-white/10"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <span className="font-medium">(714) 639-1201</span>
              </a>
              <a
                href="mailto:contact@peanutstore.com"
                className="hidden sm:flex items-center gap-2 hover:opacity-80 transition-opacity duration-200 px-2 py-1 rounded-md hover:bg-white/10"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <span className="font-medium">contact@peanutstore.com</span>
              </a>
            </div>
            <div className="flex items-center gap-4">
              <span className="hidden md:inline text-xs font-semibold bg-white/25 px-3 py-1 rounded-full">
                {t("Free Shipping")}
              </span>

              <LanguageSelector />

              <LocalizedClientLink
                href="/account"
                className="hidden sm:flex items-center gap-2 hover:opacity-80 transition-opacity duration-200 px-2 py-1 rounded-md hover:bg-white/10"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="font-medium">{t("My Account")}</span>
              </LocalizedClientLink>

              <Suspense
                fallback={
                  <span className="flex items-center gap-2">
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                    </svg>
                    <span>Cart (0)</span>
                  </span>
                }
              >
                <CartButton />
              </Suspense>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="sticky top-0 inset-x-0 z-10 bg-white shadow-md border-b border-gray-200">
        <nav className="content-container">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <LocalizedClientLink href="/" className="flex items-center group">
                <div className="relative flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#CD7F32] to-[#E3963E] rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-lg">🥜</span>
                  </div>
                  <span className="text-xl font-bold text-gray-900 group-hover:text-[#CD7F32] transition-colors duration-300">
                    KH Foods
                  </span>
                </div>
              </LocalizedClientLink>
            </div>

            {/* Desktop Navigation */}
            {/* <div className="hidden lg:flex items-center space-x-1">
              <LocalizedClientLink
                href="/"
                className="text-gray-700 hover:text-[#CD7F32] px-4 py-2 font-medium transition-colors duration-200 rounded-md hover:bg-orange-50"
              >
                HOME
              </LocalizedClientLink>
              <LocalizedClientLink
                href="/about"
                className="text-gray-700 hover:text-[#CD7F32] px-4 py-2 font-medium transition-colors duration-200 rounded-md hover:bg-orange-50"
              >
                ABOUT US
              </LocalizedClientLink>
              <LocalizedClientLink
                href="/store"
                className="text-gray-700 hover:text-[#CD7F32] px-4 py-2 font-medium transition-colors duration-200 rounded-md hover:bg-orange-50"
              >
                PRODUCTS
              </LocalizedClientLink>
              <LocalizedClientLink
                href="/contact"
                className="text-gray-700 hover:text-[#CD7F32] px-4 py-2 font-medium transition-colors duration-200 rounded-md hover:bg-orange-50"
              >
                CONTACT US
              </LocalizedClientLink>
              <LocalizedClientLink
                href="/locations"
                className="text-gray-700 hover:text-[#CD7F32] px-4 py-2 font-medium transition-colors duration-200 rounded-md hover:bg-orange-50"
              >
                STORE LOCATOR
              </LocalizedClientLink>
              <LocalizedClientLink
                href="/wholesale"
                className="text-gray-700 hover:text-[#CD7F32] px-4 py-2 font-medium transition-colors duration-200 rounded-md hover:bg-orange-50"
              >
                WHOLESALE
              </LocalizedClientLink>
            </div> */}

            <DesktopNav />

            {/* Mobile Menu */}
            <div className="lg:hidden">
              <SideMenu regions={regions} />
            </div>
          </div>
        </nav>
      </div>
    </>
  )
}
