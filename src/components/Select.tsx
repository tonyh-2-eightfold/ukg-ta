import * as React from "react"
import {
  Select as ShadcnSelect,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"

export interface SelectOption {
  value: string
  label: string
}

export interface SelectProps {
  options: SelectOption[]
  value: string
  onChange: (value: string) => void
  placeholder?: string
  icon?: LucideIcon
  className?: string
  disabled?: boolean
  label?: string
  error?: boolean
}

const Select = React.forwardRef<HTMLDivElement, SelectProps>(
  (
    {
      options,
      value,
      onChange,
      placeholder = "Select...",
      icon: Icon,
      className = "",
      disabled = false,
      label,
      error = false,
    },
    ref
  ) => {
    return (
      <div ref={ref} className={cn("relative", className)}>
        {label && (
          <Label className="mb-1.5 block text-gray-700">{label}</Label>
        )}
        <ShadcnSelect
          value={value}
          onValueChange={onChange}
          disabled={disabled}
        >
          <SelectTrigger
            className={cn(
              error && "border-red-500 focus:ring-red-500",
              Icon && "pl-9"
            )}
          >
            <div className="flex items-center gap-2 flex-1 min-w-0">
              {Icon && (
                <Icon className="h-4 w-4 shrink-0 text-gray-500" />
              )}
              <SelectValue placeholder={placeholder} />
            </div>
          </SelectTrigger>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </ShadcnSelect>
      </div>
    )
  }
)

Select.displayName = "Select"

export default Select
