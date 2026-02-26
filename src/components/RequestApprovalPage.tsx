import { useState, useMemo, useEffect } from 'react'
import { X, Plus, Check } from 'lucide-react'
import { Button } from './ui/button'

interface RequestApprovalPageProps {
  onBack: () => void
  onNext?: () => void
  onStepperReady?: (stepper: React.ReactNode) => void
  stepLabels?: { step1: string; step2: string; step3: string }
  cannotRemoveFirstApprover?: boolean
}

interface User {
  name: string
  email: string
  initial: string
  photo?: string
}

const RequestApprovalPage = ({ onBack, onNext, onStepperReady, stepLabels, cannotRemoveFirstApprover }: RequestApprovalPageProps) => {
  const topSteps = [
    { id: 1, label: stepLabels?.step1 ?? 'Fill requisition form', active: false, completed: true },
    { id: 2, label: stepLabels?.step2 ?? 'Request approval', active: true, completed: false },
    { id: 3, label: stepLabels?.step3 ?? 'Review and send', active: false, completed: false },
  ]

  // Create stepper element to pass to Header
  const stepperElement = useMemo(() => (
    <div className="grid grid-cols-3 pb-2 w-full gap-0">
      {topSteps.map((step, index) => (
        <div key={step.id} className="flex flex-col items-center relative">
          {/* Connector Line - Before each step except first */}
          {index > 0 && (
            <div 
              className={`absolute top-4 h-0.5 transition-colors ${
                topSteps[index - 1].completed || topSteps[index - 1].active ? 'bg-[#0D6D9E]' : 'bg-gray-300'
              }`}
              style={{ 
                left: '-50%', 
                width: '100%',
                zIndex: 0
              }}
            />
          )}
          {/* Step Content */}
          <div className="relative z-10 flex flex-col items-center w-full">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                step.completed
                  ? 'bg-[#0D6D9E] border-[#0D6D9E] text-white'
                  : step.active
                  ? 'border-2 border-[#0D6D9E] bg-white text-[#0D6D9E]'
                  : 'border-2 border-gray-300 bg-white text-gray-400'
              }`}
            >
              {step.completed ? (
                <Check className="w-4 h-4" />
              ) : (
                <span className="text-sm font-semibold leading-none">{step.id}</span>
              )}
            </div>
            <span
              className={`mt-2 text-base font-medium whitespace-nowrap transition-colors text-center ${
                step.active ? 'text-[#0D6D9E] font-semibold' : step.completed ? 'text-gray-900' : 'text-gray-500'
              }`}
            >
              {step.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  ), [topSteps])

  // Notify parent component about stepper
  useEffect(() => {
    if (onStepperReady) {
      onStepperReady(stepperElement)
    }
  }, [stepperElement, onStepperReady])
  const [approvers] = useState<User[]>([
    { name: 'John Smith', email: 'john.smith@example.com', initial: 'J', photo: 'https://i.pravatar.cc/150?img=12' },
  ])

  const [watchers, setWatchers] = useState<User[]>([
    { name: 'Mike Johnson', email: 'mike.johnson@example.com', initial: 'M', photo: 'https://i.pravatar.cc/150?img=33' },
    { name: 'Sarah Williams', email: 'sarah.williams@example.com', initial: 'S', photo: 'https://i.pravatar.cc/150?img=47' },
  ])

  const handleRemoveApprover = (index: number) => {
    // Handle remove approver
    console.log('Remove approver', index)
  }

  const handleRemoveWatcher = (index: number) => {
    setWatchers(watchers.filter((_, i) => i !== index))
  }

  const handleAddWatcher = () => {
    // Handle add watcher
    console.log('Add watcher clicked')
  }

  const handleAddApprover = () => {
    // Handle add approver
    console.log('Add approver clicked')
  }

  const UserCard = ({ user, onRemove }: { user: User; onRemove?: () => void }) => (
    <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-300 rounded-2xl w-fit">
      {/* Avatar */}
      {user.photo ? (
        <img 
          src={user.photo} 
          alt={user.name}
          className="w-10 h-10 rounded-full object-cover flex-shrink-0"
        />
      ) : (
        <div className="w-10 h-10 rounded-full bg-gray-400 flex items-center justify-center flex-shrink-0">
          <span className="text-sm font-semibold text-white">
            {user.initial}
          </span>
        </div>
      )}
      
      {/* Name and Email */}
      <div className="flex flex-col min-w-0 flex-1">
        <span className="text-sm font-medium text-gray-900 truncate">
          {user.name}
        </span>
        <span className="text-xs text-gray-600 truncate">
          {user.email}
        </span>
      </div>
      
      {/* Remove Button - only when onRemove is provided */}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="w-5 h-5 rounded-full border border-red-500 flex items-center justify-center hover:bg-red-50 transition-colors flex-shrink-0"
          aria-label="Remove"
        >
          <X className="w-3 h-3 text-red-500" />
        </button>
      )}
    </div>
  )

  return (
    <div className="relative min-h-screen pb-20">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-6">
          {/* Approvers Section */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="border-b border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold text-gray-900">Approvers</h2>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                    {approvers.length}
                  </span>
                </div>
                <Button variant="primaryOutline" size="default" disabled>
                  Reset to default
                </Button>
              </div>
            </div>
            <div className="p-6 pt-12">
              <div className="space-y-0">
                {approvers.map((approver, index) => (
                  <div key={index} className="flex items-center gap-4 mb-12 relative">
                    {/* Step Indicator Column */}
                    <div className="flex flex-col items-center flex-shrink-0 relative">
                      {/* Circle with Check - Centered with card */}
                      <div className="w-6 h-6 rounded-full flex items-center justify-center border-2 border-[#0D6D9E] bg-white relative z-10">
                        <Check className="w-3.5 h-3.5 text-[#0D6D9E]" />
                      </div>
                      
                      {/* Connector Line - Extends to next icon */}
                      {index < approvers.length - 1 && (
                        <div 
                          className="w-0.5 bg-gray-300 absolute top-6 left-1/2 -translate-x-1/2" 
                          style={{ height: 'calc(100% + 3rem + 3rem)' }} 
                        />
                      )}
                      {index === approvers.length - 1 && (
                        <div 
                          className="w-0.5 bg-gray-300 absolute top-6 left-1/2 -translate-x-1/2" 
                          style={{ height: 'calc(3rem + 1.5rem)' }} 
                        />
                      )}
                    </div>
                    
                    {/* User Card - Vertically centered with circle */}
                    <div className="flex-1">
                      <UserCard
                        user={approver}
                        onRemove={cannotRemoveFirstApprover && index === 0 ? undefined : () => handleRemoveApprover(index)}
                      />
                    </div>
                  </div>
                ))}
                
                {/* Add Approver Step */}
                <div className="flex items-center gap-4">
                  {/* Step Indicator Column */}
                  <div className="flex flex-col items-center flex-shrink-0">
                    {/* Circle with Plus */}
                    <div className="w-6 h-6 rounded-full flex items-center justify-center border-2 border-gray-300 bg-white">
                      <Plus className="w-3.5 h-3.5 text-gray-400" />
                    </div>
                    {/* No connector line after the last step */}
                  </div>
                  
                  {/* Add Button - Vertically centered with circle */}
                  <div className="flex-1">
                    <button
                      type="button"
                      onClick={handleAddApprover}
                      className="text-sm text-gray-500 hover:text-gray-700"
                    >
                      Add approver
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Watchers Section */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="border-b border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold text-gray-900">Watchers</h2>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                    {watchers.length}
                  </span>
                </div>
                <Button variant="primaryOutline" size="default" onClick={handleAddWatcher} className="gap-1.5">
                  <Plus className="w-5 h-5" />
                  Add watcher
                </Button>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-3">
                {watchers.map((watcher, index) => (
                  <UserCard
                    key={index}
                    user={watcher}
                    onRemove={() => handleRemoveWatcher(index)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Footer Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-[52px]">
            {/* Start slot - Back button */}
            <div className="flex gap-2">
              <Button variant="primaryOutline" size="default" onClick={onBack}>
                Back
              </Button>
            </div>

            {/* End slot - Submit button */}
            <div className="flex justify-end gap-2 flex-1">
              <Button
                variant="primary"
                size="default"
                onClick={() => {
                  if (onNext) {
                    onNext()
                  } else {
                    console.log('Review before sending clicked')
                  }
                }}
              >
                Review before sending
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RequestApprovalPage
