import React, { Suspense } from "react"

import ImageGallery from "@modules/products/components/image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import RelatedProducts from "@modules/products/components/related-products"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"
import { notFound } from "next/navigation"
import ProductActionsWrapper from "./product-actions-wrapper"
import { HttpTypes } from "@medusajs/types"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
}

const ProductTemplate: React.FC<ProductTemplateProps> = ({
  product,
  region,
  countryCode,
}) => {
  if (!product || !product.id) {
    return notFound()
  }

  console.log(product)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Product Section */}
      <div className="bg-white">
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-16"
          data-testid="product-container"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Product Images */}
            <div className="relative">
              <ImageGallery images={product?.images || []} />
            </div>

            {/* Product Information */}
            <div className="flex flex-col space-y-8">
              {/* Breadcrumb & Collection */}
              {product.collection && (
                <div className="flex items-center space-x-2 text-sm">
                  <span className="text-gray-500">Home</span>
                  <span className="text-gray-300">/</span>
                  <span className="text-gray-500">Products</span>
                  <span className="text-gray-300">/</span>
                  <span className="text-[#D4A574] font-medium">
                    {product.collection.title}
                  </span>
                </div>
              )}

              {/* Product Title & Description */}
              <div className="space-y-4">
                <div>
                  <h1
                    className="text-3xl lg:text-4xl font-light text-gray-900 leading-tight"
                    data-testid="product-title"
                  >
                    {product.title}
                  </h1>
                  <div className="flex items-center mt-2 space-x-4">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-4 h-4 text-yellow-400 fill-current"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">(24 reviews)</span>
                  </div>
                </div>

                <p
                  className="text-lg text-gray-600 leading-relaxed"
                  data-testid="product-description"
                >
                  {product.description}
                </p>
              </div>

              {/* Product Actions */}
              <div className="border-t border-gray-200 pt-8">
                <Suspense
                  fallback={
                    <ProductActions
                      disabled={true}
                      product={product}
                      region={region}
                    />
                  }
                >
                  <ProductActionsWrapper id={product.id} region={region} />
                </Suspense>
              </div>

              {/* Key Features */}
              <div className="border-t border-gray-200 pt-8">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Key Benefits
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <svg
                      className="w-5 h-5 text-green-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-gray-700">
                      Dermatologist tested and approved
                    </span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <svg
                      className="w-5 h-5 text-green-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-gray-700">
                      Suitable for all skin types
                    </span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <svg
                      className="w-5 h-5 text-green-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-gray-700">
                      Free from parabens and sulfates
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Information Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* How to Use */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h3 className="text-xl font-medium text-gray-900 mb-6 flex items-center">
              <span className="w-8 h-8 bg-[#D4A574] rounded-full flex items-center justify-center text-white text-sm font-bold mr-3">
                1
              </span>
              How to Use
            </h3>
            <div className="space-y-4 text-gray-600">
              <p>Apply a small amount to clean, dry skin.</p>
              <p>Gently massage in circular motions until fully absorbed.</p>
              <p>Use twice daily, morning and evening for best results.</p>
              <p>Always follow with SPF during daytime use.</p>
            </div>
          </div>

          {/* Ingredients */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h3 className="text-xl font-medium text-gray-900 mb-6 flex items-center">
              <span className="w-8 h-8 bg-[#D4A574] rounded-full flex items-center justify-center text-white text-sm font-bold mr-3">
                2
              </span>
              Key Ingredients
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-900">Hyaluronic Acid</h4>
                <p className="text-sm text-gray-600">
                  Deeply hydrates and plumps skin
                </p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Vitamin C</h4>
                <p className="text-sm text-gray-600">
                  Brightens and evens skin tone
                </p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Niacinamide</h4>
                <p className="text-sm text-gray-600">
                  Minimizes pores and controls oil
                </p>
              </div>
            </div>
          </div>

          {/* Shipping & Returns */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h3 className="text-xl font-medium text-gray-900 mb-6 flex items-center">
              <span className="w-8 h-8 bg-[#D4A574] rounded-full flex items-center justify-center text-white text-sm font-bold mr-3">
                3
              </span>
              Shipping & Returns
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <svg
                  className="w-5 h-5 text-[#D4A574] mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
                <div>
                  <h4 className="font-medium text-gray-900">Free Shipping</h4>
                  <p className="text-sm text-gray-600">On orders over $50</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <svg
                  className="w-5 h-5 text-[#D4A574] mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                <div>
                  <h4 className="font-medium text-gray-900">Easy Returns</h4>
                  <p className="text-sm text-gray-600">30-day return policy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="bg-white border-t border-gray-200">
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
          data-testid="related-products-container"
        >
          <Suspense fallback={<SkeletonRelatedProducts />}>
            <RelatedProducts product={product} countryCode={countryCode} />
          </Suspense>
        </div>
      </div>
    </div>
  )
}

export default ProductTemplate
