import { Text } from "@medusajs/ui"
import { listProducts } from "@lib/data/products"
import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"

export default async function ProductPreview({
  product,
  isFeatured,
  region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  // const pricedProduct = await listProducts({
  //   regionId: region.id,
  //   queryParams: { id: [product.id!] },
  // }).then(({ response }) => response.products[0])

  // if (!pricedProduct) {
  //   return null
  // }

  const { cheapestPrice } = getProductPrice({
    product,
  })

  return (
    <LocalizedClientLink
      href={`/products/${product.handle}`}
      className="group block"
    >
      <div
        className="bg-white rounded-2xl overflow-hidden peanut-shadow hover:peanut-shadow-lg transition-all duration-300 group-hover:-translate-y-2 border border-orange-100"
        data-testid="product-wrapper"
      >
        <div className="relative overflow-hidden bg-gradient-to-br from-orange-50 to-amber-50">
          <Thumbnail
            thumbnail={product.thumbnail}
            images={product.images}
            size="full"
            isFeatured={isFeatured}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#CD7F32]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Add to Cart Button - appears on hover */}
          <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <button className="w-full btn-peanut">
              ADD TO CART
              <svg
                className="w-4 h-4 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4m-.4-1L4 2H1m6 16a1 1 0 100 2 1 1 0 000-2zm10 0a1 1 0 100 2 1 1 0 000-2z"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="mb-3">
            <h3
              className="font-semibold text-gray-900 text-lg leading-tight group-hover:text-[#CD7F32] transition-colors duration-200"
              data-testid="product-title"
            >
              {product.title}
            </h3>
          </div>

          <div className="mb-4">
            <div className="text-sm text-gray-600 font-medium">
              {product.collection?.title || "Premium Roasted"}
            </div>
          </div>

          {cheapestPrice && (
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold gradient-text">
                <PreviewPrice price={cheapestPrice} />
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs bg-[#CD7F32] text-white px-2 py-1 rounded-full font-medium">
                  🥜 Fresh
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </LocalizedClientLink>
  )
}
