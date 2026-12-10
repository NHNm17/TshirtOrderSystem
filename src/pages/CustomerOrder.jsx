
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LoaderCircle, ShoppingBag, Shirt, Check } from 'lucide-react'

import { supabase } from '../services/supabase'
import { submitCustomerOrder } from '../services/orderService'

import CustomerDetails from '../components/customer/CustomerDetails'
import ColourSelector from '../components/customer/ColourSelector'
import SizeSelector from '../components/customer/SizeSelector'
import QuantityGrid from '../components/customer/QuantityGrid'
import StickerUpload from '../components/customer/StickerUpload'

const initialCustomer = {
  customer_name: '',
  whatsapp_number: '',
  delivery_address: ''
}

export default function CustomerOrder() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState(initialCustomer)

  const [tshirtType, setTshirtType] = useState('regular')

  const [sizes, setSizes] = useState([])

  const [selectedColours, setSelectedColours] = useState([])
  const [selectedSizes, setSelectedSizes] = useState([])

  const [quantities, setQuantities] = useState({})

  const [stickerFile, setStickerFile] = useState(null)

  const [loadingOptions, setLoadingOptions] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  // Fetch available T-shirt sizes

  useEffect(() => {
    async function fetchOptions() {
      try {
        const { data, error } = await supabase
          .from('tshirt_sizes')
          .select('*')
          .eq('is_active', true)
          .order('sort_order')

        if (error) throw error

        setSizes(data || [])

      } catch (err) {
        console.error(err)
        setError('Unable to load T-shirt sizes. Please refresh the page.')
      } finally {
        setLoadingOptions(false)
      }
    }

    fetchOptions()
  }, [])

  // Customer information

  function handleCustomerChange(event) {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }))
  }

  // T-shirt type selection

  function handleTshirtTypeChange(type) {
    setTshirtType(type)
  }

  // Colour selection

  function toggleColour(values) {
    const uniqueColours = [
      ...new Map(
        values
          .map((colour) => colour.trim())
          .filter(Boolean)
          .map((colour) => [colour.toLowerCase(), colour])
      ).values()
    ]

    setSelectedColours(uniqueColours)
  }

  // Size selection

  function toggleSize(size) {
    setSelectedSizes((previous) =>
      previous.includes(size)
        ? previous.filter((item) => item !== size)
        : [...previous, size]
    )
  }

  // Quantity management

  function handleQuantityChange(colour, size, value) {
    if (value !== '' && !/^\d+$/.test(value)) return

    if (Number(value) > 500) return

    const key = `${colour}__${size}`

    setQuantities((previous) => ({
      ...previous,
      [key]: value === '' ? '' : Number(value)
    }))
  }

  // Only submit currently selected combinations

  const validQuantities = useMemo(() => {
    const result = {}

    selectedColours.forEach((colour) => {
      selectedSizes.forEach((size) => {
        const key = `${colour}__${size}`
        const quantity = Number(quantities[key]) || 0

        if (quantity > 0) {
          result[key] = quantity
        }
      })
    })

    return result
  }, [selectedColours, selectedSizes, quantities])

  const totalQuantity = Object.values(validQuantities).reduce(
    (total, quantity) => total + quantity,
    0
  )

  // Form submission

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (submitting) return

    if (!formData.customer_name.trim()) {
      setError('Please enter your name.')
      return
    }

    if (!formData.whatsapp_number.trim()) {
      setError('Please enter your WhatsApp number.')
      return
    }

    if (!formData.delivery_address.trim()) {
      setError('Please enter your delivery address.')
      return
    }

    if (!/^[+0-9\s()-]{7,30}$/.test(formData.whatsapp_number)) {
      setError('Please enter a valid WhatsApp number.')
      return
    }

    if (!['regular', 'oversize'].includes(tshirtType)) {
      setError('Please select a valid T-shirt type.')
      return
    }

    if (!selectedColours.length) {
      setError('Please select at least one T-shirt colour.')
      return
    }

    if (!selectedSizes.length) {
      setError('Please select at least one T-shirt size.')
      return
    }

    if (!totalQuantity) {
      setError('Please enter at least one T-shirt quantity.')
      return
    }

    setSubmitting(true)

    try {
      const result = await submitCustomerOrder({
        customer: formData,
        quantities: validQuantities,
        stickerFile,
        tshirtType
      })

      navigate('/order-success', {
        replace: true,
        state: {
          orderNumber: result.order_number
        }
      })

    } catch (err) {
      console.error(err)
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loadingOptions) {
    return (
      <div className="flex min-h-screen items-center justify-center gap-3">
        <LoaderCircle className="animate-spin" />
        <span className="text-sm text-gray-600">
          Loading order form...
        </span>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 sm:py-12">

      <div className="mx-auto max-w-3xl">

        {/* Business Header */}

        <header className="mb-8 text-center">

          <img
            src="/logo.png"
            alt="Business Logo"
            className="mx-auto mb-6 h-auto max-h-28 w-auto max-w-[220px] object-contain sm:max-w-[260px]"
          />

          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Custom T-Shirt Order
          </h1>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-gray-500">
            Create your own customised T-shirt order.
            Select your colours, sizes and quantities,
            then upload your sticker design.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-6">

          <CustomerDetails
            formData={formData}
            onChange={handleCustomerChange}
          />

          {/* T-shirt Type Selection */}

          <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">

            <div className="mb-5 flex items-center gap-3">
              <Shirt size={21} />

              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  T-shirt Type /ටී-ෂර්ට් වර්ගය
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Select your preferred T-shirt style.<br/>ඔබ කැමති ටී-ෂර්ට් විලාසය තෝරන්න.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">

              {[
                { value: 'regular', label: 'Regular Size' },
                { value: 'oversize', label: 'Oversize' }
              ].map((type) => {
                const isSelected = tshirtType === type.value

                return (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => handleTshirtTypeChange(type.value)}
                    aria-pressed={isSelected}
                    className={`relative flex min-h-16 items-center justify-center gap-2 rounded-xl border-2 px-3 py-4 text-sm font-bold transition ${
                      isSelected
                        ? 'border-black bg-black text-white'
                        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-400'
                    }`}
                  >
                    {isSelected && <Check size={17} />}
                    {type.label}
                  </button>
                )
              })}

            </div>

          </section>

          <ColourSelector
            selectedColours={selectedColours}
            onToggle={toggleColour}
          />

          <SizeSelector
            sizes={sizes}
            selectedSizes={selectedSizes}
            onToggle={toggleSize}
          />

          <QuantityGrid
            colours={selectedColours}
            sizes={selectedSizes}
            quantities={quantities}
            onQuantityChange={handleQuantityChange}
          />

          <StickerUpload
            file={stickerFile}
            onChange={setStickerFile}
          />

          {/* Order Summary */}

          <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">

            <div className="flex items-center gap-3">
              <ShoppingBag size={21} />

              <h2 className="text-lg font-bold text-gray-900">
                Order Summary
              </h2>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-5">
              <span className="text-sm text-gray-600">
                T-shirt Type
              </span>

              <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-semibold text-gray-800">
                {tshirtType === 'regular' ? 'Regular Size' : 'Oversize'}
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-5">
              <span className="text-sm text-gray-600">
                Total T-Shirts
              </span>

              <span className="text-2xl font-extrabold text-gray-900">
                {totalQuantity}
              </span>
            </div>

            <p className="mt-4 text-xs leading-5 text-gray-500">
              This is an order request only. Our team will contact
              you through WhatsApp to discuss and confirm your order.
            </p>

          </section>

          {/* Error Message */}

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {/* Submit */}

          <button
            type="submit"
            disabled={submitting || !totalQuantity}
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-black px-6 py-4 font-bold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            {submitting ? (
              <>
                <LoaderCircle size={20} className="animate-spin" />
                Submitting Order...
              </>
            ) : (
              'Submit Order Request'
            )}
          </button>

          <p className="text-center text-xs text-gray-400">
            Please review your information before submitting.
          </p>

        </form>

        <footer className="mt-10 text-center text-xs text-gray-400">
          Custom T-Shirt Ordering System
        </footer>

      </div>

    </main>
  )
}
