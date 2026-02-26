import * as React from "react"
import { Input as ShadcnInput } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { ChevronDown, X } from "lucide-react"
import { LucideIcon } from "lucide-react"

export interface HybridSelectOption {
  value: string
  label: string
}

export interface HybridSelectProps {
  options: HybridSelectOption[]
  value: string
  onChange: (value: string) => void
  placeholder?: string
  icon?: LucideIcon
  className?: string
  disabled?: boolean
  label?: string
  error?: boolean
}

const HybridSelect = React.forwardRef<HTMLDivElement, HybridSelectProps>(
  (
    {
      options,
      value,
      onChange,
      placeholder = "Type or select from the list",
      icon: Icon,
      className = "",
      disabled = false,
      label,
      error = false,
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = React.useState(false)
    const [inputValue, setInputValue] = React.useState(value)
    const inputRef = React.useRef<HTMLInputElement>(null)
    const dropdownRef = React.useRef<HTMLDivElement>(null)

    // Update input value when prop value changes
    React.useEffect(() => {
      setInputValue(value)
    }, [value])

    // Filter options based on input value
    const filteredOptions = React.useMemo(() => {
      if (!inputValue.trim()) {
        return options
      }
      const lowerInput = inputValue.toLowerCase()
      return options.filter(option =>
        option.label.toLowerCase().includes(lowerInput)
      )
    }, [inputValue, options])

    // Handle input change
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value
      setInputValue(newValue)
      onChange(newValue)
      setIsOpen(true)
    }

    // Handle option selection
    const handleSelectOption = (option: HybridSelectOption) => {
      setInputValue(option.label)
      onChange(option.label)
      setIsOpen(false)
      inputRef.current?.blur()
    }

    // Handle clear
    const handleClear = (e: React.MouseEvent) => {
      e.stopPropagation()
      setInputValue('')
      onChange('')
      inputRef.current?.focus()
    }

    // Handle click outside
    React.useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          dropdownRef.current &&
          !dropdownRef.current.contains(event.target as Node) &&
          inputRef.current &&
          !inputRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false)
        }
      }

      if (isOpen) {
        document.addEventListener('mousedown', handleClickOutside)
        return () => {
          document.removeEventListener('mousedown', handleClickOutside)
        }
      }
    }, [isOpen])

    return (
      <div ref={ref} className={cn("relative", className)}>
        {label && (
          <Label className="mb-1.5 block text-gray-700">{label}</Label>
        )}
        <div className="relative">
          {Icon && (
            <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none z-10" />
          )}
          <ShadcnInput
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onFocus={() => setIsOpen(true)}
            placeholder={placeholder}
            disabled={disabled}
            className={cn(
              Icon && "pl-9",
              "pr-20",
              error && "border-red-500 focus-visible:ring-red-500"
            )}
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
            {inputValue && (
              <button
                type="button"
                onClick={handleClear}
                className="text-gray-400 hover:text-gray-600 transition-colors p-0.5"
                tabIndex={-1}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            <ChevronDown
              className={cn(
                "h-4 w-4 text-gray-400 transition-transform pointer-events-none",
                isOpen && "rotate-180"
              )}
            />
          </div>

          {/* Dropdown */}
          {isOpen && filteredOptions.length > 0 && (
            <div
              ref={dropdownRef}
              className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-auto"
            >
              {filteredOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleSelectOption(option)}
                  className={cn(
                    "w-full text-left px-3 py-2 text-sm hover:bg-gray-100 transition-colors",
                    inputValue === option.label && "bg-gray-50"
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    )
  }
)

HybridSelect.displayName = "HybridSelect"

export default HybridSelect
