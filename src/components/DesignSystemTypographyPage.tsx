import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

const displayStyles = [
  { class: 'display-lg', label: 'Display LG', spec: '72px / 700 / 1.1 / -2%' },
  { class: 'display-md', label: 'Display MD', spec: '41px / 600 / 48px / -0.25px' },
  { class: 'display-sm', label: 'Display SM', spec: '48px / 700 / 1.15 / -1%' },
  { class: 'display-xs', label: 'Display XS', spec: '36px / 700 / 1.2 / -1%' },
  { class: 'display-2xs', label: 'Display 2XS', spec: '30px / 700 / 1.25 / -1%' },
]

const headingStyles = [
  { class: 'heading-lg', label: 'Heading LG', spec: '26px / 600' },
  { class: 'heading-md', label: 'Heading MD', spec: '24px / 600' },
  { class: 'heading-sm', label: 'Heading SM', spec: '20px / 600' },
  { class: 'heading-xs', label: 'Heading XS', spec: '18px / 600' },
  { class: 'heading-2xs', label: 'Heading 2XS', spec: '16px / 600' },
  { class: 'heading-3xs', label: 'Heading 3XS', spec: '14px / 600' },
]

const copyStyles = [
  { class: 'copy-md', label: 'Copy MD (Body)', spec: '16px / 400 / 24px' },
  { class: 'copy-sm', label: 'Copy SM', spec: '14px / 400 / 1.5' },
  { class: 'copy-sm-bold', label: 'Copy SM Bold', spec: '14px / 600 / 1.5' },
  { class: 'copy-xs', label: 'Copy XS', spec: '12px / 400 / 1.5' },
]

const dataStyles = [
  { class: 'data-normal-high', label: 'Data Normal High', spec: '16px / 600' },
  { class: 'data-normal-mid', label: 'Data Normal Mid', spec: '16px / 500' },
  { class: 'data-normal-low', label: 'Data Normal Low', spec: '16px / 400' },
  { class: 'data-small-high', label: 'Data Small High', spec: '14px / 600' },
  { class: 'data-small-mid', label: 'Data Small Mid', spec: '14px / 500' },
  { class: 'data-small-low', label: 'Data Small Low', spec: '14px / 400' },
  { class: 'data-xs-high', label: 'Data XS High', spec: '12px / 600' },
  { class: 'data-xs-mid', label: 'Data XS Mid', spec: '12px / 500' },
]

const buttonFormStyles = [
  { class: 'button-lg-enabled', label: 'Button LG', spec: '16px / 600' },
  { class: 'form-md-enabled', label: 'Form MD', spec: '16px / 400' },
  { class: 'heading-tab', label: 'Tab', spec: '14px / 600' },
]

export default function DesignSystemTypographyPage() {
  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8">
          <Link to="/design-system" className="hover:text-gray-900">Design System</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">Typography</span>
        </nav>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Typography</h1>
        <p className="text-gray-600 mb-10">
          Font: <code className="bg-gray-100 px-1 rounded">DM Sans</code>. Classes from <code className="bg-gray-100 px-1 rounded">src/styles/typography.css</code>.
        </p>

        {/* Font family */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Font family</h2>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-gray-700 mb-2">
              <strong>Primary:</strong> <code>--font-dm-sans</code> — DM Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif
            </p>
            <p className="text-gray-700">
              <strong>Monospace:</strong> <code>--font-monospace</code> — Courier New, Courier, monospace
            </p>
          </div>
        </section>

        {/* Display */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Display</h2>
          <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
            {displayStyles.map(({ class: c, label, spec }) => (
              <div key={c} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                <p className={`${c} text-gray-900`}>Sample text — {label}</p>
                <p className="text-xs text-gray-500 mt-1">
                  <code>.{c}</code> — {spec}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Headings */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Headings</h2>
          <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
            {headingStyles.map(({ class: c, label, spec }) => (
              <div key={c} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                <p className={`${c} text-gray-900`}>Sample heading — {label}</p>
                <p className="text-xs text-gray-500 mt-1">
                  <code>.{c}</code> — {spec}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Copy / Body */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Copy (Body)</h2>
          <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
            {copyStyles.map(({ class: c, label, spec }) => (
              <div key={c} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                <p className={`${c} text-gray-900`}>Sample body copy. Use for conversational text and page content. — {label}</p>
                <p className="text-xs text-gray-500 mt-1">
                  <code>.{c}</code> — {spec}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Data */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Data</h2>
          <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
            {dataStyles.map(({ class: c, label, spec }) => (
              <div key={c} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                <p className={`${c}`}>Sample data — {label}</p>
                <p className="text-xs text-gray-500 mt-1">
                  <code>.{c}</code> — {spec}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Button & Form */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Button & form</h2>
          <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
            {buttonFormStyles.map(({ class: c, label, spec }) => (
              <div key={c} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                <p className={`${c} text-gray-900`}>Sample — {label}</p>
                <p className="text-xs text-gray-500 mt-1">
                  <code>.{c}</code> — {spec}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Monospace */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Monospace</h2>
          <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-4">
            <p className="copy-md-mono text-gray-900">copy-md-mono — 16px</p>
            <p className="copy-sm-mono text-gray-900">copy-sm-mono — 14px</p>
            <p className="copy-xs-mono text-gray-900">copy-xs-mono — 12px</p>
          </div>
        </section>

        {/* Link */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Links</h2>
          <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-4">
            <a href="#" className="link">Default link</a>
            <br />
            <a href="#" className="link-body-normal">link-body-normal</a>
            <br />
            <a href="#" className="link-data-small">link-data-small</a>
          </div>
        </section>
      </div>
    </div>
  )
}
