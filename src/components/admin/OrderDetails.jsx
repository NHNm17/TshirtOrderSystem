
import {
  X,
  MapPin,
  Phone,
  User,
  Calendar,
  MessageCircle,
  Download,
  Image as ImageIcon,
  Shirt
} from 'lucide-react'

import StatusBadge from './StatusBadge'

export default function OrderDetails({
  order,
  onClose,
  onStatusChange,
  updatingStatus = false,
  stickerUrl = null
}) {
  if (!order) return null

  const items = order.order_items || []

  const whatsappNumber = String(order.whatsapp_number || '')
    .replace(/\D/g, '')
    .replace(/^0/, '94')

  const whatsappMessage = encodeURIComponent(
    `Hello ${order.customer_name}, regarding your T-shirt order #${order.order_number}. We would like to discuss your order.`
  )

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

  const tshirtType =
    order.tshirt_type === 'oversize' ? 'Oversize' : 'Regular Size'

  function formatDate(date) {
    if (!date) return '-'

    return new Date(date).toLocaleString('en-LK', {
      dateStyle: 'medium',
      timeStyle: 'short'
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-6">
      <div className="flex max-h-[95vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 sm:px-7">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Order #{order.order_number}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Order details and customer information
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-gray-500 transition hover:bg-gray-100 hover:text-black"
            aria-label="Close order details"
          >
            <X size={22} />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-5 sm:p-7">
          <div className="grid gap-6 md:grid-cols-2">

            {/* Customer information */}
            <section className="rounded-xl border border-gray-200 p-5">
              <h3 className="mb-4 font-bold text-gray-900">
                Customer Information
              </h3>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <User size={18} className="mt-0.5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-400">Customer Name</p>
                    <p className="font-medium text-gray-800">
                      {order.customer_name}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Phone size={18} className="mt-0.5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-400">WhatsApp Number</p>
                    <p className="font-medium text-gray-800">
                      {order.whatsapp_number}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <MapPin size={18} className="mt-0.5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-400">Delivery Address</p>
                    <p className="whitespace-pre-wrap font-medium text-gray-800">
                      {order.delivery_address}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Calendar size={18} className="mt-0.5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-400">Order Date</p>
                    <p className="font-medium text-gray-800">
                      {formatDate(order.created_at)}
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
              >
                <MessageCircle size={18} />
                Contact on WhatsApp
              </a>
            </section>

            {/* Order information */}
            <section className="rounded-xl border border-gray-200 p-5">
              <h3 className="mb-4 font-bold text-gray-900">
                Order Information
              </h3>

              {/* T-shirt Type */}
              <div className="mb-5 flex items-center justify-between rounded-xl bg-gray-50 p-4">
                <div className="flex items-center gap-3">
                  <Shirt size={20} className="text-gray-500" />
                  <span className="text-sm text-gray-600">
                    T-shirt Type
                  </span>
                </div>

                <span className="rounded-full bg-black px-3 py-1.5 text-xs font-bold text-white">
                  {tshirtType}
                </span>
              </div>

              <div className="mb-5 flex items-center justify-between">
                <span className="text-sm text-gray-500">Current Status</span>
                <StatusBadge status={order.status} />
              </div>

              <div className="mb-5">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Update Order Status
                </label>

                <select
                  value={order.status}
                  disabled={updatingStatus}
                  onChange={(e) => onStatusChange?.(order.id, e.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-black disabled:opacity-50"
                >
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>

                {updatingStatus && (
                  <p className="mt-2 text-xs text-gray-500">
                    Updating status...
                  </p>
                )}
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-sm text-gray-500">Total Quantity</p>
                <p className="mt-1 text-3xl font-bold text-gray-900">
                  {order.total_quantity ?? 0}
                </p>
                <p className="text-xs text-gray-400">T-shirts</p>
              </div>
            </section>
          </div>

          {/* Items */}
          <section className="mt-6">
            <h3 className="mb-4 font-bold text-gray-900">
              T-Shirt Items
            </h3>

            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full min-w-[450px] text-left">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-5 py-3">Colour Number</th>
                    <th className="px-5 py-3">Size</th>
                    <th className="px-5 py-3 text-right">Quantity</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {items.length > 0 ? (
                    items.map((item, index) => (
                      <tr key={item.id || index}>
                        <td className="px-5 py-4 font-medium text-gray-800">
                          Colour {item.colour_name}
                        </td>

                        <td className="px-5 py-4 text-gray-700">
                          {item.size}
                        </td>

                        <td className="px-5 py-4 text-right font-semibold text-gray-900">
                          {item.quantity}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="px-5 py-8 text-center text-sm text-gray-500">
                        No order items available.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Sticker design */}
          <section className="mt-6">
            <h3 className="mb-4 font-bold text-gray-900">
              Sticker Design
            </h3>

            {stickerUrl ? (
              <div className="rounded-xl border border-gray-200 p-4">
                <img
                  src={stickerUrl}
                  alt="Customer sticker design"
                  className="max-h-72 w-full rounded-lg object-contain"
                />

                <a
                  href={stickerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="mt-4 inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  <Download size={17} />
                  Download Sticker
                </a>
              </div>
            ) : order.sticker_image_path ? (
              <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4 text-sm text-gray-500">
                <ImageIcon size={20} />
                Sticker image URL is not available.
              </div>
            ) : (
              <div className="rounded-xl bg-gray-50 p-6 text-center text-sm text-gray-500">
                No sticker design uploaded.
              </div>
            )}
          </section>
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-gray-200 px-5 py-4 sm:px-7">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-black px-6 py-2.5 text-sm font-semibold text-white hover:bg-gray-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
