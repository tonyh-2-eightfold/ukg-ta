import { Tabs as TabsRoot, TabsList, TabsTrigger } from './ui/tabs'

interface PipelineTabsProps {
  activeTab: string
  onTabChange: (tab: string) => void
  counts?: {
    leads?: number
    contacted?: number
    employees?: number
    applicants?: number
    recruiterScreen?: number
    hmScreen?: number
    onsiteInterviewOffer?: number
    hired?: number
  }
}

const formatCount = (count: number): string => {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`
  }
  return count.toString()
}

const pipelineTabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'leads', label: 'Leads' },
  { id: 'contacted', label: 'Contacted' },
  { id: 'employees', label: 'Employees' },
  { id: 'applicants', label: 'Applicants' },
  { id: 'recruiterScreen', label: 'Recruiter Screen' },
  { id: 'hmScreen', label: 'HM Screen' },
  { id: 'onsiteInterviewOffer', label: 'Onsite Interview & Offer' },
  { id: 'hired', label: 'Hired' },
]

const PipelineTabs = ({ activeTab, onTabChange, counts }: PipelineTabsProps) => {
  const getCount = (tabId: string): string | undefined => {
    if (!counts) return undefined
    switch (tabId) {
      case 'leads':
        return counts.leads !== undefined && counts.leads !== null ? formatCount(counts.leads) : undefined
      case 'contacted':
        return counts.contacted !== undefined && counts.contacted !== null ? formatCount(counts.contacted) : undefined
      case 'employees':
        return counts.employees !== undefined && counts.employees !== null ? formatCount(counts.employees) : undefined
      case 'applicants':
        return counts.applicants !== undefined && counts.applicants !== null ? formatCount(counts.applicants) : undefined
      case 'recruiterScreen':
        return counts.recruiterScreen !== undefined && counts.recruiterScreen !== null ? formatCount(counts.recruiterScreen) : undefined
      case 'hmScreen':
        return counts.hmScreen !== undefined && counts.hmScreen !== null ? formatCount(counts.hmScreen) : undefined
      case 'onsiteInterviewOffer':
        return counts.onsiteInterviewOffer !== undefined && counts.onsiteInterviewOffer !== null ? formatCount(counts.onsiteInterviewOffer) : undefined
      case 'hired':
        return counts.hired !== undefined && counts.hired !== null ? formatCount(counts.hired) : undefined
      default:
        return undefined
    }
  }

  return (
    <div className="bg-white border-b border-gray-200">
      <TabsRoot value={activeTab} onValueChange={onTabChange} className="w-full">
        <TabsList className="h-auto bg-transparent p-0 w-full justify-start border-0">
          <div className="flex items-center overflow-x-auto w-full px-4 sm:px-6 lg:px-8">
            {pipelineTabs.map((tab) => {
              const count = getCount(tab.id)
              return (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="relative inline-flex items-center justify-center gap-2 px-4 py-3.5 whitespace-nowrap transition-all duration-200 font-semibold text-sm rounded-none border-0 bg-transparent data-[state=active]:bg-transparent data-[state=active]:text-gray-900 data-[state=active]:shadow-none hover:bg-gray-50"
                  style={{
                    fontFamily: 'DM Sans',
                    fontSize: '14px',
                    fontWeight: 600,
                    lineHeight: '1.1428571428571428em',
                    letterSpacing: '-0.04285714456013271em',
                  }}
                >
                  <span>{tab.label}</span>
                  {count && (
                    <span
                      className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-xs font-semibold ${
                        activeTab === tab.id
                          ? 'bg-gray-100 text-gray-900'
                          : 'bg-gray-50 text-gray-600'
                      }`}
                    >
                      {count}
                    </span>
                  )}
                  {/* Active indicator bar */}
                  {activeTab === tab.id && (
                    <span className="absolute bottom-0 left-0 right-0 bg-[#0D6D9E]" style={{ height: '3px' }} />
                  )}
                </TabsTrigger>
              )
            })}
          </div>
        </TabsList>
      </TabsRoot>
    </div>
  )
}

export default PipelineTabs
