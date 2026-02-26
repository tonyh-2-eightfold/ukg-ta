import { Info } from 'lucide-react'
import { Card, CardContent } from './ui/card'
import { Button } from './ui/button'

interface PipelineActionCardProps {
  count: number
  description: string
  actionLabel: string
  onAction?: () => void
  onInfo?: () => void
  onDone?: () => void
  hasItems?: boolean
}

const PipelineActionCard = ({
  count,
  description,
  actionLabel,
  onAction,
  onInfo,
  onDone,
  hasItems = false,
}: PipelineActionCardProps) => {
  return (
    <Card className="w-full h-full flex flex-col">
      <CardContent className="p-6 flex flex-col flex-1">
        {/* Top Section - Done button and Info icon */}
        <div className="flex items-start justify-between mb-6">
          {/* Done Button (styled as badge) */}
          <Button
            variant="primary"
            size="sm"
            onClick={onDone}
            className="px-3 py-1 text-xs h-auto whitespace-nowrap"
          >
            Done
          </Button>

          {/* Info Icon Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onInfo}
            className="w-6 h-6 rounded-full border border-gray-300 hover:bg-gray-50"
          >
            <Info className="w-3.5 h-3.5 text-gray-600" strokeWidth={2} />
          </Button>
        </div>

        {/* Middle Section - Count and Description (fixed position) */}
        <div className="flex flex-col items-center justify-center mb-6">
          <div className="text-6xl font-bold text-[#9333EA] mb-2">
            {count}
          </div>
          <p className="text-base text-gray-900 text-center">
            {description}
          </p>
        </div>

        {/* Bottom Section - Action Button (fixed to bottom) */}
        <div className="flex justify-center mt-auto">
          <Button
            variant={hasItems ? "primaryOutline" : "outline"}
            size="sm"
            onClick={onAction}
            disabled={!hasItems}
            className={`whitespace-nowrap ${!hasItems ? "text-gray-400 border-gray-200" : ""}`}
          >
            {actionLabel}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default PipelineActionCard
