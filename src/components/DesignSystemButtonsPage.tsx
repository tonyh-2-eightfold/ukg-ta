import { Link } from 'react-router-dom'
import { Plus, ChevronRight } from 'lucide-react'
import { Button } from './ui/button'
import { Button as DSButton } from '@tonyh-2-eightfold/ef-design-system'

const variants = [
  'default',
  'primary',
  'secondary',
  'destructive',
  'outline',
  'primaryOutline',
  'ghost',
  'link',
] as const

export default function DesignSystemButtonsPage() {
  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8">
          <Link to="/design-system" className="hover:text-gray-900">Design System</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">Buttons</span>
        </nav>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Button component</h1>
        <p className="text-gray-600 mb-10">All variants and sizes use the shadcn/Tailwind Button (ui/button).</p>

        {/* DS Button (ef-design-system) */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">ef-design-system Button</h2>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex flex-wrap gap-4">
              <DSButton variant="primary">Primary</DSButton>
              <DSButton variant="secondary">Secondary</DSButton>
              <DSButton variant="outline">Outline</DSButton>
              <DSButton variant="ghost">Ghost</DSButton>
            </div>
          </div>
        </section>

        {/* Variants */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Variants</h2>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex flex-wrap gap-4">
              {variants.map((v) => (
                <div key={v} className="flex flex-col items-center gap-2">
                  <Button variant={v} size="default">
                    {v}
                  </Button>
                  <span className="text-xs text-gray-500 capitalize">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sizes */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Sizes</h2>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex flex-wrap items-end gap-6">
              <div className="flex flex-col items-center gap-2">
                <Button variant="primary" size="sm">Small</Button>
                <span className="text-xs text-gray-500">sm</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Button variant="primary" size="default">Default</Button>
                <span className="text-xs text-gray-500">default</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Button variant="primary" size="lg">Large</Button>
                <span className="text-xs text-gray-500">lg (48px, 50px radius)</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Button variant="primary" size="icon">
                  <Plus className="w-5 h-5" />
                </Button>
                <span className="text-xs text-gray-500">icon</span>
              </div>
            </div>
          </div>
        </section>

        {/* Emphasis equivalents (primary, outline, secondary) */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Emphasis</h2>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex flex-wrap gap-4">
              <Button variant="primary">Primary</Button>
              <Button variant="primaryOutline">Primary outline</Button>
              <Button variant="secondary">Secondary</Button>
            </div>
          </div>
        </section>

        {/* With icons */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">With icons</h2>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex flex-wrap gap-4">
              <Button variant="primary" className="gap-1.5">
                <Plus className="w-5 h-5" />
                Create
              </Button>
              <Button variant="primary" className="gap-1.5">
                Next
                <ChevronRight className="w-5 h-5" />
              </Button>
              <Button variant="primary" className="gap-1.5">
                <Plus className="w-5 h-5" />
                Both
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </section>

        {/* States */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">States</h2>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex flex-wrap gap-4">
              <Button variant="primary">Enabled</Button>
              <Button variant="primary" disabled>Disabled</Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
