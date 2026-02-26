import * as React from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

const DRAWER_PANEL_Z = 9999

/** Large elevation for drawer panel */
const DRAWER_SHADOW = '0px 0px 40px 0px rgba(0, 0, 0, 0.12), 0px 20px 60px 0px rgba(0, 0, 0, 0.18)'
/** Surface/surface_lightDarker */
const HEADER_BG = '#F5F5F5'
/** Border/border_midEmphasis_onLight */
const BORDER_MID = 'rgba(0, 0, 0, 0.15)'

export interface DrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  /** Subtitle or custom header line (e.g. list of names with "+ x more"). Use a single line; for overflow use flex + truncate + flex-shrink-0. */
  subtitle?: React.ReactNode
  children?: React.ReactNode
  footer?: React.ReactNode
  /** Optional: custom header right side (e.g. minimize/maximize/close). If not provided, a close button is shown. */
  headerActions?: React.ReactNode
  /** Panel width: md (max-w-md), lg (max-w-lg), or half (50% viewport) */
  maxWidth?: 'md' | 'lg' | 'half'
  /** When true, panel uses h-auto and narrow width (e.g. minimized state). Use with headerActions for close. */
  minimized?: boolean
  className?: string
}

const maxWidthClasses = {
  md: 'max-w-md',
  lg: 'max-w-lg',
  half: 'max-w-[50%]',
}

const Drawer = ({
  open,
  onOpenChange,
  title,
  subtitle,
  children,
  footer,
  headerActions,
  maxWidth = 'md',
  minimized = false,
  className,
}: DrawerProps) => {
  const handleClose = () => onOpenChange(false)

  const titleId = `drawer-title-${React.useId().replace(/:/g, '')}`

  // Don't render when closed so the panel (and its shadow) are not visible on the page
  if (!open) return null

  const panel = (
    <div
      className={cn(
        'fixed flex flex-col transition-transform duration-200 ease-out rounded-[16px] overflow-hidden',
        minimized ? 'h-auto max-h-[80vh] w-80 bg-white' : 'w-full bg-white',
        !minimized && maxWidthClasses[maxWidth],
        open ? 'translate-x-0' : 'translate-x-full',
        className
      )}
      style={{
        zIndex: DRAWER_PANEL_Z,
        top: 8,
        right: 8,
        bottom: 8,
        left: 'auto',
        height: minimized ? undefined : 'calc(100vh - 16px)',
        boxShadow: DRAWER_SHADOW,
        borderLeft: `1px solid ${BORDER_MID}`,
        borderRadius: 16,
      }}
      aria-modal="true"
      aria-labelledby={titleId}
      role="dialog"
    >
      {/* Header – 12px top/bottom, 16px left/right; close (ghost) left of title */}
      <div
        className="flex flex-row items-center justify-between shrink-0 w-full gap-4 rounded-t-[16px]"
        style={{ background: HEADER_BG, paddingTop: 12, paddingBottom: 12, paddingLeft: 16, paddingRight: 16 }}
      >
        <div className="flex flex-row items-center gap-3 min-w-0 flex-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="shrink-0 rounded-full h-9 w-9 text-gray-600"
            aria-label="Close"
          >
            <X className="h-5 w-5" strokeWidth={2} />
          </Button>
          <div className="flex flex-col justify-center min-w-0 flex-1">
            <h2
              id={titleId}
              className="text-[20px] leading-[1.2] tracking-[-0.01em] font-normal truncate"
              style={{ color: 'rgba(0, 0, 0, 0.95)' }}
            >
              {title}
            </h2>
            {subtitle != null && (
              <div
                className="flex items-center gap-1 min-w-0 mt-0 text-sm leading-[1.2857] tracking-[-0.021em] font-normal"
                style={{ color: 'rgba(0, 0, 0, 0.95)' }}
              >
                {subtitle}
              </div>
            )}
          </div>
        </div>
        {headerActions != null && (
          <div className="flex items-center gap-2 shrink-0">
            {headerActions}
          </div>
        )}
      </div>

      {/* Body – 24px horizontal, 20px vertical for content breathing room; overflow-y */}
      {children != null && (
        <div
          className={cn(
            minimized ? 'hidden' : 'flex-1 flex flex-col min-h-0 overflow-y-auto',
            footer != null && !minimized ? 'pb-0' : ''
          )}
          style={minimized ? undefined : { paddingTop: 20, paddingBottom: footer != null ? 0 : 20, paddingLeft: 24, paddingRight: 24 }}
        >
          {children}
        </div>
      )}

      {/* Footer – fixed height 68px, 16px horizontal padding */}
      {footer != null && !minimized && (
        <div
          className="shrink-0 w-full flex flex-row items-center rounded-b-[16px] box-border"
          style={{
            background: '#FFFFFF',
            borderTop: `1px solid ${BORDER_MID}`,
            height: 68,
            paddingLeft: 16,
            paddingRight: 16,
          }}
        >
          {footer}
        </div>
      )}
    </div>
  )

  return createPortal(panel, document.body)
}

export default Drawer
