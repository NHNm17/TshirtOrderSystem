
import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { supabase } from '../../services/supabase'

export default function ProtectedAdminRoute({ children }) {
  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    let active = true

    async function checkAdmin() {
      const {
        data: { session }
      } = await supabase.auth.getSession()

      if (!session) {
        if (active) setLoading(false)
        return
      }

      const { data, error } = await supabase
        .from('admin_users')
        .select('user_id')
        .eq('user_id', session.user.id)
        .maybeSingle()

      if (error) {
        console.error('Admin verification failed:', error.message)
      }

      if (active) {
        setIsAdmin(!!data && !error)
        setLoading(false)
      }
    }

    checkAdmin()

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange(() => {
      checkAdmin()
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Checking admin access...</p>
      </div>
    )
  }

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />
  }

  return children
}
