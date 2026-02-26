import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

const tokenGroups = [
  {
    title: 'Brand',
    tokens: [
      { name: '--primary', desc: 'Shadcn primary (light)' },
      { name: '--secondary', desc: 'Shadcn secondary (buttons)' },
      { name: '--color-primary-blue', desc: 'Primary blue' },
      { name: '--color-primary-blue-hover', desc: 'Primary blue hover' },
      { name: '--color-primary-blue-active', desc: 'Primary blue active' },
      { name: '--color-primary-blue-light', desc: 'Primary blue light' },
      { name: '--color-primary-green', desc: 'Primary green' },
      { name: '--color-primary-dark', desc: 'Primary dark' },
      { name: '--color-primary-dark-light', desc: 'Primary dark light' },
    ],
  },
  {
    title: 'Neutral Grays',
    tokens: [
      { name: '--color-gray-50' },
      { name: '--color-gray-100' },
      { name: '--color-gray-200' },
      { name: '--color-gray-300' },
      { name: '--color-gray-400' },
      { name: '--color-gray-500' },
      { name: '--color-gray-600' },
      { name: '--color-gray-700' },
      { name: '--color-gray-800' },
      { name: '--color-gray-900' },
    ],
  },
  {
    title: 'Semantic',
    tokens: [
      { name: '--color-success', desc: 'Success' },
      { name: '--color-success-light' },
      { name: '--color-success-dark' },
      { name: '--color-warning', desc: 'Warning' },
      { name: '--color-warning-light' },
      { name: '--color-warning-dark' },
      { name: '--color-error', desc: 'Error' },
      { name: '--color-error-light' },
      { name: '--color-error-dark' },
      { name: '--color-info', desc: 'Info' },
      { name: '--color-info-light' },
      { name: '--color-info-dark' },
    ],
  },
  {
    title: 'Backgrounds',
    tokens: [
      { name: '--color-bg-primary' },
      { name: '--color-bg-secondary' },
      { name: '--color-bg-tertiary' },
      { name: '--color-bg-dark' },
    ],
  },
  {
    title: 'Text',
    tokens: [
      { name: '--color-text-primary' },
      { name: '--color-text-secondary' },
      { name: '--color-text-tertiary' },
      { name: '--color-text-disabled' },
      { name: '--color-text-inverse' },
    ],
  },
  {
    title: 'Border',
    tokens: [
      { name: '--color-border-light' },
      { name: '--color-border-medium' },
      { name: '--color-border-dark' },
    ],
  },
  {
    title: 'Links & Focus',
    tokens: [
      { name: '--color-link' },
      { name: '--color-link-hover' },
      { name: '--color-link-active' },
      { name: '--color-link-visited' },
      { name: '--color-focus-ring' },
      { name: '--color-focus-ring-offset' },
    ],
  },
  {
    title: 'Status',
    tokens: [
      { name: '--color-status-open' },
      { name: '--color-status-open-bg' },
      { name: '--color-status-draft' },
      { name: '--color-status-draft-bg' },
      { name: '--color-status-closed' },
      { name: '--color-status-closed-bg' },
    ],
  },
  {
    title: 'Purple scale',
    tokens: [
      { name: '--color-purple-50' },
      { name: '--color-purple-100' },
      { name: '--color-purple-200' },
      { name: '--color-purple-300' },
      { name: '--color-purple-400' },
      { name: '--color-purple-500' },
      { name: '--color-purple-600' },
      { name: '--color-purple-700' },
      { name: '--color-purple-800' },
      { name: '--color-purple-900' },
    ],
  },
  {
    title: 'Badge (Ignite DLS – .Non-interactive badge)',
    tokens: [
      { name: '--badge-charcoal', desc: 'Charcoal' },
      { name: '--badge-charcoalLight', desc: 'Charcoal light' },
      { name: '--badge-success', desc: 'Success' },
      { name: '--badge-successLight', desc: 'Success light' },
      { name: '--badge-warning', desc: 'Warning' },
      { name: '--badge-warningLight', desc: 'Warning light' },
      { name: '--badge-important', desc: 'Important' },
      { name: '--badge-importantLight', desc: 'Important light' },
      { name: '--badge-info', desc: 'Info' },
      { name: '--badge-infoLight', desc: 'Info light' },
      { name: '--badge-aqua', desc: 'Aqua' },
      { name: '--badge-aquaLight', desc: 'Aqua light' },
      { name: '--badge-green', desc: 'Green' },
      { name: '--badge-greenLight', desc: 'Green light' },
      { name: '--badge-yellow', desc: 'Yellow' },
      { name: '--badge-yellowLight', desc: 'Yellow light' },
      { name: '--badge-fuchsia', desc: 'Fuchsia' },
      { name: '--badge-fuchsiaLight', desc: 'Fuchsia light' },
      { name: '--badge-purple', desc: 'Purple' },
      { name: '--badge-purpleLight', desc: 'Purple light' },
    ],
  },
  {
    title: 'Chip (Ignite DLS)',
    tokens: [
      { name: '--chip-bg-enabled', desc: 'Chip bg unselected' },
      { name: '--chip-bg-hover', desc: 'Chip bg hover' },
      { name: '--chip-surface-dark', desc: 'Chip selected' },
      { name: '--chip-surface-darkDarker', desc: 'Chip selected hover' },
    ],
  },
]

function ColorSwatch({ token }: { token: string }) {
  return (
    <div
      className="w-full h-12 rounded-md border border-gray-200 shadow-inner"
      style={{ backgroundColor: `var(${token})` }}
    />
  )
}

export default function DesignSystemColorTokensPage() {
  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8">
          <Link to="/design-system" className="hover:text-gray-900">Design System</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">Color tokens</span>
        </nav>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Color tokens</h1>
        <p className="text-gray-600 mb-10">CSS variables from the design system (src/styles/colors.css).</p>

        <div className="space-y-10">
          {tokenGroups.map((group) => (
            <section key={group.title} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <h2 className="text-lg font-semibold text-gray-900 px-6 py-4 border-b border-gray-200 bg-gray-50">
                {group.title}
              </h2>
              <div className="p-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                  {group.tokens.map((t) => (
                    <div key={t.name} className="flex flex-col gap-2">
                      <ColorSwatch token={t.name} />
                      <div>
                        <code className="text-xs font-mono text-gray-700 break-all">{t.name}</code>
                        {t.desc && <p className="text-xs text-gray-500 mt-0.5">{t.desc}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
