"use client"

import FilterRadioGroup from "@modules/common/components/filter-radio-group"

export type SortOptions = "price_asc" | "price_desc" | "created_at"

type SortProductsProps = {
  sortBy: SortOptions
  setQueryParams: (name: string, value: SortOptions) => void
  "data-testid"?: string
}

const sortOptions = [
  {
    value: "created_at",
    label: "Latest Arrivals",
  },
  {
    value: "price_asc",
    label: "Price: Low -> High",
  },
  {
    value: "price_desc",
    label: "Price: High -> Low",
  },
]

const SortProducts = ({
  "data-testid": dataTestId,
  sortBy,
  setQueryParams,
}: SortProductsProps) => {
  const handleChange = (value: SortOptions) => {
    setQueryParams("sortBy", value)
  }

  return (
    <div className="space-y-3">
      <div
        className="flex flex-wrap gap-2 justify-center"
        data-testid={dataTestId}
      >
        {sortOptions.map((option) => (
          <label
            key={option.value}
            className={`flex items-center cursor-pointer px-4 py-2 rounded-full border transition-all duration-200 ${
              sortBy === option.value
                ? "bg-[#CD7F32] text-white border-[#CD7F32]"
                : "bg-white text-gray-700 border-gray-300 hover:border-[#CD7F32] hover:text-[#CD7F32]"
            }`}
          >
            <input
              type="radio"
              name="sortBy"
              value={option.value}
              checked={sortBy === option.value}
              onChange={() => handleChange(option.value as SortOptions)}
              className="sr-only"
            />
            <span className="text-sm font-medium">{option.label}</span>
          </label>
        ))}
      </div>
    </div>
  )
}

export default SortProducts
