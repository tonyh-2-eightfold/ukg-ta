import { ReactNode } from 'react'
import { LucideIcon, ChevronDown, Bookmark, Info, MoreVertical } from 'lucide-react'
import { Button } from './ui/button'
import Breadcrumb, { BreadcrumbItem } from './Breadcrumb'

export interface HeaderAction {
  label: string
  icon?: LucideIcon
  onClick?: () => void
  variant?: 'primary' | 'secondary'
  size?: 'Large' | 'Medium'
}

export interface HeaderProps {
  title: string
  subtitle?: string
  breadcrumbs?: BreadcrumbItem[]
  badge?: {
    label: string
    color?: 'charcoal' | 'green' | 'blue'
  }
  titleIcons?: boolean // Show icons next to title (ChevronDown, Bookmark, Info)
  tabs?: ReactNode // Tabs to display inside header container
  primaryAction?: HeaderAction
  secondaryActions?: ReactNode
  className?: string
  stepper?: ReactNode
  onCalibrateClick?: () => void // Handler for "Calibrate position" button when titleIcons is true
}

const Header = ({
  title,
  subtitle,
  breadcrumbs,
  badge,
  titleIcons = false,
  tabs,
  primaryAction,
  secondaryActions,
  className = '',
  stepper,
  onCalibrateClick,
}: HeaderProps) => {
  const getBadgeColor = (color?: string) => {
    switch (color) {
      case 'green':
        return 'bg-[#D1FAE5] text-[#059669]'
      case 'blue':
        return 'bg-[#DBEAFE] text-[#0D6D9E]'
      case 'charcoal':
      default:
        return 'bg-gray-100 text-gray-900'
    }
  }

  return (
    <header className={`bg-white ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="pt-6 pb-2">
            <Breadcrumb items={breadcrumbs} />
          </div>
        )}
        
        {/* Title Section */}
        <div className={`flex items-start justify-between gap-4 ${breadcrumbs ? 'pb-6' : 'py-6'}`}>
          <div className="flex-1 min-w-0 overflow-hidden">
            <div className="flex items-center gap-3 flex-wrap" style={{ minHeight: '48px' }}>
              <h1 className="text-[2.5625rem] font-semibold leading-[48px] tracking-[-0.25px] text-gray-900 truncate">
                {title}
              </h1>
              {titleIcons && (
                <div className="flex items-center gap-2 flex-shrink-0">
                  {/* ChevronDown in circle */}
                  <button className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
                    <ChevronDown className="w-3.5 h-3.5 text-gray-600" strokeWidth={2} />
                  </button>
                  {/* Bookmark icon */}
                  <button className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
                    <Bookmark className="w-3.5 h-3.5 text-gray-600" strokeWidth={2} />
                  </button>
                  {/* Info in circle */}
                  <button className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
                    <Info className="w-3.5 h-3.5 text-gray-600" strokeWidth={2} />
                  </button>
                </div>
              )}
            </div>
            {subtitle && (
              <div className="mt-2 flex items-center gap-2 flex-wrap">
                <p className="text-gray-600 body-normal">{subtitle}</p>
                {badge && (
                  <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full flex-shrink-0 ${getBadgeColor(badge.color)}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                    <span 
                      className="font-medium"
                      style={{
                        fontFamily: 'DM Sans',
                        fontSize: '14px',
                        fontWeight: 500,
                        lineHeight: '1.3',
                        letterSpacing: '-0.01em'
                      }}
                    >
                      {badge.label}
                    </span>
                  </span>
                )}
              </div>
            )}
            {!subtitle && badge && (
              <div className="mt-2">
                <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full flex-shrink-0 ${getBadgeColor(badge.color)}`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                  <span 
                    className="font-medium"
                    style={{
                      fontFamily: 'DM Sans',
                      fontSize: '14px',
                      fontWeight: 500,
                      lineHeight: '1.3',
                      letterSpacing: '-0.01em'
                    }}
                  >
                    {badge.label}
                  </span>
                </span>
              </div>
            )}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2 flex-shrink-0" style={{ minHeight: '48px' }}>
            {titleIcons && (
              <>
                <Button variant="primaryOutline" size="default" onClick={onCalibrateClick}>
                  Calibrate position
                </Button>
                <Button variant="primaryOutline" size="default">
                  Automate workflows
                </Button>
                <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
                  <MoreVertical className="w-5 h-5 text-gray-600" strokeWidth={2} />
                </button>
              </>
            )}
            {(primaryAction || secondaryActions) && (
              <>
                {primaryAction && (
                  <Button
                    variant="primary"
                    size={primaryAction.size === 'Large' ? 'lg' : 'default'}
                    onClick={primaryAction.onClick}
                    className="gap-1.5"
                  >
                    {primaryAction.icon && <primaryAction.icon className="w-5 h-5" />}
                    {primaryAction.label}
                  </Button>
                )}
                {secondaryActions}
              </>
            )}
          </div>
        </div>
        
        {/* Tabs */}
        {tabs && (
          <div className="-mx-4 sm:-mx-6 lg:-mx-8">
            {tabs}
          </div>
        )}
        
        {/* Stepper */}
        {stepper && (
          <div className="pb-6">
            {stepper}
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
