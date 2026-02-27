import { useState, useRef, useEffect, useMemo } from 'react'
import { Check, FileText, Mail, Lock, X, Calendar } from 'lucide-react'
import { Button } from './ui/button'
import Select from './Select'
import { Label } from './ui/label'

interface OfferFormPageProps {
  onBack: () => void
  onChangeTemplate?: () => void
  onStepperReady?: (stepper: React.ReactNode) => void
  onEditApprovers?: () => void
  templateName: string
  candidateName?: string | null
}

const OfferFormPage = ({
  onBack,
  onChangeTemplate,
  onStepperReady,
  onEditApprovers,
  templateName,
  candidateName,
}: OfferFormPageProps) => {
  const [activeSection, setActiveSection] = useState<string>('candidate-details')
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({})
  const [lastSaved] = useState<string>(() => {
    const now = new Date()
    return now.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
  })

  const [jobTitle, setJobTitle] = useState('Grand Pooba')
  const [requisitionId] = useState('39766265') // Read-only
  const [jobLocation] = useState('San Jose, CA') // Read-only
  const [currency, setCurrency] = useState('')
  const [fixedSalary, setFixedSalary] = useState('')
  const [salaryFrequency, setSalaryFrequency] = useState('')
  const [variableBonus, setVariableBonus] = useState('')
  const [bonusFrequency, setBonusFrequency] = useState('')
  const [stockOptions, setStockOptions] = useState('')
  const [joiningBonus, setJoiningBonus] = useState('')
  const [maxTotalCompensation, setMaxTotalCompensation] = useState('')
  const [_notes, _setNotes] = useState('')
  const [_offerExpiryDate, _setOfferExpiryDate] = useState('')
  const [_targetHireDate, _setTargetHireDate] = useState('')
  const [_recruitingStartDate, _setRecruitingStartDate] = useState('')
  const [joiningDate, setJoiningDate] = useState('')
  const [recruiter] = useState<{ name: string; email: string; initial: string; photo?: string } | null>({
    name: 'Demo',
    email: 'demo@eightfolddemo-ukgdemo.com',
    initial: 'D',
  })
  const [hiringManager] = useState<{ name: string; email: string; initial: string; photo?: string } | null>({
    name: 'tony.abril@eightfolddemo-...',
    email: 'tony.abril@eightfolddemo-...',
    initial: 't',
  })
  const [candidateEmail, setCandidateEmail] = useState('')
  const [candidateNameInput, setCandidateNameInput] = useState(candidateName || '')
  const [candidateId] = useState('1063733') // Read-only, auto-generated

  // Update candidateNameInput when candidateName prop changes
  useEffect(() => {
    if (candidateName) {
      setCandidateNameInput(candidateName)
    }
  }, [candidateName])

  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = ['candidate-details', 'job-details', 'recruiting-details', 'compensation']
      const sections = sectionIds.map((id) => ({ id, element: sectionRefs.current[id] }))
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        if (section.element) {
          const rect = section.element.getBoundingClientRect()
          if (rect.top <= 100) {
            setActiveSection(section.id)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const leftRailSteps = [
    { id: 'candidate-details', label: 'Candidate details', active: activeSection === 'candidate-details' },
    { id: 'job-details', label: 'Job details', active: activeSection === 'job-details' },
    { id: 'recruiting-details', label: 'Recruiting details', active: activeSection === 'recruiting-details' },
    { id: 'compensation', label: 'Compensation', active: activeSection === 'compensation' },
  ]

  const topSteps = [
    { id: 1, label: 'Fill offer form', active: true, completed: false },
    { id: 2, label: 'Approval', active: false, completed: false },
    { id: 3, label: 'Review and send', active: false, completed: false },
  ]

  const currencyOptions = [
    { value: 'USD', label: 'USD' },
    { value: 'EUR', label: 'EUR' },
    { value: 'GBP', label: 'GBP' },
  ]

  const salaryFrequencyOptions = [
    { value: 'annual', label: 'Annual' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'biweekly', label: 'Bi-weekly' },
  ]

  const bonusFrequencyOptions = [
    { value: 'annual', label: 'Annual' },
    { value: 'quarterly', label: 'Quarterly' },
    { value: 'monthly', label: 'Monthly' },
  ]

  const stepperElement = useMemo(
    () => (
      <div className="grid grid-cols-3 pb-2 w-full gap-0">
        {topSteps.map((step, index) => (
          <div key={step.id} className="flex flex-col items-center relative">
            {index > 0 && (
              <div
                className={`absolute top-4 h-0.5 transition-colors ${
                  topSteps[index - 1].completed || topSteps[index - 1].active ? 'bg-[#0D6D9E]' : 'bg-gray-300'
                }`}
                style={{ left: '-50%', width: '100%', zIndex: 0 }}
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
    ),
    [topSteps]
  )

  useEffect(() => {
    if (onStepperReady) {
      onStepperReady(stepperElement)
    }
  }, [stepperElement, onStepperReady])

  return (
    <div className="relative min-h-screen pb-20">
      {/* Template Banner */}
      <div className="bg-white border-b border-gray-200 mb-6">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">Offer template</p>
              <h1 className="text-lg font-semibold text-gray-900">{templateName}</h1>
            </div>
            <Button variant="primaryOutline" size="default" onClick={() => (onChangeTemplate ? onChangeTemplate() : onBack())}>
              Change template
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content with Left Rail */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-12 gap-6">
          {/* Left Rail - Vertical Stepper */}
          <div className="col-span-3">
            <div className="sticky top-24 pt-12">
              <div className="space-y-0">
                {leftRailSteps.map((step, index) => (
                  <div key={step.id} className="flex items-start gap-3">
                    <div className="flex flex-col items-center flex-shrink-0 pt-0.5">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-colors ${
                          step.active ? 'border-[#0D6D9E] bg-white' : 'border-gray-300 bg-white'
                        }`}
                      >
                        {step.active ? (
                          <div className="w-2.5 h-2.5 rounded-full bg-[#0D6D9E]" />
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-gray-300" />
                        )}
                      </div>
                      {index < leftRailSteps.length - 1 && (
                        <div
                          className={`w-0.5 mt-1.5 mb-1.5 ${step.active ? 'bg-[#0D6D9E]' : 'bg-gray-200'}`}
                          style={{ height: '1.25rem' }}
                        />
                      )}
                    </div>
                    <div
                      className="flex-1 cursor-pointer flex items-center h-6"
                      onClick={() => {
                        const sectionElement = sectionRefs.current[step.id]
                        if (sectionElement) {
                          sectionElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
                          setActiveSection(step.id)
                        }
                      }}
                    >
                      <span
                        className={`text-sm ${step.active ? 'text-[#0D6D9E] font-medium' : 'text-gray-500'}`}
                      >
                        {step.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="col-span-9 space-y-6">
            {/* Candidate Details Section */}
            <div
              id="candidate-details"
              ref={(el) => { sectionRefs.current['candidate-details'] = el }}
              className="bg-white rounded-lg border border-gray-200 scroll-mt-24"
            >
              <div className="border-b border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900">Candidate Details</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {/* Candidate Name */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <Label className="text-gray-700">
                        Candidate name<span className="text-red-500 ml-0.5">*</span>
                      </Label>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          className="inline-flex items-center gap-1.5 px-2 py-1 text-xs text-[#0D6D9E] hover:text-[#0D6D9E]/80 transition-colors"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Offer letter</span>
                        </button>
                        <button
                          type="button"
                          className="inline-flex items-center gap-1.5 px-2 py-1 text-xs text-[#0D6D9E] hover:text-[#0D6D9E]/80 transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Offer email</span>
                        </button>
                      </div>
                    </div>
                    <div className="relative">
                      <input
                        type="text"
                        value={candidateNameInput}
                        onChange={(e) => setCandidateNameInput(e.target.value)}
                        className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D6D9E] focus:border-transparent text-gray-900 placeholder-gray-500"
                        placeholder=" "
                      />
                      {candidateNameInput && (
                        <button
                          type="button"
                          onClick={() => setCandidateNameInput('')}
                          className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Candidate Email */}
                  <div>
                    <Label className="mb-1.5 block text-gray-700">
                      Candidate email<span className="text-red-500 ml-0.5">*</span>
                    </Label>
                    <div className="relative">
                      <input
                        type="email"
                        value={candidateEmail}
                        onChange={(e) => setCandidateEmail(e.target.value)}
                        className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D6D9E] focus:border-transparent text-gray-900 placeholder-gray-500"
                        placeholder=" "
                      />
                      {candidateEmail && (
                        <button
                          type="button"
                          onClick={() => setCandidateEmail('')}
                          className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Candidate ID (Read-only) */}
                  <div>
                    <Label className="mb-1.5 block text-gray-700">Candidate id</Label>
                    <div className="relative">
                      <input
                        type="text"
                        value={candidateId}
                        readOnly
                        className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 cursor-not-allowed"
                        placeholder=" "
                      />
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center text-gray-400">
                        <Lock className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Job Details Section */}
            <div
              id="job-details"
              ref={(el) => { sectionRefs.current['job-details'] = el }}
              className="bg-white rounded-lg border border-gray-200 scroll-mt-24"
            >
              <div className="border-b border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900">Job Details</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {/* Job Title */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <Label className="text-gray-700">Job title</Label>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          className="inline-flex items-center gap-1.5 px-2 py-1 text-xs text-[#0D6D9E] hover:text-[#0D6D9E]/80 transition-colors"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Offer letter</span>
                        </button>
                        <button
                          type="button"
                          className="inline-flex items-center gap-1.5 px-2 py-1 text-xs text-[#0D6D9E] hover:text-[#0D6D9E]/80 transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Offer email</span>
                        </button>
                      </div>
                    </div>
                    <div className="relative">
                      <input
                        type="text"
                        value={jobTitle}
                        onChange={(e) => setJobTitle(e.target.value)}
                        className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D6D9E] focus:border-transparent text-gray-900 placeholder-gray-500"
                        placeholder=" "
                      />
                      {jobTitle && (
                        <button
                          type="button"
                          onClick={() => setJobTitle('')}
                          className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Requisition ID (Read-only) */}
                  <div>
                    <Label className="mb-1.5 block text-gray-700">Requisition id</Label>
                    <div className="relative">
                      <input
                        type="text"
                        value={requisitionId}
                        readOnly
                        className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 cursor-not-allowed"
                        placeholder=" "
                      />
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center text-gray-400">
                        <Lock className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  {/* Job Location (Read-only) */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <Label className="text-gray-700">Job location</Label>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 px-2 py-1 text-xs text-[#0D6D9E] hover:text-[#0D6D9E]/80 transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Offer letter</span>
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        type="text"
                        value={jobLocation}
                        readOnly
                        className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 cursor-not-allowed"
                        placeholder=" "
                      />
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center text-gray-400">
                        <Lock className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recruiting Details Section */}
            <div
              id="recruiting-details"
              ref={(el) => { sectionRefs.current['recruiting-details'] = el }}
              className="bg-white rounded-lg border border-gray-200 scroll-mt-24"
            >
              <div className="border-b border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900">Recruiting Details</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {/* Recruiter */}
                  <div>
                    <Label className="mb-1.5 block text-gray-700">
                      Recruiter<span className="text-red-500 ml-0.5">*</span>
                    </Label>
                    {recruiter ? (
                      <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-300 rounded-2xl w-fit">
                        {/* Avatar */}
                        {recruiter.photo ? (
                          <img
                            src={recruiter.photo}
                            alt={recruiter.name}
                            className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-gray-400 flex items-center justify-center flex-shrink-0">
                            <span className="text-sm font-semibold text-white">
                              {recruiter.initial}
                            </span>
                          </div>
                        )}

                        {/* Name and Email */}
                        <div className="flex flex-col min-w-0 flex-1">
                          <span className="text-sm font-medium text-gray-900 truncate">
                            {recruiter.name}
                          </span>
                          <span className="text-xs text-gray-600 truncate">
                            {recruiter.email}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center px-3 py-2 border border-gray-300 border-dashed rounded-md bg-gray-50 text-gray-500 text-sm">
                        No recruiter selected
                      </div>
                    )}
                  </div>

                  {/* Hiring Manager */}
                  <div>
                    <Label className="mb-1.5 block text-gray-700">
                      Hiring manager<span className="text-red-500 ml-0.5">*</span>
                    </Label>
                    {hiringManager ? (
                      <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-300 rounded-2xl w-fit">
                        {/* Avatar */}
                        {hiringManager.photo ? (
                          <img
                            src={hiringManager.photo}
                            alt={hiringManager.name}
                            className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                            <span className="text-sm font-semibold text-white">
                              {hiringManager.initial}
                            </span>
                          </div>
                        )}

                        {/* Name and Email */}
                        <div className="flex flex-col min-w-0 flex-1">
                          <span className="text-sm font-medium text-gray-900 truncate">
                            {hiringManager.name}
                          </span>
                          <span className="text-xs text-gray-600 truncate">
                            {hiringManager.email}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center px-3 py-2 border border-gray-300 border-dashed rounded-md bg-gray-50 text-gray-500 text-sm">
                        No hiring manager selected
                      </div>
                    )}
                  </div>

                  {/* Joining Date */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <Label className="text-gray-700">Joining date</Label>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 px-2 py-1 text-xs text-[#0D6D9E] hover:text-[#0D6D9E]/80 transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Offer letter</span>
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        type="date"
                        value={joiningDate}
                        onChange={(e) => setJoiningDate(e.target.value)}
                        className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D6D9E] focus:border-transparent text-gray-900 placeholder-gray-500"
                        placeholder="YYYY-MM-DD"
                      />
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center text-gray-400 pointer-events-none">
                        <Calendar className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Compensation Section */}
            <div
              id="compensation"
              ref={(el) => { sectionRefs.current['compensation'] = el }}
              className="bg-white rounded-lg border border-gray-200 scroll-mt-24"
            >
              <div className="border-b border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900">Compensation</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {/* Currency */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <Label className="text-gray-700">
                        Currency<span className="text-red-500 ml-0.5">*</span>
                      </Label>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 px-2 py-1 text-xs text-gray-600 bg-gray-100 hover:bg-gray-200 rounded transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Offer letter</span>
                      </button>
                    </div>
                    <Select
                      options={currencyOptions}
                      value={currency}
                      onChange={setCurrency}
                      placeholder="Select an option"
                    />
                  </div>

                  {/* Fixed salary */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <Label className="text-gray-700">
                        Fixed salary<span className="text-red-500 ml-0.5">*</span>
                      </Label>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 px-2 py-1 text-xs text-gray-600 bg-gray-100 hover:bg-gray-200 rounded transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Offer letter</span>
                      </button>
                    </div>
                    <input
                      type="text"
                      value={fixedSalary}
                      onChange={(e) => setFixedSalary(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D6D9E] focus:border-transparent text-gray-900 placeholder-gray-500"
                      placeholder=" "
                    />
                  </div>

                  {/* Salary frequency */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <Label className="text-gray-700">
                        Salary frequency<span className="text-red-500 ml-0.5">*</span>
                      </Label>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 px-2 py-1 text-xs text-gray-600 bg-gray-100 hover:bg-gray-200 rounded transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Offer letter</span>
                      </button>
                    </div>
                    <Select
                      options={salaryFrequencyOptions}
                      value={salaryFrequency}
                      onChange={setSalaryFrequency}
                      placeholder="Select an option"
                    />
                  </div>

                  {/* Variable bonus (%) */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <Label className="text-gray-700">Variable bonus (%)</Label>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 px-2 py-1 text-xs text-gray-600 bg-gray-100 hover:bg-gray-200 rounded transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Offer letter</span>
                      </button>
                    </div>
                    <input
                      type="text"
                      value={variableBonus}
                      onChange={(e) => setVariableBonus(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D6D9E] focus:border-transparent text-gray-900 placeholder-gray-500"
                      placeholder=" "
                    />
                  </div>

                  {/* Bonus frequency */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <Label className="text-gray-700">Bonus frequency</Label>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 px-2 py-1 text-xs text-gray-600 bg-gray-100 hover:bg-gray-200 rounded transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Offer letter</span>
                      </button>
                    </div>
                    <Select
                      options={bonusFrequencyOptions}
                      value={bonusFrequency}
                      onChange={setBonusFrequency}
                      placeholder="Select an option"
                    />
                  </div>

                  {/* Stock options */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <Label className="text-gray-700">Stock options</Label>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 px-2 py-1 text-xs text-gray-600 bg-gray-100 hover:bg-gray-200 rounded transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Offer letter</span>
                      </button>
                    </div>
                    <input
                      type="text"
                      value={stockOptions}
                      onChange={(e) => setStockOptions(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D6D9E] focus:border-transparent text-gray-900 placeholder-gray-500"
                      placeholder=" "
                    />
                  </div>

                  {/* Joining bonus */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <Label className="text-gray-700">Joining bonus</Label>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 px-2 py-1 text-xs text-gray-600 bg-gray-100 hover:bg-gray-200 rounded transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Offer letter</span>
                      </button>
                    </div>
                    <input
                      type="text"
                      value={joiningBonus}
                      onChange={(e) => setJoiningBonus(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D6D9E] focus:border-transparent text-gray-900 placeholder-gray-500"
                      placeholder=" "
                    />
                  </div>

                  {/* Max total compensation */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <Label className="text-gray-700">
                        Max total compensation<span className="text-red-500 ml-0.5">*</span>
                      </Label>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 px-2 py-1 text-xs text-gray-600 bg-gray-100 hover:bg-gray-200 rounded transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Offer letter</span>
                      </button>
                    </div>
                    <input
                      type="text"
                      value={maxTotalCompensation}
                      onChange={(e) => setMaxTotalCompensation(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D6D9E] focus:border-transparent text-gray-900 placeholder-gray-500"
                      placeholder=" "
                    />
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
            <div className="flex items-center gap-4">
              <Button variant="primaryOutline" size="default" onClick={onBack}>
                Cancel
              </Button>
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <Check className="w-3.5 h-3.5 text-gray-400" />
                <span>Autosaved {lastSaved}</span>
              </div>
            </div>
            <div className="flex justify-end gap-2 flex-1">
              <Button variant="primary" size="default" onClick={() => onEditApprovers?.()}>
                Edit approvers
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OfferFormPage
