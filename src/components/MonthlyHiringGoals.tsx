const MonthlyHiringGoals = () => {
  const metrics = [
    {
      title: 'Hired',
      value: '1,240',
      percentage: '115%',
      goal: 'Sep goal: 960',
      // Simulated monthly hired numbers with realistic variations
      // Shows growth trend with natural monthly fluctuations
      trendData: [685, 742, 798, 856, 923, 1240],
      maxValue: 1300, // For scaling the bars
    },
    {
      title: 'Time to hire (days)',
      value: '24',
      percentage: '115%',
      goal: 'Sep goal: 28',
      // Simulated time to hire showing improvement with realistic variations
      // Overall downward trend with some monthly fluctuations
      trendData: [33, 31, 30, 28, 26, 24],
      maxValue: 35, // For scaling the bars
    },
    {
      title: 'Candidate match score',
      value: '4.5',
      percentage: '115%',
      goal: 'Sep goal: 4.5',
      // Simulated match scores with realistic monthly variations
      // Shows overall improvement trend with natural fluctuations
      trendData: [3.1, 3.4, 3.7, 3.9, 4.1, 4.5],
      maxValue: 5.0, // For scaling the bars
    },
    {
      title: 'Offer acceptance rate',
      value: '84%',
      percentage: '115%',
      goal: 'Sep goal: 80%',
      // Simulated acceptance rates with realistic variations
      // Gradual improvement with natural monthly fluctuations
      trendData: [71, 73, 75, 77, 79, 84],
      maxValue: 100, // For scaling the bars
    },
  ]

  const months = ['A', 'S', 'O', 'N', 'D', 'J'] // Aug 2025 - Jan 2026

  return (
    <div className="flex flex-col h-full">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly hiring goals</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
      {metrics.map((metric, index) => (
        <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-end justify-between gap-4">
            {/* Numbers Section */}
            <div className="flex-shrink-0">
              <h4 className="text-sm font-medium text-gray-600 mb-1">{metric.title}</h4>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-gray-900">{metric.value}</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-[#13A85A] text-white">
                  {metric.percentage}
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1">{metric.goal}</p>
            </div>

            {/* Trend Bar Chart */}
            <div className="flex-1 flex flex-col justify-end">
              <div className="flex items-end justify-end gap-2" style={{ height: '64px' }}>
                {metric.trendData.map((value, i) => {
                  // Calculate bar height as percentage of max value
                  const barHeightPercent = (value / metric.maxValue) * 100
                  const barHeightPx = (barHeightPercent / 100) * 64 // Container is 64px tall
                  const isLastBar = i === metric.trendData.length - 1
                  
                  return (
                    <div
                      key={i}
                      className="rounded-t transition-all"
                      style={{
                        width: '8px',
                        height: `${barHeightPx}px`,
                        minHeight: '4px',
                        maxHeight: '64px',
                        backgroundColor: isLastBar ? '#6B7280' : '#F59E0B', // Last bar is gray
                      }}
                    ></div>
                  )
                })}
              </div>
              <div className="flex justify-end gap-2 mt-1">
                {months.map((month, i) => (
                  <span key={i} className="text-xs text-gray-500" style={{ width: '8px', textAlign: 'center' }}>
                    {month}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
      </div>
    </div>
  )
}

export default MonthlyHiringGoals
