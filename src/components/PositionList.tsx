import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Bookmark, ChevronLeft, ChevronRight } from 'lucide-react'
import Select from './Select'
import WeeklyGoals from './WeeklyGoals'
import MonthlyHiringGoals from './MonthlyHiringGoals'
import { positions as initialPositions, type Position } from '../data/positions'

interface PositionListProps {
  positions?: Position[]
  filter?: string
  onPositionClick?: (positionId: string) => void
}

const PositionList = ({ positions = initialPositions, filter, onPositionClick }: PositionListProps) => {
  const [viewType, setViewType] = useState<'open' | 'hires'>('open')
  const [selectedLocation, setSelectedLocation] = useState<string>('all')
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all')
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [itemsPerPage, _setItemsPerPage] = useState<number>(12)
  
  // Extract unique locations and departments
  const locationOptions = [
    { value: 'all', label: 'All locations' },
    ...Array.from(new Set(positions.map(p => p.location))).map(loc => ({
      value: loc,
      label: loc,
    })),
  ]
  
  const departmentOptions = [
    { value: 'all', label: 'All departments' },
    { value: 'sales', label: 'Sales' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'operations', label: 'Operations' },
  ]
  
  let filteredPositions = filter === 'my-positions' 
    ? positions.slice(0, 3) 
    : positions

  // Apply view type filter (open vs hires)
  if (viewType === 'open') {
    filteredPositions = filteredPositions.filter(p => p.status === 'Open')
  } else if (viewType === 'hires') {
    // For hires, you might want to filter differently or show all
    // For now, keeping all positions
  }

  // Apply location filter
  if (selectedLocation !== 'all') {
    filteredPositions = filteredPositions.filter(p => p.location === selectedLocation)
  }

  // Apply department filter (would need department field in Position interface)
  // For now, this is a placeholder

  const openPositionsCount = positions.filter(p => p.status === 'Open').length
  const hiresCount = 5 // Example count for hires

  // Pagination calculations
  const totalItems = filteredPositions.length
  const totalPages = Math.ceil(totalItems / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedPositions = filteredPositions.slice(startIndex, endIndex)

  // Reset to page 1 when filters change
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1)
    }
  }, [viewType, selectedLocation, selectedDepartment, totalPages])

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  return (
    <div className="space-y-6">
      {/* Data Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <WeeklyGoals />
        </div>
        <div className="lg:col-span-2">
          <MonthlyHiringGoals />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-semibold leading-[1.35] tracking-[-0.005em] text-gray-900">My positions</h2>
          
          {/* Switcher */}
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewType('open')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                viewType === 'open'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Open positions
              <span className={`ml-2 ${viewType === 'open' ? 'text-gray-600' : 'text-gray-500'}`}>
                {openPositionsCount}
              </span>
            </button>
            <button
              onClick={() => setViewType('hires')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                viewType === 'hires'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Hires
              <span className={`ml-2 ${viewType === 'hires' ? 'text-gray-600' : 'text-gray-500'}`}>
                {hiresCount}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="px-4 py-3 border-b border-gray-200 flex items-center gap-4">
        {/* Location Filter */}
        <Select
          options={locationOptions}
          value={selectedLocation}
          onChange={setSelectedLocation}
          icon={MapPin}
        />

        {/* Department Filter */}
        <Select
          options={departmentOptions}
          value={selectedDepartment}
          onChange={setSelectedDepartment}
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Position</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Days open</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Position health</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Avg match score (Interviewing candidates)</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Recruitment funnel</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {paginatedPositions.map((position) => {
              // Determine health color
              const getHealthColor = (health: number) => {
                if (health >= 75) return '#13A85A' // Green/teal
                if (health >= 50) return '#F59E0B' // Orange
                return '#EF4444' // Red
              }

              const healthColor = getHealthColor(position.health)
              const circumference = 2 * Math.PI * 20 // radius = 20
              const strokeDasharray = circumference
              const strokeDashoffset = circumference - (position.health / 100) * circumference

              return (
                <tr 
                  key={position.id} 
                  className="hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => onPositionClick?.(position.id)}
                >
                  {/* Position Column */}
                  <td className="px-4 py-4">
                    <div className="flex items-start gap-3">
                      <Bookmark className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                      <div className="flex-1 min-w-0">
                        <h3 className="heading-xs text-gray-900 mb-1 font-bold">
                          <Link to={`/positions/${position.id}`} className="text-gray-900 hover:text-[var(--primary)] hover:underline" onClick={(e) => e.stopPropagation()}>
                            {position.title}
                          </Link>
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                          <span className="data-small-mid">{position.positionId}</span>
                          <span className="text-gray-900">•</span>
                          <span className="data-small-mid">{position.location}</span>
                          <span className="text-gray-900">•</span>
                          <div className="flex items-center gap-1">
                            <div className={`w-2 h-2 rounded-full ${
                              position.status === 'Open' ? 'bg-[#13A85A]' : 'bg-status-draft'
                            }`}></div>
                            <span className="data-small-mid">{position.status}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          {position.priority && (
                            <span className="inline-block px-2 py-0.5 rounded text-xs font-semibold bg-[#DBEAFE] text-[#0D6D9E]">
                              Priority
                            </span>
                          )}
                          {position.needsCalibration && (
                            <span className="inline-block px-2 py-0.5 rounded text-xs font-semibold bg-[#FEF3C7] text-[#92400E]">
                              Needs calibration
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Days open Column */}
                  <td className="px-4 py-4">
                    <span className="data-small-high text-gray-900">{position.daysOpen}</span>
                  </td>

                  {/* Position health Column */}
                  <td className="px-4 py-4">
                    <div className="flex items-center justify-center">
                      <div className="relative w-14 h-14">
                        <svg className="w-14 h-14 transform -rotate-90" viewBox="0 0 44 44">
                          <circle
                            cx="22"
                            cy="22"
                            r="20"
                            fill="none"
                            stroke="#E5E7EB"
                            strokeWidth="3"
                          />
                          <circle
                            cx="22"
                            cy="22"
                            r="20"
                            fill="none"
                            stroke={healthColor}
                            strokeWidth="3"
                            strokeDasharray={strokeDasharray}
                            strokeDashoffset={strokeDashoffset}
                            strokeLinecap="round"
                          />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-gray-900">
                          {position.health}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Avg match score Column */}
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((index) => (
                        <div
                          key={index}
                          className={`w-3.5 h-3.5 rounded-full ${
                            index <= position.matchScore
                              ? 'bg-[#13A85A]' // Teal/blue-green
                              : 'bg-gray-200 border border-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </td>

                  {/* Recruitment funnel Column - fixed row height, bars scale relative to row max */}
                  <td className="px-4 py-4 align-top">
                    {position.recruitmentFunnel && (() => {
                      const { stage1, stage2, stage3, additional } = position.recruitmentFunnel
                      const rowMax = Math.max(stage1, stage2, stage3, 1)
                      const barAreaHeight = 48
                      const minBarHeight = 8
                      const barHeight = (v: number) =>
                        rowMax > 0 ? `${Math.max(minBarHeight, (v / rowMax) * barAreaHeight)}px` : `${minBarHeight}px`
                      return (
                        <div className="flex items-end gap-0.5 justify-start h-[80px] pt-5">
                          {/* Stage 1 */}
                          <div className="flex flex-col items-center h-full justify-end">
                            <span className="text-xs font-medium text-gray-900 mb-1">
                              {stage1}
                            </span>
                            <div
                              className="w-[12px] bg-[#0D6D9E] rounded-t flex-shrink-0"
                              style={{ height: barHeight(stage1), minHeight: minBarHeight }}
                            />
                            <span className="text-xs text-gray-600 mt-1">Od</span>
                          </div>
                          <div className="w-3 h-0.5 bg-gray-300 mb-5 flex-shrink-0 self-end" style={{ marginBottom: '20px' }} />
                          {/* Stage 2 */}
                          <div className="flex flex-col items-center h-full justify-end">
                            <span className="text-xs font-medium text-gray-900 mb-1">
                              {stage2}
                            </span>
                            <div
                              className="w-[12px] bg-[#F59E0B] rounded-t flex-shrink-0"
                              style={{ height: barHeight(stage2), minHeight: minBarHeight }}
                            />
                            <span className="text-xs text-gray-600 mt-1">Od</span>
                          </div>
                          <div className="w-3 h-0.5 bg-gray-300 mb-5 flex-shrink-0 self-end" style={{ marginBottom: '20px' }} />
                          {/* Stage 3 */}
                          <div className="flex flex-col items-center h-full justify-end">
                            <span className="text-xs font-medium text-gray-900 mb-1">
                              {stage3}
                            </span>
                            <div
                              className="w-[12px] bg-[#A78BFA] rounded-t flex-shrink-0"
                              style={{ height: barHeight(stage3), minHeight: minBarHeight }}
                            />
                            <span className="text-xs text-gray-600 mt-1" />
                          </div>
                          {additional > 0 && (
                            <>
                              <div className="w-3 h-0.5 bg-gray-300 flex-shrink-0 self-end" style={{ marginBottom: '20px' }} />
                              <div className="flex flex-col items-center justify-end h-full" style={{ marginBottom: '20px' }}>
                                <div className="w-6 h-6 rounded-full bg-gray-800 flex items-center justify-center flex-shrink-0">
                                  <span className="text-xs font-medium text-white">+{additional}</span>
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      )
                    })()}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="p-4 border-t border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">
            Showing <span className="font-medium text-gray-900">{startIndex + 1}</span> to{' '}
            <span className="font-medium text-gray-900">{Math.min(endIndex, totalItems)}</span> of{' '}
            <span className="font-medium text-gray-900">{totalItems}</span> results
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Previous Button */}
          <button
            onClick={handlePrevious}
            disabled={currentPage === 1}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Page Numbers */}
          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
              if (
                page === 1 ||
                page === totalPages ||
                (page >= currentPage - 1 && page <= currentPage + 1)
              ) {
                return (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                      currentPage === page
                        ? 'bg-[var(--primary)] text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {page}
                  </button>
                )
              } else if (page === currentPage - 2 || page === currentPage + 2) {
                return <span key={page} className="px-2 text-gray-500">...</span>
              }
              return null
            })}
          </div>

          {/* Next Button */}
          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
      </div>
    </div>
  )
}

export default PositionList
