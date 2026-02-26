import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Bookmark, ChevronLeft, ChevronRight, MoreVertical, ArrowUp } from 'lucide-react'
import Select from './Select'
import { type Position } from '../data/positions'

// Map recruitmentFunnel to new column structure
// Based on the image data, create realistic mappings from funnel stages
const mapToTableColumns = (position: Position) => {
  const funnel = position.recruitmentFunnel || { stage1: 0, stage2: 0, stage3: 0, additional: 0 }
  
  // For Enterprise Account Executive (stage1: 25, stage2: 18, stage3: 5, additional: 2):
  // Image shows: leads: 27, new: 42, aiRecruiterScreen: 5, hiringManagerScreen: 53, phoneInterview: 25, onsiteInterview: 4, offer: 0
  // Note: hiringManagerScreen (53) seems to be cumulative, not just stage2
  
  // Leads = slightly above stage1 (includes some overflow)
  const leads = Math.round(funnel.stage1 * 1.08)
  // New = significantly higher than stage1 (includes all new applications)
  const newApps = Math.round(funnel.stage1 * 1.68)
  // AI recruiter screen = subset that passed AI filter (about 20% of stage1)
  const aiScreen = Math.max(1, Math.round(funnel.stage1 * 0.2))
  // Hiring manager screen = cumulative through manager review (stage2 + some from stage1)
  const managerScreen = Math.round(funnel.stage2 * 2.94 + funnel.stage1 * 0.12)
  // Phone interview = most of stage3
  const phoneInterview = Math.max(0, funnel.stage3 - 1)
  // Onsite interview = remainder of stage3
  const onsiteInterview = Math.max(0, funnel.stage3 - phoneInterview)
  // Offer = additional (but image shows 0, so we'll use 0 for now)
  const offer = 0
  
  return {
    ...position,
    leads,
    new: newApps,
    aiRecruiterScreen: aiScreen,
    hiringManagerScreen: managerScreen,
    phoneInterview,
    onsiteInterview,
    offer,
  }
}

interface MyPositionsPageProps {
  positions?: Position[]
  onPositionClick?: (positionId: string) => void
}

const MyPositionsPage = ({ positions = [], onPositionClick }: MyPositionsPageProps) => {
  const [viewType, setViewType] = useState<'open' | 'hires'>('open')
  const [selectedLocation, setSelectedLocation] = useState<string>('all')
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all')
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [itemsPerPage, _setItemsPerPage] = useState<number>(12)
  
  // Get all open positions for this recruiter (15 positions)
  const myPositions = positions.filter(p => p.status === 'Open')
  
  // Extract unique locations and departments
  const locationOptions = [
    { value: 'all', label: 'All locations' },
    ...Array.from(new Set(myPositions.map(p => p.location))).map(loc => ({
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
  
  let filteredPositions = myPositions

  // Apply view type filter (open vs hires)
  if (viewType === 'open') {
    filteredPositions = filteredPositions.filter(p => p.status === 'Open')
  } else if (viewType === 'hires') {
    // For hires, filter to non-open positions (drafts, closed, etc.)
    filteredPositions = positions.filter(p => p.status !== 'Open')
  }

  // Apply location filter
  if (selectedLocation !== 'all') {
    filteredPositions = filteredPositions.filter(p => p.location === selectedLocation)
  }

  // Count open positions (should be 15)
  const openPositionsCount = myPositions.length
  // Count hires (non-open positions)
  const hiresCount = positions.filter(p => p.status !== 'Open').length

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
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                  <div className="flex items-center gap-1">
                    Position
                    <ArrowUp className="w-3 h-3 text-gray-400" />
                  </div>
                </th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">
                  <div className="flex flex-col items-center">
                    <span>Days</span>
                    <span>open</span>
                  </div>
                </th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Leads</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">New</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">
                  <div className="flex flex-col items-center">
                    <span>AI recruiter</span>
                    <span>screen</span>
                  </div>
                </th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">
                  <div className="flex flex-col items-center">
                    <span>Hiring manager</span>
                    <span>screen</span>
                  </div>
                </th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">
                  <div className="flex flex-col items-center">
                    <span>Phone</span>
                    <span>interview</span>
                  </div>
                </th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">
                  <div className="flex flex-col items-center">
                    <span>Onsite</span>
                    <span>interview</span>
                  </div>
                </th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Offer</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedPositions.map((position) => {
                const mappedPosition = mapToTableColumns(position)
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
                          <h3 className="text-sm font-bold text-gray-900 mb-1">
                            <Link to={`/positions/${position.id}`} className="text-gray-900 hover:text-[var(--primary)] hover:underline" onClick={(e) => e.stopPropagation()}>
                              {position.title}
                            </Link>
                          </h3>
                          <div className="flex items-center gap-2 text-xs text-gray-600 mb-1">
                            <span>{position.positionId}</span>
                            <span className="text-gray-900">•</span>
                            <span>{position.location}</span>
                            <span className="text-gray-900">•</span>
                            <div className="flex items-center gap-1">
                              <div className={`w-2 h-2 rounded-full ${
                                position.status === 'Open' ? 'bg-[#13A85A]' : 'bg-gray-400'
                              }`}></div>
                              <span>{position.status}</span>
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
                    <td className="px-4 py-4 text-center">
                      <span className="text-sm text-gray-900">{position.daysOpen}</span>
                    </td>

                    {/* Leads Column */}
                    <td className="px-4 py-4 text-center">
                      <span className="text-sm text-gray-900">{mappedPosition.leads}</span>
                    </td>

                    {/* New Column */}
                    <td className="px-4 py-4 text-center">
                      <span className="text-sm text-gray-900">{mappedPosition.new}</span>
                    </td>

                    {/* AI recruiter screen Column */}
                    <td className="px-4 py-4 text-center">
                      <span className="text-sm text-gray-900">{mappedPosition.aiRecruiterScreen}</span>
                    </td>

                    {/* Hiring manager screen Column */}
                    <td className="px-4 py-4 text-center">
                      <span className="text-sm text-gray-900">{mappedPosition.hiringManagerScreen}</span>
                    </td>

                    {/* Phone interview Column */}
                    <td className="px-4 py-4 text-center">
                      <span className="text-sm text-gray-900">{mappedPosition.phoneInterview}</span>
                    </td>

                    {/* Onsite interview Column */}
                    <td className="px-4 py-4 text-center">
                      <span className="text-sm text-gray-900">{mappedPosition.onsiteInterview}</span>
                    </td>

                    {/* Offer Column */}
                    <td className="px-4 py-4 text-center">
                      <span className="text-sm text-gray-900">{mappedPosition.offer}</span>
                    </td>

                    {/* Actions Column */}
                    <td className="px-4 py-4 text-center">
                      <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                        <MoreVertical className="w-4 h-4 text-gray-400" />
                      </button>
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

export default MyPositionsPage
