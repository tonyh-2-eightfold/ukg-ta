import * as React from 'react'
import { cn } from '@/lib/utils'

export interface ButtonToggleProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Label text shown next to the icon */
  label: React.ReactNode
  /** Icon shown to the left of the label (e.g. Heart outline) */
  icon: React.ReactNode
  /** Selected state: white bg, dark border, bold text */
  selected?: boolean
  /** Optional selected-state icon (e.g. filled heart). If not provided, `icon` is used. */
  selectedIcon?: React.ReactNode
  className?: string
}

/**
 * Segmented-control style toggle: light grey track, selected segment has white bg,
 * dark border, bold text; unselected blends with track (no border, regular weight).
 */
const ButtonToggle = React.forwardRef<HTMLButtonElement, ButtonToggleProps>(
  (
    {
      label,
      icon,
      selected = false,
      selectedIcon,
      className,
      ...props
    },
    ref
  ) => {
    const displayIcon = selected && selectedIcon != null ? selectedIcon : icon
    return (
      <span
        className={cn(
          'inline-flex rounded-full p-0.5',
          'bg-[#E0E0E0]',
          'ring-1 ring-black/5 ring-inset',
          className
        )}
        role="group"
      >
        <button
          ref={ref}
          type="button"
          role="switch"
          aria-checked={selected}
          className={cn(
            'inline-flex items-center justify-center gap-1.5 rounded-full text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50',
            'h-6 min-w-[62px] px-2.5 py-0',
            selected
              ? 'bg-white border border-[#4A4A4A] text-gray-900 font-semibold shadow-sm'
              : 'bg-transparent border border-transparent text-[#6F6F6F] font-normal'
          )}
          {...props}
        >
          <span className="flex shrink-0 items-center justify-center text-[#4A4A4A] [&>svg]:h-3.5 [&>svg]:w-3.5">
            {displayIcon}
          </span>
          <span className="truncate">{label}</span>
        </button>
      </span>
    )
  }
)
ButtonToggle.displayName = 'ButtonToggle'

export interface ToggleGroupOption {
  value: string
  label: React.ReactNode
}

export interface ToggleGroupProps {
  value: string
  onValueChange: (value: string) => void
  options: ToggleGroupOption[]
  className?: string
}

/**
 * Segmented control: light grey track, multiple segments; selected has white bg, dark border, bold.
 */
function ToggleGroup({ value, onValueChange, options, className }: ToggleGroupProps) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full p-0.5',
        'bg-[#E0E0E0]',
        'ring-1 ring-black/5 ring-inset',
        className
      )}
      role="tablist"
    >
      {options.map((opt) => {
        const selected = value === opt.value
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onValueChange(opt.value)}
            className={cn(
              'inline-flex items-center justify-center gap-1.5 rounded-full text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50',
              'h-6 min-w-[56px] px-3 py-0',
              selected
                ? 'bg-white border border-[#4A4A4A] text-gray-900 font-semibold shadow-sm'
                : 'bg-transparent border border-transparent text-[#6F6F6F] font-normal hover:text-gray-700'
            )}
          >
            <span className="truncate">{opt.label}</span>
          </button>
        )
      })}
    </span>
  )
}

export { ButtonToggle, ToggleGroup }
