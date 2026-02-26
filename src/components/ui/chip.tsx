import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Chip – Ignite DLS Core v7.13
 * Figma: Chip component set (node 2743-82353)
 * https://www.figma.com/design/SFUjApCh3xmc1Nc9AnH41J/Ignite-DLS-Core-v7.13--local-?node-id=2743-82353
 * 16px radius, 32px height, 7px 12px padding, Data/sm mid (14px, 400).
 */
const chipVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-[16px] h-8 py-[7px] px-3 text-sm font-normal transition-colors focus:outline-none focus:ring-2 focus:ring-gray-950 focus:ring-offset-2 [letter-spacing:-0.0214em]",
  {
    variants: {
      variant: {
        /** Unselected – chipBg_enabled, chipBg_hover */
        default:
          "border-transparent bg-black/[0.08] text-gray-950 hover:bg-black/[0.13]",
        /** Selected – surface_dark, surface_darkDarker on hover */
        selected:
          "border-transparent bg-[#4A4A4A] text-white hover:bg-[#323232]",
        /** Outline – border, white background */
        outline:
          "border border-gray-200 bg-white text-gray-950",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface ChipProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof chipVariants> {}

const Chip = React.forwardRef<HTMLDivElement, ChipProps>(
  ({ className, variant, ...props }, ref) => {
    return (
      <div
        ref={ref}
        role="presentation"
        className={cn(chipVariants({ variant }), className)}
        {...props}
      />
    )
  }
)
Chip.displayName = "Chip"

export { Chip, chipVariants }
