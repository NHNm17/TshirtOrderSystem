
import React from 'react'

export default function CustomerDetails({ formData, onChange }) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-gray-900">
          Customer Information
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Please provide your contact and delivery details.
        </p>
      </div>

      <div className="grid gap-5">
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Full Name/ සම්පූර්ණ නම *
          </label>
          <input
            type="text"
            name="customer_name"
            value={formData.customer_name}
            onChange={onChange}
            placeholder="Enter your full name"
            maxLength={150}
            required
            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-black focus:ring-2 focus:ring-gray-200"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            WhatsApp Number/ WhatsApp අංකය *
          </label>
          <input
            type="tel"
            name="whatsapp_number"
            value={formData.whatsapp_number}
            onChange={onChange}
            placeholder="+94 7X XXX XXXX"
            maxLength={30}
            required
            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-black focus:ring-2 focus:ring-gray-200"
          />
          <p className="mt-1 text-xs text-gray-500">
            Please enter a number that can receive WhatsApp messages.
            <br/>
            WhatsApp පණිවිඩ ලබා ගත හැකි අංකයක් ඇතුළත් කරන්න.
          </p>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Delivery Address/ ලිපිනය *
          </label>
          <textarea
            name="delivery_address"
            value={formData.delivery_address}
            onChange={onChange}
            placeholder="Enter your complete delivery address"
            rows={3}
            maxLength={1000}
            required
            className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-black focus:ring-2 focus:ring-gray-200"
          />
        </div>
      </div>
    </section>
  )
}
