
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  ShoppingBag,
  LogOut,
  Shirt
} from 'lucide-react'

export default function AdminSidebar({ onLogout }) {
  const links = [
    {
      label: 'Dashboard',
      path: '/admin',
      icon: LayoutDashboard
    }
  ]

  return (
    <aside className="flex h-full w-64 flex-col border-r border-gray-200 bg-white">
      <div className="flex items-center gap-3 border-b border-gray-200 px-6 py-6">
        <div className="rounded-xl bg-black p-2 text-white">
          <Shirt size={22} />
        </div>

        <div>
          <h2 className="font-bold text-gray-900">T-Shirt Admin</h2>
          <p className="text-xs text-gray-500">Order Management</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2 px-4 py-6">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
          Menu
        </p>

        {links.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                isActive
                  ? 'bg-black text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`
            }
          >
            <Icon size={19} />
            {label}
          </NavLink>
        ))}

        <div className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-400">
          <ShoppingBag size={19} />
          Orders
          <span className="ml-auto text-xs">Below</span>
        </div>
      </nav>

      <div className="border-t border-gray-200 p-4">
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
        >
          <LogOut size={19} />
          Logout
        </button>
      </div>
    </aside>
  )
}
