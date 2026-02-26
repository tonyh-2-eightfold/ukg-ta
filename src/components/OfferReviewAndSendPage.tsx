import { useMemo, useEffect, useState } from 'react'
import { Check, X } from 'lucide-react'
import { Button } from './ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs'

interface OfferReviewAndSendPageProps {
  candidateName?: string | null
  requestRaised?: boolean
  onBack: () => void
  onRaiseRequest?: () => void
  onCancelRequest?: () => void
  onStepperReady?: (stepper: React.ReactNode) => void
}

const OfferReviewAndSendPage = ({ candidateName, requestRaised = false, onBack, onRaiseRequest, onCancelRequest, onStepperReady }: OfferReviewAndSendPageProps) => {
  const [reviewTab, setReviewTab] = useState<'approver' | 'letter'>('approver')
  const [showToast, setShowToast] = useState(false)

  const topSteps = useMemo(() => [
    { id: 1, label: 'Fill offer form', active: false, completed: true },
    { id: 2, label: 'Approval', active: false, completed: true },
    { id: 3, label: 'Review and send', active: !requestRaised, completed: requestRaised },
  ], [requestRaised])

  const stepperElement = useMemo(() => (
    <div className="grid grid-cols-3 pb-2 w-full gap-0">
      {topSteps.map((step, index) => (
        <div key={step.id} className="flex flex-col items-center relative">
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

  useEffect(() => {
    if (onStepperReady) {
      onStepperReady(stepperElement)
    }
  }, [stepperElement, onStepperReady])

  const handleRaiseRequest = () => {
    setShowToast(true)
    onRaiseRequest?.()
    setTimeout(() => setShowToast(false), 4000)
  }
  const handleCancelRequest = () => {
    onCancelRequest?.()
  }

  const MainColumnContent = () => (
    <>
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Candidate Details</h2>
        <div className="space-y-3 text-sm">
          <div className="flex">
            <span className="text-gray-600 w-48 shrink-0">Candidate name*:</span>
            <span className="text-gray-900">{candidateName || 'Paul Burt'}</span>
          </div>
          <div className="flex">
            <span className="text-gray-600 w-48 shrink-0">Candidate email*:</span>
            <span className="text-gray-900">autotest755@abc.com</span>
          </div>
          <div className="flex">
            <span className="text-gray-600 w-48 shrink-0">Candidate id:</span>
            <span className="text-gray-900">1063733</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Job Details</h2>
        <div className="space-y-3 text-sm">
          <div className="flex">
            <span className="text-gray-600 w-48 shrink-0">Job title:</span>
            <span className="text-gray-900">Grand Pooba</span>
          </div>
          <div className="flex">
            <span className="text-gray-600 w-48 shrink-0">Requisition id:</span>
            <span className="text-gray-900">39766265</span>
          </div>
          <div className="flex">
            <span className="text-gray-600 w-48 shrink-0">Job location:</span>
            <span className="text-gray-900">San Jose, CA</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recruiting Details</h2>
        <div className="space-y-3 text-sm">
          <div className="flex">
            <span className="text-gray-600 w-48 shrink-0">Recruiter*:</span>
            <span className="text-gray-900">Demo</span>
          </div>
          <div className="flex">
            <span className="text-gray-600 w-48 shrink-0">Hiring manager*:</span>
            <span className="text-gray-900">tony.abril@eightfolddemo-ukgdemo.com</span>
          </div>
          <div className="flex">
            <span className="text-gray-600 w-48 shrink-0">Joining date:</span>
            <span className="text-gray-900">-</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Compensation</h2>
        <div className="space-y-3 text-sm">
          <div className="flex">
            <span className="text-gray-600 w-48 shrink-0">Currency*:</span>
            <span className="text-gray-900">United States Dollar ($)</span>
          </div>
          <div className="flex">
            <span className="text-gray-600 w-48 shrink-0">Fixed salary*:</span>
            <span className="text-gray-900">200,000.00</span>
          </div>
          <div className="flex">
            <span className="text-gray-600 w-48 shrink-0">Salary frequency*:</span>
            <span className="text-gray-900">Biweekly</span>
          </div>
          <div className="flex">
            <span className="text-gray-600 w-48 shrink-0">Variable bonus (%):</span>
            <span className="text-gray-900">-</span>
          </div>
          <div className="flex">
            <span className="text-gray-600 w-48 shrink-0">Bonus frequency:</span>
            <span className="text-gray-900">-</span>
          </div>
          <div className="flex">
            <span className="text-gray-600 w-48 shrink-0">Stock options:</span>
            <span className="text-gray-900">-</span>
          </div>
          <div className="flex">
            <span className="text-gray-600 w-48 shrink-0">Joining bonus:</span>
            <span className="text-gray-900">-</span>
          </div>
          <div className="flex">
            <span className="text-gray-600 w-48 shrink-0">Max total compensation*:</span>
            <span className="text-gray-900">500,000.00</span>
          </div>
        </div>
      </div>
    </>
  )

  return (
    <div className="relative min-h-screen pb-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-8">
            <Tabs value={reviewTab} onValueChange={(v) => setReviewTab(v as 'approver' | 'letter')} className="w-full">
              <TabsList className="inline-flex p-0 h-auto bg-transparent border-b border-gray-200 rounded-none w-full mb-6">
                <TabsTrigger
                  value="approver"
                  className="rounded-none border-0 border-b-2 border-transparent data-[state=active]:border-[#0D6D9E] data-[state=active]:bg-[#0D6D9E]/10 data-[state=active]:text-[#0D6D9E] data-[state=inactive]:bg-transparent data-[state=inactive]:text-gray-900 px-4 py-3 font-medium text-sm"
                >
                  Approver&apos;s view
                </TabsTrigger>
                <TabsTrigger
                  value="letter"
                  className="rounded-none border-0 border-b-2 border-transparent data-[state=active]:border-[#0D6D9E] data-[state=active]:bg-[#0D6D9E]/10 data-[state=active]:text-[#0D6D9E] data-[state=inactive]:bg-transparent data-[state=inactive]:text-gray-700 px-4 py-3 font-medium text-sm"
                >
                  Offer letter preview
                </TabsTrigger>
              </TabsList>
              <TabsContent value="approver" className="mt-0 space-y-6">
                <MainColumnContent />
              </TabsContent>
              <TabsContent value="letter" className="mt-0">
                <div className="bg-white rounded-lg border border-gray-200 p-8 max-w-3xl">
                  <div className="text-gray-900 text-sm leading-relaxed space-y-4 font-normal">
                    <p>
                      Dear <span className="bg-gray-100 px-1 rounded">{candidateName || 'Paul Burt'}</span>,
                    </p>
                    <p>
                      We&apos;re delighted to extend this offer of employment for the position of{' '}
                      <span className="bg-gray-100 px-1 rounded">Grand Pooba</span>. Please find below an overview of terms and conditions for your anticipated employment with us:
                    </p>
                    <p>
                      Your title will be <span className="bg-gray-100 px-1 rounded">Grand Pooba</span>, and you will report to{' '}
                      <span className="bg-gray-100 px-1 rounded">tony.abril@eightfolddemo-ukgdemo.com</span>. This position is based out of{' '}
                      <span className="bg-gray-100 px-1 rounded">San Jose, CA</span> starting from{' '}
                      <span className="bg-gray-100 px-0.5 rounded inline-block min-w-[2ch]">&nbsp;</span>.
                    </p>

                    <p className="font-semibold text-gray-900 mt-6">Salary</p>
                    <p>
                      The Company will pay you a starting salary at the rate of{' '}
                      <span className="bg-gray-100 px-1 rounded">United States Dollar ($)</span>{' '}
                      <span className="bg-gray-100 px-1 rounded">500,000.00</span> payable{' '}
                      <span className="bg-gray-100 px-1 rounded">Biweekly</span>, payable in accordance with the Company&apos;s standard payroll schedule, beginning{' '}
                      <span className="bg-gray-100 px-0.5 rounded inline-block min-w-[2ch]">&nbsp;</span>.
                    </p>
                    <p>
                      The total fixed salary is <span className="bg-gray-100 px-1 rounded">United States Dollar ($)</span>{' '}
                      <span className="bg-gray-100 px-1 rounded">200,000.00</span>.
                    </p>

                    <p className="font-semibold text-gray-900 mt-6">Commission potential</p>
                    <p>
                      In addition to your base salary, you will receive{' '}
                      <span className="bg-gray-100 px-1 rounded">%</span> commission of the total fixed amount. The amount of the commission will be calculated on a{' '}
                      <span className="bg-gray-100 px-0.5 rounded inline-block min-w-[2ch]">&nbsp;</span> and will be added to payroll.
                    </p>

                    <p className="font-semibold text-gray-900 mt-6">Joining Bonus</p>
                    <p>
                      You are entitled to a{' '}
                      <span className="bg-gray-100 px-0.5 rounded inline-block min-w-[2ch]">&nbsp;</span> within the payroll of the first month according to the Company Policy.
                    </p>

                    <p className="font-semibold text-gray-900 mt-6">Stock options</p>
                    <p>
                      You are hereby granted an option to purchase{' '}
                      <span className="bg-gray-100 px-0.5 rounded inline-block min-w-[2ch]">&nbsp;</span> shares of the Company&apos;s common stock, subject to the terms and conditions of the Company&apos;s Stock Option Plan and the Stock Option Agreement. The option shall vest over a four-year period, with 25% vesting on the one-year anniversary of your start date and the remaining 75% vesting in equal monthly installments over the subsequent 36 months. The exercise price per share shall be equal to the fair market value of the Company&apos;s common stock on the date of grant.
                    </p>
                    <p className="mt-3">
                      This option is subject to your continued employment and may be modified or terminated in accordance with the Plan. Additional details regarding the exercise of your option, tax implications, and transferability restrictions will be provided in the Stock Option Agreement.
                    </p>

                    <p className="mt-8">Sincerely,</p>
                    <p><span className="bg-gray-100 px-1 rounded">Demo</span></p>

                    <p className="mt-8">Please provide your acceptance by signing your name below:</p>
                    <div className="mt-2 border-b border-gray-400 min-h-[2em] bg-gray-50 rounded px-2" style={{ minHeight: '2.5rem' }} />
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <div className="col-span-4">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Approvers</h2>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-300 rounded-2xl w-fit">
                      <img
                        src="https://i.pravatar.cc/150?img=12"
                        alt="Demo"
                        className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                      />
                      <div className="flex flex-col min-w-0 flex-1">
                        <span className="text-sm font-medium text-gray-900 truncate">Demo</span>
                        <span className="text-xs text-gray-600 truncate">demo@example.com</span>
                      </div>
                    </div>
                  </div>
                </div>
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

      {/* Confirmation Toast */}
      {showToast && (
        <div className="fixed top-4 right-4 z-[100] animate-in slide-in-from-top-5">
          <div className="bg-white rounded-lg border border-gray-200 shadow-lg p-4 flex items-center gap-3 min-w-[300px]">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
              <Check className="w-5 h-5 text-green-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Request raised successfully</p>
              <p className="text-xs text-gray-600 mt-0.5">Your offer request has been submitted for approval.</p>
            </div>
            <button
              onClick={() => setShowToast(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-[52px]">
            <div className="flex gap-2">
              <Button variant="primaryOutline" size="default" onClick={onBack}>
                Back
              </Button>
            </div>
            <div className="flex justify-end gap-2 flex-1">
              {requestRaised ? (
                <Button variant="secondary" size="default" onClick={handleCancelRequest}>
                  Cancel request
                </Button>
              ) : (
                <Button variant="primary" size="default" onClick={handleRaiseRequest}>
                  Raise request
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OfferReviewAndSendPage
