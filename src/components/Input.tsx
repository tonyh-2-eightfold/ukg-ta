import * as React from "react"
import { Input as ShadcnInput } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  icon?: LucideIcon
  trailingIcon?: LucideIcon
  onTrailingIconClick?: () => void
  label?: string
  error?: boolean
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      value,
      onChange,
      placeholder = "",
      icon: Icon,
      trailingIcon: TrailingIcon,
      onTrailingIconClick,
      className = "",
      disabled = false,
      type = "text",
      label,
      error = false,
      ...props
    },
    ref
  ) => {
    return (
      <div className={cn("relative", className)}>
        {label && (
          <Label className="mb-1.5 block text-gray-700">{label}</Label>
        )}
        <div className="relative">
          {Icon && (
            <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          )}
          <ShadcnInput
            ref={ref}
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            className={cn(
              Icon && "pl-9",
              TrailingIcon && "pr-9",
              error && "border-red-500 focus-visible:ring-red-500"
            )}
            {...props}
          />
          {TrailingIcon && (
            <button
              type="button"
              onClick={onTrailingIconClick}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <TrailingIcon className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    )
  }
)

Input.displayName = "Input"

export default Input
