import { useMemo, useEffect, useState } from 'react'
import { Check, X } from 'lucide-react'
import { Button } from './ui/button'

interface ReviewAndSendPageProps {
  onBack: () => void
  onSend?: () => void
  onStepperReady?: (stepper: React.ReactNode) => void
  onNavigateToPipeline?: () => void
  formData?: {
    title: string
    location: string
    jobCode?: string
    requisitionType?: string
    employmentType?: string
    numberOfOpenings?: string
    [key: string]: any
  }
}

const ReviewAndSendPage = ({ onBack, onSend, onStepperReady, onNavigateToPipeline, formData }: ReviewAndSendPageProps) => {
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [showResetModal, setShowResetModal] = useState(false)
  
  // Map values to labels for display
  const requisitionTypeOptions: { [key: string]: string } = {
    '1': 'New Position',
    '2': 'Replacement',
    '3': 'Backfill',
  }
  
  const employmentTypeOptions: { [key: string]: string } = {
    '1': 'Full-time',
    '2': 'Part-time',
    '3': 'Contract',
  }
  
  const topSteps = [
    { id: 1, label: 'Fill requisition form', active: false, completed: true },
    { id: 2, label: 'Request approval', active: false, completed: true },
    { id: 3, label: 'Review and send', active: true, completed: false },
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
  const handleSendRequisition = () => {
    setShowConfirmation(true)
    // Call onSend to create the new position
    if (onSend) {
      onSend()
    }
  }

  const handleCancelRequest = () => {
    setShowResetModal(true)
  }

  const handleResetContinue = () => {
    setShowResetModal(false)
    setShowConfirmation(false)
  }

  const handleResetCancel = () => {
    setShowResetModal(false)
  }

  return (
    <div className="relative min-h-screen pb-20">
      {/* Reset Approvals Modal */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={handleResetCancel}
          />
          
          {/* Modal */}
          <div className="relative bg-white rounded-lg border border-gray-200 shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">
                Reset approvals
              </h2>
              <p className="text-gray-600 mb-6">
                This will reset all approvals on this position. Are you sure?
              </p>
              
              {/* Modal Buttons */}
              <div className="flex justify-end gap-3">
                <Button variant="primaryOutline" size="default" onClick={handleResetCancel}>
                  Cancel
                </Button>
                <Button variant="primary" size="default" onClick={handleResetContinue}>
                  Continue
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Toast */}
      {showConfirmation && (
        <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-top-5">
          <div className="bg-white rounded-lg border border-gray-200 shadow-lg p-4 flex items-center gap-3 min-w-[300px]">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
              <Check className="w-5 h-5 text-green-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Requisition sent successfully</p>
              <p className="text-xs text-gray-600 mt-0.5">Your requisition has been submitted for approval.</p>
            </div>
            <button
              onClick={() => setShowConfirmation(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-12 gap-6">
          {/* Left Side - Job Details, Recruiting Details, Organization Details */}
          <div className="col-span-8 space-y-6">
            {/* Job Details Section */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Job Details</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex">
                    <span className="text-gray-600 w-40">Title:</span>
                    <span className="text-gray-900">{formData?.title || 'Software Engineer'}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-600 w-40">Requisition Type:</span>
                    <span className="text-gray-900">
                      {formData?.requisitionType 
                        ? requisitionTypeOptions[formData.requisitionType] || formData.requisitionType
                        : 'New Position'}
                    </span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-600 w-40">Employment Type:</span>
                    <span className="text-gray-900">
                      {formData?.employmentType 
                        ? employmentTypeOptions[formData.employmentType] || formData.employmentType
                        : 'Full-time'}
                    </span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-600 w-40">Number of Openings:</span>
                    <span className="text-gray-900">{formData?.numberOfOpenings || '1'}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-600 w-40">Job Code:</span>
                    <span className="text-gray-900">{formData?.jobCode || 'ENG-001'}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-600 w-40">Location:</span>
                    <span className="text-gray-900">{formData?.location || 'San Francisco, CA'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recruiting Details Section */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Recruiting Details</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex">
                    <span className="text-gray-600 w-40">Target Hire Date:</span>
                    <span className="text-gray-900">March 15, 2025</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-600 w-40">Recruiting Start Date:</span>
                    <span className="text-gray-900">January 20, 2025</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Organization Details Section */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Organization Details</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex">
                    <span className="text-gray-600 w-40">Department:</span>
                    <span className="text-gray-900">Engineering</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-600 w-40">Sub-department:</span>
                    <span className="text-gray-900">Backend Engineering</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Approvers and Watchers */}
          <div className="col-span-4">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="space-y-6">
                {/* Approvers Section */}
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Approvers</h2>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-300 rounded-2xl w-fit">
                      <img 
                        src="https://i.pravatar.cc/150?img=12" 
                        alt="John Smith"
                        className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                      />
                      <div className="flex flex-col min-w-0 flex-1">
                        <span className="text-sm font-medium text-gray-900 truncate">John Smith</span>
                        <span className="text-xs text-gray-600 truncate">john.smith@example.com</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Watchers Section */}
                <div className="border-t border-gray-200 pt-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Watchers</h2>
                  <div className="flex flex-wrap gap-3">
                    <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-300 rounded-2xl w-fit">
                      <img 
                        src="https://i.pravatar.cc/150?img=33" 
                        alt="Mike Johnson"
                        className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                      />
                      <div className="flex flex-col min-w-0 flex-1">
                        <span className="text-sm font-medium text-gray-900 truncate">Mike Johnson</span>
                        <span className="text-xs text-gray-600 truncate">mike.johnson@example.com</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-300 rounded-2xl w-fit">
                      <img 
                        src="https://i.pravatar.cc/150?img=47" 
                        alt="Sarah Williams"
                        className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                      />
                      <div className="flex flex-col min-w-0 flex-1">
                        <span className="text-sm font-medium text-gray-900 truncate">Sarah Williams</span>
                        <span className="text-xs text-gray-600 truncate">sarah.williams@example.com</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Footer Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-[52px]">
            {/* Start slot - Back/View approvers button */}
            <div className="flex gap-2">
              {showConfirmation ? (
                <Button
                  variant="primaryOutline"
                  size="default"
                  onClick={() => {
                    console.log('View approvers clicked')
                  }}
                >
                  View approvers
                </Button>
              ) : (
                <Button variant="primaryOutline" size="default" onClick={onBack}>
                  Back
                </Button>
              )}
            </div>

            {/* End slot - Send/Position pipeline and Cancel request buttons */}
            <div className="flex justify-end gap-2 flex-1">
              {showConfirmation ? (
                <>
                  <Button variant="primaryOutline" size="default" onClick={handleCancelRequest}>
                    Cancel request
                  </Button>
                  <Button
                    variant="primary"
                    size="default"
                    onClick={() => {
                      if (onNavigateToPipeline) {
                        onNavigateToPipeline()
                      } else if (onSend) {
                        onSend()
                      } else {
                        console.log('Position pipeline clicked')
                      }
                    }}
                  >
                    Position pipeline
                  </Button>
                </>
              ) : (
                <Button variant="primary" size="default" onClick={handleSendRequisition}>
                  Send requisition
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReviewAndSendPage
