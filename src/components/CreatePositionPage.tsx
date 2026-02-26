import { useState } from 'react'
import { Button } from './ui/button'

interface CreatePositionPageProps {
  onBack: () => void
  onSelectMethod?: (method: string) => void
}

const CreatePositionPage = ({ onBack: _onBack, onSelectMethod }: CreatePositionPageProps) => {
  const [_selectedMethod, setSelectedMethod] = useState<string | null>(null)

  const handleSelectMethod = (method: string) => {
    setSelectedMethod(method)
    if (onSelectMethod) {
      onSelectMethod(method)
    } else {
      // Navigate to next step or form based on method
      console.log('Selected method:', method)
    }
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Description */}
      <p className="display-md text-gray-900 mb-8">
        You can use a role or an existing position to start with
      </p>

      {/* Method Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Duplicate from role */}
        <div className="bg-white border border-gray-300 rounded-2xl p-6 hover:border-[#0D6D9E] transition-colors">
          <div className="mb-4">
            <h3 className="heading-md text-gray-900 mb-2 font-semibold">Duplicate from role</h3>
            <p className="body-normal text-gray-700">
              Streamline your process by duplicating the position details from an existing role
            </p>
          </div>
          <Button variant="primary" size="default" onClick={() => handleSelectMethod('duplicate-role')}>
            Select
          </Button>
        </div>

        {/* Duplicate position */}
        <div className="bg-white border border-gray-300 rounded-2xl p-6 hover:border-[#0D6D9E] transition-colors">
          <div className="mb-4">
            <h3 className="heading-md text-gray-900 mb-2 font-semibold">Duplicate position</h3>
            <p className="body-normal text-gray-700">
              Simplify your task by duplicating the details of a current position
            </p>
          </div>
          <Button variant="primary" size="default" onClick={() => handleSelectMethod('duplicate-position')}>
            Select
          </Button>
        </div>

        {/* Create from scratch */}
        <div className="bg-white border border-gray-300 rounded-2xl p-6 hover:border-[#0D6D9E] transition-colors">
          <div className="mb-4">
            <h3 className="heading-md text-gray-900 mb-2 font-semibold">Create from scratch</h3>
            <p className="body-normal text-gray-700">
              Start fresh and build your unique position from the ground up
            </p>
          </div>
          <Button variant="primary" size="default" onClick={() => handleSelectMethod('from-scratch')}>
            Select
          </Button>
        </div>
      </div>
    </div>
  )
}

export default CreatePositionPage
