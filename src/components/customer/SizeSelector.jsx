
import React from 'react'

export default function SizeSelector({
  sizes,
  selectedSizes,
  onToggle
}) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-gray-900">
          Select T-Shirt Sizes / ටී-ෂර්ට් size තෝරන්න
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          You can select multiple sizes.
          <br/>
          ඔබට size කිහිපයක් තෝරා ගත හැක.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {sizes.map((size) => {
          const selected = selectedSizes.includes(size.size_name)

          return (
            <button
              type="button"
              key={size.id}
              onClick={() => onToggle(size.size_name)}
              aria-pressed={selected}
              className={`rounded-xl border py-4 text-sm font-bold transition ${
                selected
                  ? 'border-black bg-black text-white'
                  : 'border-gray-200 text-gray-700 hover:border-black'
              }`}
            >
              {size.size_name}
            </button>
          )
        })}
      </div>

      <p className="mt-4 text-xs text-gray-500">
        {selectedSizes.length} size(s) selected
      </p>
    </section>
  )
}
