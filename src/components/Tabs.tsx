import { Tabs as TabsRoot, TabsList, TabsTrigger } from './ui/tabs'

interface TabsProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

const tabs = [
  { id: 'overview', label: 'Overview', count: 0 },
  { id: 'my-positions', label: 'My positions', count: 15 },
  { id: 'feedback', label: 'Feedback', count: 12 },
  { id: 'approvals', label: 'Approvals', count: 2 },
  { id: 'all-positions', label: 'All positions', count: 24 },
]

const Tabs = ({ activeTab, onTabChange }: TabsProps) => {
  return (
    <div className="bg-white border-b border-gray-200">
      <TabsRoot value={activeTab} onValueChange={onTabChange} className="w-full">
        <TabsList className="h-auto bg-transparent p-0 w-full justify-start border-0">
          <div className="flex items-center overflow-x-auto w-full px-4 sm:px-6 lg:px-8">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="relative inline-flex items-center justify-center gap-2 px-4 py-3.5 whitespace-nowrap transition-all duration-200 font-semibold text-sm rounded-none border-0 bg-transparent data-[state=active]:bg-transparent data-[state=active]:text-[#0D6D9E] data-[state=active]:shadow-none hover:bg-gray-50"
                style={{
                  fontFamily: 'DM Sans',
                  fontSize: '14px',
                  fontWeight: 600,
                  lineHeight: '1.1428571428571428em',
                  letterSpacing: '-0.04285714456013271em',
                }}
              >
                <span>{tab.label}</span>
                {tab.count > 0 && (
                  <span
                    className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-xs font-semibold ${
                      activeTab === tab.id
                        ? 'bg-[#0D6D9E]/10 text-[#0D6D9E]'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
                {/* Active indicator bar */}
                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-0 right-0 bg-[#0D6D9E]" style={{ height: '4px' }} />
                )}
              </TabsTrigger>
            ))}
          </div>
        </TabsList>
      </TabsRoot>
    </div>
  )
}

export default Tabs
