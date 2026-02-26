import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Badge (.Non-interactive badge) – Ignite DLS Core v7.13
 * Figma: node 2353-90212
 * https://www.figma.com/design/SFUjApCh3xmc1Nc9AnH41J/Ignite-DLS-Core-v7.13--local-?node-id=2353-90212
 * Layout: row, gap 4px, padding 0 4px 1px, height 18px, borderRadius 5.4px.
 * Typography: Data/sm mid (14px, 400, line-height 1.29, letter-spacing -2.14%).
 */
const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-[5.4px] px-1 pb-px pt-0 text-sm font-normal transition-colors focus:outline-none focus:ring-2 focus:ring-gray-950 focus:ring-offset-2 min-h-[18px] [letter-spacing:-0.0214em] [line-height:1.2857em]",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-[#4F4F4F] text-white",
        secondary:
          "border-transparent bg-[#E3E3E3] text-gray-950",
        destructive:
          "border-transparent bg-[#E80D24] text-white",
        outline:
          "border border-gray-200 bg-transparent text-gray-950",
        primary:
          "border-transparent bg-[#4766FF] text-white",
        success:
          "border-transparent bg-[#19856B] text-white",
        successLight:
          "border-transparent bg-[#D9EDE6] text-gray-950",
        warning:
          "border-transparent bg-[#AD6200] text-white",
        warningLight:
          "border-transparent bg-[#F3DCBD] text-gray-950",
        important:
          "border-transparent bg-[#E80D24] text-white",
        importantLight:
          "border-transparent bg-[#FFE3E7] text-gray-950",
        info:
          "border-transparent bg-[#4766FF] text-white",
        infoLight:
          "border-transparent bg-[#DBE2FF] text-gray-950",
        charcoal:
          "border-transparent bg-[#4F4F4F] text-white",
        charcoalLight:
          "border-transparent bg-[#E3E3E3] text-gray-950",
      },
      size: {
        default: "px-1 pb-px pt-0 text-sm min-h-[18px]",
        pill: "rounded-full px-2.5 py-0.5 text-xs font-semibold min-h-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
