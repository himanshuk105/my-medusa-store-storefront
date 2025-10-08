import { clx } from "@medusajs/ui"

import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"

export default function ProductPrice({
  product,
  variant,
}: {
  product: HttpTypes.StoreProduct
  variant?: HttpTypes.StoreProductVariant
}) {
  const { cheapestPrice, variantPrice } = getProductPrice({
    product,
    variantId: variant?.id,
  })

  const selectedPrice = variant ? variantPrice : cheapestPrice

  if (!selectedPrice) {
    return <div className="block w-32 h-9 bg-gray-100 animate-pulse" />
  }

  return (
    <div className="space-y-2">
      <div className="flex items-baseline space-x-2">
        <span
          className={clx("text-3xl font-light text-gray-900", {
            "text-red-600": selectedPrice.price_type === "sale",
          })}
          data-testid="product-price"
          data-value={selectedPrice.calculated_price_number}
        >
          {!variant && "From "}
          {selectedPrice.calculated_price}
        </span>
        {selectedPrice.price_type === "sale" && (
          <span
            className="text-xl text-gray-400 line-through"
            data-testid="original-product-price"
            data-value={selectedPrice.original_price_number}
          >
            {selectedPrice.original_price}
          </span>
        )}
      </div>

      {selectedPrice.price_type === "sale" && (
        <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
          Save{" "}
          {Math.round(
            ((selectedPrice.original_price_number -
              selectedPrice.calculated_price_number) /
              selectedPrice.original_price_number) *
              100
          )}
          %
        </div>
      )}

      <div className="flex items-center space-x-4 text-sm text-gray-500">
        <span>Free shipping on orders over $50</span>
        <span>•</span>
        <span>30-day return policy</span>
      </div>
    </div>
  )
}
