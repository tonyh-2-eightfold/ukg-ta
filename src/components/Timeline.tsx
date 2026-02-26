import { Check } from 'lucide-react'

interface TimelineStep {
  id: number
  label: string
  active?: boolean
  completed?: boolean
  sectionId?: string
}

interface TimelineProps {
  steps: TimelineStep[]
  onStepClick?: (sectionId: string) => void
}

const Timeline = ({ steps, onStepClick }: TimelineProps) => {
  const handleClick = (step: TimelineStep) => {
    if (step.sectionId && onStepClick) {
      onStepClick(step.sectionId)
    }
  }

  return (
    <div className="space-y-0">
      {steps.map((step, index) => (
        <div 
          key={step.id} 
          className={`flex items-start gap-3 ${step.sectionId ? 'cursor-pointer' : ''}`}
          onClick={() => handleClick(step)}
        >
          {/* Step Indicator Column */}
          <div className="flex flex-col items-center flex-shrink-0">
            {/* Circle */}
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-colors ${
                step.completed
                  ? 'bg-[#0D6D9E] border-[#0D6D9E] text-white'
                  : step.active
                  ? 'border-[#0D6D9E] bg-white text-[#0D6D9E]'
                  : 'border-gray-300 bg-white text-gray-400'
              }`}
            >
              {step.completed ? (
                <Check className="w-3.5 h-3.5" />
              ) : step.active ? (
                <div className="w-2.5 h-2.5 rounded-full bg-[#0D6D9E]"></div>
              ) : (
                <div className="w-2 h-2 rounded-full bg-gray-300"></div>
              )}
            </div>
            
            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div
                className={`w-0.5 mt-1.5 mb-1.5 ${
                  step.completed ? 'bg-[#0D6D9E]' : 'bg-gray-200'
                }`}
                style={{ height: '1.25rem' }}
              />
            )}
          </div>
          
          {/* Step Label */}
          <div className="flex-1 pt-1 pb-4">
            <span
              className={`data-xs-mid transition-colors ${
                step.active
                  ? 'text-[#0D6D9E] font-medium'
                  : step.completed
                  ? 'text-gray-700'
                  : 'text-gray-500'
              }`}
            >
              {step.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Timeline
