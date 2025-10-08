"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useCallback } from "react"

import SortProducts, { SortOptions } from "./sort-products"

type RefinementListProps = {
  sortBy: SortOptions
  search?: boolean
  "data-testid"?: string
}

const RefinementList = ({
  sortBy,
  "data-testid": dataTestId,
}: RefinementListProps) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams)
      params.set(name, value)

      return params.toString()
    },
    [searchParams]
  )

  const setQueryParams = (name: string, value: string) => {
    const query = createQueryString(name, value)
    router.push(`${pathname}?${query}`)
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-medium text-gray-900 mb-3 text-center">
          Sort Products
        </h3>
        <div className="space-y-4">
          <SortProducts
            sortBy={sortBy}
            setQueryParams={setQueryParams}
            data-testid={dataTestId}
          />
        </div>
      </div>

      {/* Additional Filter Categories - Commented out for clean design
      <div className="pt-4 border-t border-orange-200">
        <h4 className="text-sm font-medium text-gray-900 mb-3">Categories</h4>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="checkbox"
              className="rounded border-orange-300 text-[#CD7F32] focus:ring-[#CD7F32]"
            />
            <span className="ml-2 text-sm text-gray-600">Salted</span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              className="rounded border-orange-300 text-[#CD7F32] focus:ring-[#CD7F32]"
            />
            <span className="ml-2 text-sm text-gray-600">Honey Roasted</span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              className="rounded border-orange-300 text-[#CD7F32] focus:ring-[#CD7F32]"
            />
            <span className="ml-2 text-sm text-gray-600">Spiced</span>
          </label>
        </div>
      </div>

      <div className="pt-4 border-t border-orange-200">
        <h4 className="text-sm font-medium text-gray-900 mb-3">Price Range</h4>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="radio"
              name="price"
              className="border-orange-300 text-[#CD7F32] focus:ring-[#CD7F32]"
            />
            <span className="ml-2 text-sm text-gray-600">Under $15</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="price"
              className="border-orange-300 text-[#CD7F32] focus:ring-[#CD7F32]"
            />
            <span className="ml-2 text-sm text-gray-600">$15 - $30</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="price"
              className="border-orange-300 text-[#CD7F32] focus:ring-[#CD7F32]"
            />
            <span className="ml-2 text-sm text-gray-600">$30+</span>
          </label>
        </div>
      </div>
      */}
    </div>
  )
}

export default RefinementList
