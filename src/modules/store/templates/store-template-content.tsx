"use client"

import { Suspense } from "react"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import RefinementList from "@modules/store/components/refinement-list"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import PaginatedProducts from "./paginated-products"

const StoreTemplateContent = ({
  sortBy,
  page,
  countryCode,
}: {
  sortBy?: SortOptions
  page?: string
  countryCode: string
}) => {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-100 py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-light text-gray-900 mb-6 tracking-tight"
                data-testid="store-page-title"
              >
                Discover Our Premium
                <br />
                <span className="font-normal">Collection</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-xl">
                Explore our curated selection of premium skincare products
                crafted with natural ingredients for radiant, healthy skin.
              </p>
              <button className="bg-gray-900 text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition-colors duration-200 flex items-center gap-2 mx-auto lg:mx-0 shadow-lg hover:shadow-xl">
                Explore Products
                <span className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                  <svg
                    className="w-3 h-3 text-gray-900"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </button>
            </div>

            {/* Featured Product Showcase */}
            <div className="relative hidden lg:block">
              <div className="absolute -top-8 -right-8 w-64 h-64 bg-gradient-to-br from-orange-200 to-yellow-200 rounded-3xl transform rotate-12 opacity-20"></div>
              <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-gradient-to-br from-orange-300 to-amber-300 rounded-2xl transform -rotate-12 opacity-30"></div>

              <div className="relative z-10 flex items-center justify-center">
                <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl transform hover:scale-105 transition-transform duration-300">
                  <div className="w-48 h-64 bg-gradient-to-br from-orange-100 via-amber-50 to-yellow-100 rounded-2xl flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-24 h-32 bg-gradient-to-b from-orange-400 to-amber-500 rounded-lg mx-auto mb-4 shadow-lg flex items-center justify-center">
                        <span className="text-white font-bold text-lg">
                          Repair
                          <br />
                          Serum
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 font-medium">
                        Premium Care
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-1/4 left-8 w-2 h-2 bg-orange-300 rounded-full opacity-60"></div>
        <div className="absolute top-1/3 right-16 w-3 h-3 bg-amber-400 rounded-full opacity-40"></div>
        <div className="absolute bottom-1/4 left-1/4 w-1 h-1 bg-yellow-400 rounded-full opacity-80"></div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div
          className="flex flex-col lg:flex-row lg:gap-12"
          data-testid="category-container"
        >
          {/* Sidebar */}
          <div className="lg:w-64 flex-shrink-0 mb-8 lg:mb-0">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <RefinementList sortBy={sort} />
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="mb-8">
              <h2 className="text-2xl font-light text-gray-900 mb-2">
                Our Products
              </h2>
              <p className="text-gray-600">
                Discover our carefully curated collection of premium products
              </p>
            </div>

            <Suspense fallback={<SkeletonProductGrid />}>
              <PaginatedProducts
                sortBy={sort}
                page={pageNumber}
                countryCode={countryCode}
              />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StoreTemplateContent
