
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../services/supabase'

import useOrders from '../hooks/useOrders'

import AdminSidebar from '../components/admin/AdminSidebar'
import DashboardStats from '../components/admin/DashboardStats'
import OrdersTable from '../components/admin/OrdersTable'
import OrderDetails from '../components/admin/OrderDetails'

import {
  LayoutDashboard,
  LogOut,
  RefreshCw
} from 'lucide-react'

export default function AdminDashboard() {
  const navigate = useNavigate()

  const {
    orders,
    loading,
    error,
    stats,
    fetchOrders,
    updateOrderStatus
  } = useOrders()

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const [selectedOrderId, setSelectedOrderId] = useState(null)
  const [stickerUrl, setStickerUrl] = useState(null)

  const [updatingStatus, setUpdatingStatus] = useState(false)
  const [actionError, setActionError] = useState('')

  const selectedOrder = orders.find(
    (order) => order.id === selectedOrderId
  ) || null

  async function handleLogout() {
    const { error } = await supabase.auth.signOut()

    if (error) {
      setActionError('Logout failed: ' + error.message)
      return
    }

    navigate('/admin/login', { replace: true })
  }

  // Search and filter orders
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const searchText = search.trim().toLowerCase()

      const matchesSearch =
        !searchText ||
        String(order.order_number || '').toLowerCase().includes(searchText) ||
        (order.customer_name || '').toLowerCase().includes(searchText) ||
        (order.whatsapp_number || '').toLowerCase().includes(searchText)

      const matchesStatus =
        statusFilter === 'all' ||
        order.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [orders, search, statusFilter])

  // Generate a temporary URL for the private sticker image
  useEffect(() => {
    let active = true

    async function loadSticker() {
      setStickerUrl(null)

      if (!selectedOrder?.sticker_image_path) return

      const { data, error } = await supabase.storage
        .from('sticker-designs')
        .createSignedUrl(
          selectedOrder.sticker_image_path,
          60 * 60
        )

      if (error) {
        console.error('Sticker URL error:', error.message)
        return
      }

      if (active) {
        setStickerUrl(data.signedUrl)
      }
    }

    loadSticker()

    return () => {
      active = false
    }
  }, [selectedOrder?.id, selectedOrder?.sticker_image_path])

  async function handleStatusChange(orderId, newStatus) {
    setUpdatingStatus(true)
    setActionError('')

    try {
      await updateOrderStatus(orderId, newStatus)
    } catch (err) {
      console.error('Status update error:', err)
      setActionError(err.message || 'Unable to update order status.')
    } finally {
      setUpdatingStatus(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 md:flex">

      {/* Desktop Sidebar */}
      <div className="hidden md:block md:shrink-0">
        <AdminSidebar onLogout={handleLogout} />
      </div>

      {/* Main Content */}
      <div className="min-w-0 flex-1">

        {/* Header */}
        <header className="sticky top-0 z-20 border-b border-gray-200 bg-white">
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-black p-2 text-white md:hidden">
                <LayoutDashboard size={21} />
              </div>

              <div>
                <h1 className="font-bold text-gray-900">
                  Admin Dashboard
                </h1>

                <p className="text-xs text-gray-500">
                  T-Shirt Order Management
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={fetchOrders}
                disabled={loading}
                className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
              >
                <RefreshCw
                  size={16}
                  className={loading ? 'animate-spin' : ''}
                />
                <span className="hidden sm:inline">Refresh</span>
              </button>

              {/* Mobile Logout */}
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 md:hidden"
              >
                <LogOut size={16} />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl space-y-8 px-5 py-8 sm:px-8">

          {/* Page Heading */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900">
              Overview
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Manage customer orders and monitor order progress.
            </p>
          </section>

          {/* Error Messages */}
          {(error || actionError) && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error || actionError}

              <button
                type="button"
                onClick={() => {
                  setActionError('')
                  fetchOrders()
                }}
                className="ml-2 font-semibold underline"
              >
                Try again
              </button>
            </div>
          )}

          {/* Statistics */}
          <section>
            <DashboardStats stats={stats} />
          </section>

          {/* Orders Table */}
          <section>
            <OrdersTable
              orders={filteredOrders}
              loading={loading}
              search={search}
              onSearchChange={setSearch}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              onViewOrder={(order) => {
                setActionError('')
                setSelectedOrderId(order.id)
              }}
            />
          </section>

        </main>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <OrderDetails
          order={selectedOrder}
          onClose={() => {
            setSelectedOrderId(null)
            setStickerUrl(null)
            setActionError('')
          }}
          onStatusChange={handleStatusChange}
          updatingStatus={updatingStatus}
          stickerUrl={stickerUrl}
        />
      )}

    </div>
  )
}
