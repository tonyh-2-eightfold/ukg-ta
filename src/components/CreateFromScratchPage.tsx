import { useState } from 'react'
import { Search, Filter, Luggage } from 'lucide-react'
import { Button } from './ui/button'

interface CreateFromScratchPageProps {
  onBack: () => void
  onSelectTemplate?: (templateId: string, templateTitle: string) => void
}

interface PositionTemplate {
  id: string
  title: string
  lastUpdated: string
}

const CreateFromScratchPage = ({ onBack: _onBack, onSelectTemplate }: CreateFromScratchPageProps) => {
  const [searchQuery, setSearchQuery] = useState('')

  const templates: PositionTemplate[] = [
    {
      id: '1',
      title: 'Standard full-time template',
      lastUpdated: 'Last updated on 28 Jan 2025',
    },
    {
      id: '2',
      title: 'Standard part-time template',
      lastUpdated: 'Last updated on 28 Jan 2025',
    },
    {
      id: '3',
      title: 'Sales Development Representative (SDR)',
      lastUpdated: 'Last updated on 28 Jan 2025',
    },
  ]

  const filteredTemplates = templates.filter(template =>
    template.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSelectTemplate = (templateId: string, templateTitle: string) => {
    if (onSelectTemplate) {
      onSelectTemplate(templateId, templateTitle)
    } else {
      console.log('Selected template:', templateId, templateTitle)
    }
  }

  const handlePreviewTemplate = (templateId: string) => {
    console.log('Preview template:', templateId)
    // Show preview modal or navigate to preview page
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Content Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        {/* Section Title */}
        <h3 className="display-md text-gray-900 mb-6">Position template</h3>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D6D9E] focus:border-transparent text-gray-900 placeholder-gray-500"
              />
            </div>
            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Recently used */}
        <h4 className="text-base font-semibold text-gray-900 mb-4">Recently used</h4>

        {/* Template List */}
        <div className="space-y-0">
          {filteredTemplates.map((template, index) => (
            <div key={template.id}>
              <div className="grid grid-cols-12 gap-4 py-4 hover:bg-gray-50 transition-colors items-center">
                {/* Left Slot - Icon */}
                <div className="col-span-1">
                  <div className="w-10 h-10 flex items-center justify-center">
                    <Luggage className="w-6 h-6 text-gray-600" />
                  </div>
                </div>

                {/* Middle Slot - Content */}
                <div className="col-span-7 min-w-0">
                  <div className="flex flex-col gap-1">
                    <h4 className="text-base font-medium text-gray-900">
                      {template.title}
                    </h4>
                    <p className="text-sm text-gray-500">
                      {template.lastUpdated}
                    </p>
                  </div>
                </div>

                {/* Right Slot - Actions */}
                <div className="col-span-4 flex items-center gap-2 justify-end">
                  <Button variant="primaryOutline" size="default" onClick={() => handlePreviewTemplate(template.id)}>
                    Preview
                  </Button>
                  <Button variant="primary" size="default" onClick={() => handleSelectTemplate(template.id, template.title)}>
                    Select
                  </Button>
                </div>
              </div>
              {index < filteredTemplates.length - 1 && (
                <div className="border-t border-gray-200" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CreateFromScratchPage
