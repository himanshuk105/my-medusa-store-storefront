"use client"

import LocalizedClientLink from "@modules/common/components/localized-client-link"

export const DesktopNav = () => {
  return (
    <div className="hidden lg:flex items-center space-x-1">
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
    </div>
  )
}
