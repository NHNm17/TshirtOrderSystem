
export default function StatusBadge({ status }) {
  const styles = {
    pending: 'bg-yellow-100 text-yellow-800',
    processing: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800'
  }

  const normalizedStatus = String(status || 'pending').toLowerCase()

  const label =
    normalizedStatus.charAt(0).toUpperCase() +
    normalizedStatus.slice(1)

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
        styles[normalizedStatus] || 'bg-gray-100 text-gray-700'
      }`}
    >
      {label}
    </span>
  )
}
