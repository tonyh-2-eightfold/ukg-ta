import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface StepNavProps {
  /** Current step (1-based index) */
  current: number
  /** Total number of steps */
  total: number
  onPrevious?: () => void
  onNext?: () => void
  className?: string
}

const StepNav = ({
  current,
  total,
  onPrevious,
  onNext,
  className,
}: StepNavProps) => {
  const canGoPrevious = current > 1
  const canGoNext = current < total

  return (
    <nav
      className={cn('inline-flex items-center gap-1', className)}
      aria-label="Step navigation"
    >
      <button
        type="button"
        onClick={onPrevious}
        disabled={!canGoPrevious}
        aria-label="Previous"
        className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-white"
      >
        <ChevronLeft className="h-5 w-5" strokeWidth={2} />
      </button>
      <span
        className="min-w-[4rem] px-2 text-center text-sm font-medium text-gray-700"
        aria-current="step"
      >
        {current} of {total}
      </span>
      <button
        type="button"
        onClick={onNext}
        disabled={!canGoNext}
        aria-label="Next"
        className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-white"
      >
        <ChevronRight className="h-5 w-5" strokeWidth={2} />
      </button>
    </nav>
  )
}

export default StepNav
