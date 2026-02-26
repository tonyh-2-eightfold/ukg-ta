import { Link, Outlet, Navigate, useLocation } from 'react-router-dom'
import { Palette, Type, Heading, Layers } from 'lucide-react'

export default function DesignSystemPage() {
  const location = useLocation()
  const isButtons = location.pathname.includes('/buttons')
  const isColors = location.pathname.includes('/colors')
  const isTypography = location.pathname.includes('/typography')
  const isComponents = location.pathname.includes('/components')

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <nav className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <Link to="/" className="hover:text-gray-900">Dashboard</Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-900 font-medium">Design System</span>
        </nav>
        <div className="flex flex-wrap gap-2 mb-8">
          <Link
            to="/design-system/buttons"
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border font-medium transition-colors ${
              isButtons
                ? 'bg-[var(--primary)] text-white border-[var(--primary)]'
                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Type className="w-4 h-4" />
            Buttons
          </Link>
          <Link
            to="/design-system/colors"
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border font-medium transition-colors ${
              isColors
                ? 'bg-[var(--primary)] text-white border-[var(--primary)]'
                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Palette className="w-4 h-4" />
            Color tokens
          </Link>
          <Link
            to="/design-system/typography"
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border font-medium transition-colors ${
              isTypography
                ? 'bg-[var(--primary)] text-white border-[var(--primary)]'
                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Heading className="w-4 h-4" />
            Typography
          </Link>
          <Link
            to="/design-system/components"
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border font-medium transition-colors ${
              isComponents
                ? 'bg-[var(--primary)] text-white border-[var(--primary)]'
                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Layers className="w-4 h-4" />
            Components
          </Link>
        </div>

        <Outlet />
      </div>
    </div>
  )
}

export function DesignSystemIndex() {
  return <Navigate to="/design-system/buttons" replace />
}
