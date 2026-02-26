import { Link } from 'react-router-dom'

export interface BreadcrumbItem {
  label: string
  href?: string
  onClick?: () => void
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[]
  className?: string
}

const linkStyle = {
  fontFamily: 'DM Sans',
  fontSize: '12px',
  fontWeight: 600,
  lineHeight: '1.5',
  letterSpacing: '0.01em',
} as const

const Breadcrumb = ({ items, className = '' }: BreadcrumbProps) => {
  return (
    <nav className={`flex items-center gap-0 ${className}`} aria-label="Breadcrumb">
      {items.map((item, index) => {
        const isLast = index === items.length - 1
        const isClickable = item.href != null || item.onClick != null

        return (
          <div key={index} className="flex items-center">
            {index > 0 && (
              <span
                className="text-gray-500 mx-1"
                style={{
                  fontSize: '16px',
                  lineHeight: '1',
                  color: '#6B7280',
                }}
              >
                /
              </span>
            )}
            {isLast && !isClickable ? (
              <span className="text-[#0D6D9E]" style={linkStyle}>
                {item.label}
              </span>
            ) : item.href != null ? (
              <Link
                to={item.href}
                onClick={item.onClick}
                className="text-[#0D6D9E] hover:text-[#0A5A7A] hover:underline transition-colors cursor-pointer"
                style={linkStyle}
              >
                {item.label}
              </Link>
            ) : item.onClick != null ? (
              <button
                type="button"
                onClick={item.onClick}
                className="text-[#0D6D9E] hover:text-[#0A5A7A] hover:underline transition-colors cursor-pointer"
                style={linkStyle}
              >
                {item.label}
              </button>
            ) : (
              <span className="text-[#0D6D9E]" style={linkStyle}>
                {item.label}
              </span>
            )}
          </div>
        )
      })}
    </nav>
  )
}

export default Breadcrumb
