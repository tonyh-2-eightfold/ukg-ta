import { Info } from 'lucide-react'
import { Card, CardContent } from './ui/card'

interface PositionHealthCardProps {
  onCalibrateClick?: () => void
}

const PositionHealthCard = ({ onCalibrateClick }: PositionHealthCardProps) => {
  const score = 85
  const circumference = 2 * Math.PI * 50 // radius = 50
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (score / 100) * circumference

  return (
    <Card className="w-full">
      <CardContent className="p-6">
        {/* Top Section - Gauge */}
        <div className="relative mb-6">
          {/* Info Icon */}
          <div className="absolute top-0 right-0">
            <button className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
              <Info className="w-3.5 h-3.5 text-gray-600" strokeWidth={2} />
            </button>
          </div>

          {/* Circular Gauge */}
          <div className="flex justify-center mb-4">
            <div className="relative w-44 h-44">
              <svg className="w-44 h-44 transform -rotate-90" viewBox="0 0 120 120">
                {/* Background circle */}
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="#E5E7EB"
                  strokeWidth="10"
                />
                {/* Progress circle */}
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="#40B09A"
                  strokeWidth="10"
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                />
              </svg>
              {/* Center text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-gray-900">{score}</span>
                <span className="text-sm text-gray-600 mt-1">Strong</span>
              </div>
            </div>
          </div>

          {/* Timestamp */}
          <p className="text-xs text-gray-500 text-center">
            Last updated a few seconds ago
          </p>
        </div>

        {/* Separator */}
        <div className="border-t border-gray-200 my-6"></div>

        {/* Bottom Section - Tasks */}
        <div className="bg-[#E0F2F1] rounded-lg p-4 -mx-2 -mb-2">
          <h3 className="text-base font-semibold text-gray-900 mb-2">
            High impact pending task
          </h3>
          
          {/* Dashed separator */}
          <div className="border-t border-dashed border-gray-300 mb-4"></div>

          {/* Task List */}
          <div className="space-y-4">
            {/* Task 1 */}
            <div className="flex items-center justify-between gap-6 border-b border-gray-200 pb-4">
              <span className="text-sm text-gray-900">Complete calibration</span>
              <button 
                onClick={onCalibrateClick}
                className="px-4 py-2 text-sm font-medium text-[#40B09A] border border-[#40B09A] rounded-md hover:bg-[#40B09A]/10 transition-colors bg-white whitespace-nowrap"
              >
                Calibrate position
              </button>
            </div>

            {/* Task 2 */}
            <div className="flex items-center justify-between gap-6 border-b border-gray-200 pb-4">
              <span className="text-sm text-gray-900">Publish the position to attract candidates</span>
              <button className="px-4 py-2 text-sm font-medium text-[#40B09A] border border-[#40B09A] rounded-md hover:bg-[#40B09A]/10 transition-colors bg-white whitespace-nowrap">
                Publish Position
              </button>
            </div>

            {/* Task 3 */}
            <div className="flex items-center justify-between gap-6">
              <span className="text-sm text-gray-900">Invite leads to apply</span>
              <button className="px-4 py-2 text-sm font-medium text-[#40B09A] border border-[#40B09A] rounded-md hover:bg-[#40B09A]/10 transition-colors bg-white whitespace-nowrap">
                Invite to apply
              </button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default PositionHealthCard
