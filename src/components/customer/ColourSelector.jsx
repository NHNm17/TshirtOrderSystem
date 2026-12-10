
import React from 'react'

const colourNumbers = Array.from(
  { length: 27 },
  (_, index) => String(index + 1).padStart(2, '0')
)

export default function ColourSelector({
  selectedColours,
  onToggle
}) {
  function handleColourClick(number) {
    const updated = selectedColours.includes(number)
      ? selectedColours.filter((colour) => colour !== number)
      : [...selectedColours, number]

    onToggle(updated)
  }

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">

      <div className="mb-5">
        <h2 className="text-lg font-bold text-gray-900">
          Select T-Shirt Colours<br/>ටී-ෂර්ට් වර්ණ තෝරන්න
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Refer to the colour chart and select your preferred
          colour numbers. You can select multiple colours.
          වර්ණ සටහන (colour chart) බලා, ඔබට අවශ්‍ය වර්ණ අංක තෝරා ගන්න. 
          ඔබට වර්ණ කිහිපයක් වුවද තෝරා ගත හැක.
        </p>
      </div>

      {/* Colour Reference Image */}

      <div className="mb-6 overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
        <img
          src="/images/colour-sheet.png"
          alt="27 T-shirt colour reference chart"
          className="h-auto w-full object-contain"
        />
      </div>

      {/* Colour Number Grid */}

      <div>
        <div className="mb-3 flex items-center justify-between">
          <label className="text-sm font-semibold text-gray-700">
            Available Colours
          </label>

          <span className="text-xs text-gray-500">
            27 colours
          </span>
        </div>

        <div className="grid grid-cols-5 gap-3 sm:grid-cols-7">
          {colourNumbers.map((number) => {
            const isSelected = selectedColours.includes(number)

            return (
              <button
                key={number}
                type="button"
                onClick={() => handleColourClick(number)}
                aria-pressed={isSelected}
                className={`relative flex aspect-square items-center justify-center rounded-xl border-2 text-sm font-bold transition ${
                  isSelected
                    ? 'border-black bg-black text-white shadow-md'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-gray-500 hover:bg-gray-50'
                }`}
              >
                {number}

                {isSelected && (
                  <span className="absolute right-1 top-1 text-[10px]">
                    ✓
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Selected Colours */}

      <div className="mt-6 rounded-xl bg-gray-50 p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-gray-700">
            Selected Colours / තෝරාගත් වර්ණ
          </p>

          <span className="text-xs font-medium text-gray-500">
            {selectedColours.length} / 27
          </span>
        </div>

        {selectedColours.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {selectedColours.map((number) => (
              <span
                key={number}
                className="rounded-lg bg-black px-3 py-1.5 text-xs font-semibold text-white"
              >
                Colour {number}
              </span>
            ))}
          </div>
        ) : (
          <p className="mt-2 text-xs text-gray-400">
            No colours selected yet.
          </p>
        )}

        {selectedColours.length > 0 && (
          <button
            type="button"
            onClick={() => onToggle([])}
            className="mt-4 text-xs font-semibold text-red-600 hover:text-red-700"
          >
            Clear all selections
          </button>
        )}
      </div>

    </section>
  )
}
