import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { Badge } from './ui/badge'
import { Chip } from './ui/chip'
import { NumberBadge } from './ui/number-badge'

export default function DesignSystemComponentsPage() {
  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8">
          <Link to="/design-system" className="hover:text-gray-900">Design System</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">Components</span>
        </nav>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Components</h1>
        <p className="text-gray-600 mb-10">Badge, Chip, and NumberBadge (Ignite DLS).</p>

        {/* Badge */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Badge</h2>
          <p className="text-sm text-gray-600 mb-4">
            Non-interactive badge — Ignite DLS Core. Figma node 2353-90212. Layout: row, gap 4px, padding 0 4px 1px, height 18px, borderRadius 5.4px. Typography: Data/sm mid (14px, 400).
          </p>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex flex-wrap gap-3 mb-6">
              <Badge variant="charcoal">Charcoal</Badge>
              <Badge variant="charcoalLight">Charcoal light</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="successLight">Success light</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="warningLight">Warning light</Badge>
              <Badge variant="important">Important</Badge>
              <Badge variant="importantLight">Important light</Badge>
              <Badge variant="info">Info</Badge>
              <Badge variant="infoLight">Info light</Badge>
            </div>
            <div className="flex flex-wrap gap-3 mb-4">
              <Badge variant="outline">Outline</Badge>
              <Badge size="pill" variant="default">Pill</Badge>
            </div>
            <p className="text-xs text-gray-500">
              Variants: charcoal, charcoalLight, success, successLight, warning, warningLight, important, importantLight, info, infoLight, outline. Size: default (data badge), pill.
            </p>
          </div>
        </section>

        {/* Chip */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Chip</h2>
          <p className="text-sm text-gray-600 mb-4">
            Chip — Ignite DLS Core. Figma node 2743-82353. 16px radius, 32px height, 7px 12px padding. Data/sm mid (14px, 400).
          </p>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex flex-wrap gap-3 mb-6">
              <Chip variant="default">Unselected</Chip>
              <Chip variant="selected">Selected</Chip>
              <Chip variant="outline">Outline</Chip>
            </div>
            <p className="text-xs text-gray-500">
              Variants: default (unselected, chipBg_enabled/hover), selected (surface_dark), outline.
            </p>
          </div>
        </section>

        {/* NumberBadge */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">NumberBadge</h2>
          <p className="text-sm text-gray-600 mb-4">
            Interactive badge — Ignite DLS Core. Figma .Interactive badge. 10px radius, 12px font, 700. Variants: On Light, On Dark, On Brand, Important, Action.
          </p>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <NumberBadge variant="default">3</NumberBadge>
              <NumberBadge variant="onDark">5</NumberBadge>
              <NumberBadge variant="onBrand">12</NumberBadge>
              <NumberBadge variant="important">99+</NumberBadge>
              <NumberBadge variant="action">1</NumberBadge>
            </div>
            <div className="flex flex-wrap items-center gap-4 p-4 bg-gray-800 rounded-lg">
              <NumberBadge variant="onDark">2</NumberBadge>
              <span className="text-white text-sm">On dark background</span>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              Variants: default (on light), onDark, onBrand, important, action.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
