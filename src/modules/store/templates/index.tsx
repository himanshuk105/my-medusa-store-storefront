import { Suspense } from "react"

import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import RefinementList from "@modules/store/components/refinement-list"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"

import PaginatedProducts from "./paginated-products"
import { getTranslate } from "tolgee/server"

const StoreTemplate = async ({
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
  const t = await getTranslate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#FFAC1C] via-[#FF9B28] to-[#CD7F32] py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left text-white">
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-light mb-6 tracking-tight"
                data-testid="store-page-title"
              >
                {t("Premium roasted for")}
                <br />
                <span className="font-semibold">your taste</span>
              </h1>
              <p className="text-lg text-white/90 mb-8 max-w-xl">
                Discover our artisanal collection of perfectly roasted peanuts,
                crafted with care using traditional methods and premium
                ingredients.
              </p>
              <button className="bg-white text-[#CD7F32] px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-200 flex items-center gap-2 mx-auto lg:mx-0 shadow-lg hover:shadow-xl">
                Explore More
                <span className="w-6 h-6 bg-[#CD7F32] text-white rounded-full flex items-center justify-center">
                  <svg
                    className="w-3 h-3"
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
              <div className="absolute -top-8 -right-8 w-64 h-64 bg-white/10 rounded-3xl transform rotate-12"></div>
              <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-white/20 rounded-2xl transform -rotate-12"></div>

              <div className="relative z-10 flex items-center justify-center">
                <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl transform hover:scale-105 transition-transform duration-300">
                  <div className="w-48 h-64 bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100 rounded-2xl flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#CD7F32]/10 to-[#FFAC1C]/10"></div>
                    <div className="text-center relative z-10">
                      <div className="w-32 h-40 bg-gradient-to-b from-[#CD7F32] to-[#FFAC1C] rounded-2xl mx-auto mb-4 shadow-lg flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        <div className="text-white font-bold text-center relative z-10">
                          <div className="text-2xl mb-1">🥜</div>
                          <div className="text-sm">Premium</div>
                          <div className="text-sm">Roasted</div>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 font-semibold">
                        Artisan Quality
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-1/4 left-8 w-3 h-3 bg-white/30 rounded-full"></div>
        <div className="absolute top-1/3 right-16 w-4 h-4 bg-white/20 rounded-full"></div>
        <div className="absolute bottom-1/4 left-1/4 w-2 h-2 bg-white/40 rounded-full"></div>
        <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-white/60 rounded-full"></div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div
          className="flex flex-col lg:flex-row lg:gap-12"
          data-testid="category-container"
        >
          {/* Sidebar - Commented out filtering for now */}
          {/* 
          <div className="lg:w-64 flex-shrink-0 mb-8 lg:mb-0">
            <div className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6 sticky top-24">
              <RefinementList sortBy={sort} />
            </div>
          </div>
          */}

          {/* Products Grid */}
          <div className="flex-1">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-light text-gray-900 mb-4">
                Premium roasted peanuts
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-[#CD7F32] to-[#FFAC1C] mx-auto mb-4 rounded-full"></div>
              <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Explore our artisanal collection of perfectly roasted peanuts,
                each variety crafted with traditional techniques and premium
                quality ingredients for an exceptional snacking experience.
              </p>
            </div>

            {/* Sort Options */}
            <div className="mb-8 flex justify-center">
              <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-4 min-w-64">
                <RefinementList sortBy={sort} />
              </div>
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

export default StoreTemplate
