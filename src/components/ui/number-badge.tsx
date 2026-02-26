import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * NumberBadge (.Interactive badge) – Ignite DLS Core v7.13
 * Figma: .Interactive badge component set (node 2209-37095)
 * Styles: Auto On Light, On Dark, On Brand, Important, Action.
 * Typography: Data/xs condensed high (12px, 700, 1em, -8.33% letter-spacing).
 */
const numberBadgeVariants = cva(
  "inline-flex min-w-[9px] items-center justify-center rounded-[10px] p-1 text-xs font-bold leading-none transition-colors [letter-spacing:-0.0833em]",
  {
    variants: {
      variant: {
        /** On Light – gray pill on light surfaces (default) */
        default:
          "bg-black/[0.65] text-white",
        /** On Dark – light pill on dark surfaces */
        onDark:
          "bg-white/[0.94] text-[#4A4A4A]",
        /** On Brand – brand text on light background */
        onBrand:
          "bg-white/[0.94] text-[#13352C]",
        /** Important – red pill for emphasis */
        important:
          "bg-[#E80D24] text-white",
        /** Action – brand green pill */
        action:
          "bg-[#13352C] text-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface NumberBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof numberBadgeVariants> {
  /** Numeric or short label (e.g. count) */
  children: React.ReactNode
}

const NumberBadge = React.forwardRef<HTMLSpanElement, NumberBadgeProps>(
  ({ className, variant, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(numberBadgeVariants({ variant }), className)}
        {...props}
      >
        {children}
      </span>
    )
  }
)
NumberBadge.displayName = "NumberBadge"

export { NumberBadge, numberBadgeVariants }
