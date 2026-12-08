
import { Eye, Search, ShoppingBag } from 'lucide-react'
import StatusBadge from './StatusBadge'

export default function OrdersTable({
  orders = [],
  loading = false,
  search = '',
  onSearchChange,
  statusFilter = 'all',
  onStatusFilterChange,
  onViewOrder
}) {
  function formatDate(date) {
    if (!date) return '-'

    return new Date(date).toLocaleString('en-LK', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">

      <div className="flex flex-col gap-4 border-b border-gray-200 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Customer Orders
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            View and manage submitted orders
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="search"
              value={search}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder="Search orders..."
              className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-black sm:w-56"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => onStatusFilterChange?.(e.target.value)}
            className="rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-black"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[950px] text-left">
          <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
            <tr>
              <th className="px-5 py-4">Order</th>
              <th className="px-5 py-4">Customer</th>
              <th className="px-5 py-4">T-shirt Type</th>
              <th className="px-5 py-4">WhatsApp</th>
              <th className="px-5 py-4">Quantity</th>
              <th className="px-5 py-4">Date</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4 text-right">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr>
                <td colSpan="8" className="px-5 py-12 text-center text-sm text-gray-500">
                  Loading orders...
                </td>
              </tr>
            ) : orders.length === 0 ? (
              <tr>
                <td colSpan="8" className="px-5 py-14 text-center">
                  <ShoppingBag
                    size={35}
                    className="mx-auto text-gray-300"
                  />

                  <p className="mt-3 font-semibold text-gray-700">
                    No orders found
                  </p>

                  <p className="mt-1 text-sm text-gray-400">
                    Orders will appear here when customers submit them.
                  </p>
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr
                  key={order.id}
                  className="transition hover:bg-gray-50"
                >
                  <td className="px-5 py-4 font-semibold text-gray-900">
                    #{order.order_number ?? '-'}
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-800">
                      {order.customer_name}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span className="inline-flex whitespace-nowrap rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700">
                      {order.tshirt_type === 'oversize'
                        ? 'Oversize'
                        : 'Regular Size'}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {order.whatsapp_number}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                    {order.total_quantity ?? 0}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-500">
                    {formatDate(order.created_at)}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={order.status} />
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => onViewOrder?.(order)}
                      className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 transition hover:border-black hover:bg-black hover:text-white"
                    >
                      <Eye size={16} />
                      View
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t border-gray-100 px-5 py-3">
        <p className="text-xs text-gray-500">
          Showing {orders.length} order(s)
        </p>
      </div>
    </section>
  )
}
