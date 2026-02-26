import { useState } from 'react'

const WeeklyGoals = () => {
  const [showPastWeeks, setShowPastWeeks] = useState(false)

  // Calculate progress percentages
  const applicantsProgress = Math.min((37 / 30) * 100, 100) // 100% (capped)
  const screeningProgress = (175 / 200) * 100 // 87.5%
  const interviewsProgress = (18 / 20) * 100 // 90%

  // Radial chart data - each segment represents one metric
  // Colors match the legend indicators exactly
  const chartData = [
    {
      name: 'Applicants',
      value: applicantsProgress,
      fill: '#0D6D9E', // Primary blue - matches legend dot
    },
    {
      name: 'Screening',
      value: screeningProgress,
      fill: '#F59E0B', // Warning/orange - matches legend dot
    },
    {
      name: 'Interviews',
      value: interviewsProgress,
      fill: '#13A85A', // Success/green - matches legend dot
    },
  ]

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Goals this week (Nov 3 - 8)</h3>
        <button
          onClick={() => setShowPastWeeks(!showPastWeeks)}
          className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
        >
          Past weeks
        </button>
      </div>

      <div className="flex items-center gap-6 flex-1">
        {/* Radial Chart - Concentric Rings */}
        <div className="flex-shrink-0 relative" style={{ width: 160, height: 160 }}>
          <svg width="160" height="160" className="transform -rotate-90">
            <defs>
              <circle id="applicants-circle" cx="80" cy="80" r="72" fill="none" />
              <circle id="screening-circle" cx="80" cy="80" r="48" fill="none" />
              <circle id="interviews-circle" cx="80" cy="80" r="24" fill="none" />
            </defs>
            
            {/* Background circles */}
            <circle cx="80" cy="80" r="72" fill="none" stroke="#E5E7EB" strokeWidth="16" />
            <circle cx="80" cy="80" r="48" fill="none" stroke="#E5E7EB" strokeWidth="16" />
            <circle cx="80" cy="80" r="24" fill="none" stroke="#E5E7EB" strokeWidth="16" />
            
            {/* Applicants - Outer ring */}
            <circle
              cx="80"
              cy="80"
              r="72"
              fill="none"
              stroke="#0D6D9E"
              strokeWidth="16"
              strokeDasharray={`${2 * Math.PI * 72}`}
              strokeDashoffset={2 * Math.PI * 72 * (1 - applicantsProgress / 100)}
              strokeLinecap="round"
            />
            
            {/* Screening - Middle ring */}
            <circle
              cx="80"
              cy="80"
              r="48"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="16"
              strokeDasharray={`${2 * Math.PI * 48}`}
              strokeDashoffset={2 * Math.PI * 48 * (1 - screeningProgress / 100)}
              strokeLinecap="round"
            />
            
            {/* Interviews - Inner ring */}
            <circle
              cx="80"
              cy="80"
              r="24"
              fill="none"
              stroke="#13A85A"
              strokeWidth="16"
              strokeDasharray={`${2 * Math.PI * 24}`}
              strokeDashoffset={2 * Math.PI * 24 * (1 - interviewsProgress / 100)}
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Metrics List - Legend */}
        <div className="flex-1 flex flex-col justify-center space-y-4">
          {chartData.map((metric, _index) => {
            const progress = metric.name === 'Applicants' ? applicantsProgress 
                          : metric.name === 'Screening' ? screeningProgress 
                          : interviewsProgress
            const displayValue = metric.name === 'Applicants' ? '37k / 30k'
                          : metric.name === 'Screening' ? '175 / 200'
                          : '18 / 20'
            
            return (
              <div key={metric.name} className="flex flex-col gap-1">
                <div className="flex items-center gap-2 min-w-0">
                  <div 
                    className="w-3 h-3 rounded-full flex-shrink-0" 
                    style={{ backgroundColor: metric.fill }}
                  ></div>
                  <span className="text-sm font-medium text-gray-700 whitespace-nowrap">{metric.name}</span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0 pl-5">
                  <span className="text-sm font-semibold text-gray-900 whitespace-nowrap">{displayValue}</span>
                  {progress >= 100 && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-[#13A85A] text-white whitespace-nowrap">
                      +{Math.round(progress - 100)}%
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default WeeklyGoals
