import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from './button'

/**
 * Ignite DLS Snackbar – dark variant.
 * Dark surface, 6px radius, elevation shadow, Copy/md text,
 * optional action button + close.
 * Renders in-place with fixed position (no portal) to avoid mount/order issues.
 */
const SNACKBAR_SHADOW = '0px 0px 18px 0px rgba(0,0,0,0.2), 0px 12px 30px 0px rgba(0,0,0,0.25)'

export interface SnackbarProps {
  message: string
  open: boolean
  onClose: () => void
  actionLabel?: string
  onAction?: () => void
  className?: string
}

const Snackbar = ({ message, open, onClose, actionLabel, onAction, className }: SnackbarProps) => {
  if (!open) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'fixed bottom-4 right-4 z-[10000] animate-in slide-in-from-bottom-5',
        className
      )}
    >
      <div
        className="flex items-center gap-2 rounded-[6px] bg-gray-900 py-2 pl-4 pr-2 min-w-[280px] max-w-[400px]"
        style={{ boxShadow: SNACKBAR_SHADOW }}
      >
        <p className="flex-1 text-base text-gray-50 leading-normal min-w-0">
          {message}
        </p>
        {actionLabel && onAction && (
          <Button
            type="button"
            variant="secondary"
            size="default"
            onClick={onAction}
            className="shrink-0 border-gray-600 text-gray-100 hover:bg-gray-800 hover:text-white"
          >
            {actionLabel}
          </Button>
        )}
        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded-full text-gray-400 hover:text-gray-50 hover:bg-gray-700 transition-colors shrink-0"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

export { Snackbar }
