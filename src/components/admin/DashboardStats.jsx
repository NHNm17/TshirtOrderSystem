
import {
  ShoppingBag,
  Clock,
  RefreshCw,
  CheckCircle
} from 'lucide-react'

export default function DashboardStats({ stats = {} }) {
  const cards = [
    {
      label: 'Total Orders',
      value: stats.total ?? 0,
      icon: ShoppingBag,
      color: 'bg-blue-50 text-blue-600'
    },
    {
      label: 'Pending',
      value: stats.pending ?? 0,
      icon: Clock,
      color: 'bg-yellow-50 text-yellow-600'
    },
    {
      label: 'Processing',
      value: stats.processing ?? 0,
      icon: RefreshCw,
      color: 'bg-purple-50 text-purple-600'
    },
    {
      label: 'Completed',
      value: stats.completed ?? 0,
      icon: CheckCircle,
      color: 'bg-green-50 text-green-600'
    }
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map(({ label, value, icon: Icon, color }) => (
        <div
          key={label}
          className="rounded-2xl border border-gray-200 bg-white p-5"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-500">
              {label}
            </p>

            <div className={`rounded-xl p-3 ${color}`}>
              <Icon size={21} />
            </div>
          </div>

          <p className="mt-4 text-3xl font-bold text-gray-900">
            {value}
          </p>
        </div>
      ))}
    </div>
  )
}
