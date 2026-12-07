
import { Link, useLocation } from 'react-router-dom'
import { CheckCircle2, MessageCircle } from 'lucide-react'

export default function OrderSuccess() {
  const location = useLocation()
  const orderNumber = location.state?.orderNumber

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">

      <div className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
          <CheckCircle2 size={42} className="text-green-600" />
        </div>

        <h1 className="mt-6 text-2xl font-extrabold text-gray-900">
          Order Request Submitted!
        </h1>

        <p className="mt-3 text-sm leading-6 text-gray-500">
          Thank you for your order request. We have received your
          details and our team will contact you through WhatsApp
          to discuss your order.
        </p>

        {orderNumber && (
          <div className="mt-6 rounded-xl bg-gray-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Your Order Number
            </p>

            <p className="mt-2 text-3xl font-extrabold text-gray-900">
              #{orderNumber}
            </p>
          </div>
        )}

        <div className="mt-6 flex items-start gap-3 rounded-xl bg-blue-50 p-4 text-left">
          <MessageCircle size={20} className="mt-0.5 shrink-0 text-blue-600" />

          <p className="text-xs leading-5 text-blue-800">
            Please keep your WhatsApp number available.
            We will contact you regarding your customised T-shirt request.
          </p>
        </div>

        <Link
          to="/"
          className="mt-7 block w-full rounded-xl bg-black px-5 py-4 text-sm font-bold text-white hover:bg-gray-800"
        >
          Back to Home
        </Link>

      </div>

    </main>
  )
}
