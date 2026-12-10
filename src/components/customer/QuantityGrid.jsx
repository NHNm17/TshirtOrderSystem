
import React from 'react'

export default function QuantityGrid({
  colours,
  sizes,
  quantities,
  onQuantityChange
}) {
  
const totalQuantity = colours.reduce((total, colour) => {
  return total + sizes.reduce((sizeTotal, size) => {
    const key = `${colour}__${size}`
    return sizeTotal + (Number(quantities[key]) || 0)
  }, 0)
}, 0)


  if (!colours.length || !sizes.length) {
    return (
      <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
        <h2 className="text-lg font-bold text-gray-900">
          Quantity Selection / ප්‍රමාණය තෝරන්න
        </h2>

        <p className="mt-3 rounded-xl bg-gray-50 p-4 text-sm text-gray-500">
          Please select at least one colour and one size to generate
          your quantity grid.<br/>
          ඔබේ ප්‍රමාණ වගුව (quantity grid) සකසා ගැනීම සඳහා, අවම වශයෙන් එක් වර්ණයක් සහ එක් ප්‍රමාණයක් තෝරන්න.
        </p>
      </section>
    )
  }

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-gray-900">
          T-Shirt Quantity / ටී-ෂර්ට් ප්‍රමාණය
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Enter the quantity for each colour and size combination.
          Leave unwanted combinations as zero. 
          <br/>
          එක් එක් වර්ණය සහ size එකතුව සඳහා ප්‍රමාණය ඇතුළත් කරන්න.
          අවශ්‍ය නොවන එකතු සඳහා අගය 'ශුන්‍ය' (0) ලෙස තබන්න.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full min-w-max border-collapse text-sm">
          <thead>
            <tr className="bg-gray-50">
              <th className="sticky left-0 z-10 bg-gray-50 px-4 py-4 text-left font-semibold text-gray-700">
                Colour / වර්ණය
              </th>

              {sizes.map((size) => (
                <th
                  key={size}
                  className="px-4 py-4 text-center font-semibold text-gray-700"
                >
                  {size}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {colours.map((colour) => (
              <tr key={colour} className="border-t border-gray-200">
                <td className="sticky left-0 bg-white px-4 py-4 font-semibold text-gray-800">
                  {colour}
                </td>

                {sizes.map((size) => {
                  const key = `${colour}__${size}`

                  return (
                    <td key={key} className="px-3 py-3">
                      <input
                        type="number"
                        min="0"
                        max="500"
                        step="1"
                        inputMode="numeric"
                        aria-label={`${colour} ${size} quantity`}
                        value={quantities[key] ?? 0}
                        onChange={(e) =>
                          onQuantityChange(
                            colour,
                            size,
                            e.target.value
                          )
                        }
                        className="w-16 rounded-lg border border-gray-300 px-2 py-2 text-center outline-none focus:border-black"
                      />
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5 flex items-center justify-between rounded-xl bg-gray-50 p-4">
        <span className="text-sm font-semibold text-gray-700">
          Total T-Shirts
          <br/>
          T-Shirts එකතුව
        </span>

        <span className="text-2xl font-bold text-gray-900">
          {totalQuantity}
        </span>
      </div>
    </section>
  )
}
