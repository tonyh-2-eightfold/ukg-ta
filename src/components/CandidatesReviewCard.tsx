import { Info } from 'lucide-react'
import { Card, CardContent } from './ui/card'

interface CandidatesReviewCardProps {
  count?: number
  hasCandidates?: boolean
  onReview?: () => void
  onDone?: () => void
}

const CandidatesReviewCard = ({ 
  count = 0, 
  hasCandidates = false,
  onReview,
  onDone 
}: CandidatesReviewCardProps) => {
  return (
    <Card className="w-full">
      <CardContent className="p-6">
        {/* Top Section - Done button and Info icon */}
        <div className="flex items-start justify-between mb-6">
          {/* Done Button */}
          <button
            onClick={onDone}
            className="px-4 py-2 text-sm font-medium bg-[var(--primary)] text-white rounded-md hover:bg-[var(--primary-hover)] transition-colors"
          >
            Done
          </button>

          {/* Info Icon */}
          <button className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
            <Info className="w-3.5 h-3.5 text-gray-600" strokeWidth={2} />
          </button>
        </div>

        {/* Middle Section - Count and Message */}
        <div className="flex flex-col items-center justify-center mb-6">
          <div className="text-6xl font-bold text-[#9333EA] mb-2">
            {count}
          </div>
          <p className="text-base text-gray-900">
            {hasCandidates ? 'Candidates to review' : 'No candidates to review'}
          </p>
        </div>

        {/* Bottom Section - Review Button */}
        <div className="flex justify-center">
          <button
            onClick={onReview}
            disabled={!hasCandidates}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              hasCandidates
                ? 'border border-gray-300 text-gray-700 bg-white hover:bg-gray-50'
                : 'border border-gray-200 text-gray-400 bg-white cursor-not-allowed'
            }`}
          >
            Review candidates
          </button>
        </div>
      </CardContent>
    </Card>
  )
}

export default CandidatesReviewCard
