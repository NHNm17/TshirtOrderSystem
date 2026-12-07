
import { useCallback, useEffect, useMemo, useState } from 'react'
import { supabase } from '../services/supabase'

export default function useOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchOrders = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const { data, error: fetchError } = await supabase
        .from('orders')
        .select('*, order_items(*)')
        .order('created_at', { ascending: false })

      if (fetchError) throw fetchError

      setOrders(data || [])
    } catch (err) {
      console.error('Fetch orders error:', err)
      setError(err.message || 'Unable to load orders.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchOrders()
  }, [fetchOrders])

  const updateOrderStatus = async (orderId, newStatus) => {
    const allowedStatuses = [
      'pending',
      'processing',
      'completed',
      'cancelled'
    ]

    if (!allowedStatuses.includes(newStatus)) {
      throw new Error('Invalid order status.')
    }

    const { data, error: updateError } = await supabase
      .from('orders')
      .update({ status: newStatus })
      .eq('id', orderId)
      .select()
      .single()

    if (updateError) throw updateError

    setOrders((currentOrders) =>
      currentOrders.map((order) =>
        order.id === orderId
          ? { ...order, ...data }
          : order
      )
    )

    return data
  }

  const stats = useMemo(() => ({
    total: orders.length,
    pending: orders.filter(
      (order) => order.status === 'pending'
    ).length,
    processing: orders.filter(
      (order) => order.status === 'processing'
    ).length,
    completed: orders.filter(
      (order) => order.status === 'completed'
    ).length
  }), [orders])

  return {
    orders,
    loading,
    error,
    stats,
    fetchOrders,
    updateOrderStatus
  }
}
