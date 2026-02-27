import { useState, useRef, useEffect, useMemo } from 'react'
import { X, Check } from 'lucide-react'
import { Button } from './ui/button'
import Select from './Select'
import Input from './Input'
import HybridSelect from './HybridSelect'
import { Label } from './ui/label'

interface RequisitionFormPageProps {
  onBack: () => void
  onChangeTemplate?: () => void
  onStepperReady?: (stepper: React.ReactNode) => void
  onEditApprovers?: () => void
  onFormDataChange?: (data: { title: string; location: string; jobCode?: string; [key: string]: any }) => void
  initialFormData?: { title: string; location: string; jobCode?: string; [key: string]: any }
  /** Name of the selected position template, shown in the bar */
  templateName?: string
}

const RequisitionFormPage = ({ onBack, onChangeTemplate, onStepperReady, onEditApprovers, onFormDataChange, initialFormData, templateName: templateNameProp }: RequisitionFormPageProps) => {
  const [activeSection, setActiveSection] = useState<string>('job-details')
  const displayTemplateName = templateNameProp ?? 'Enterprise Account Executive (EAE)'
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({})
  const [lastSaved] = useState<string>(() => {
    const now = new Date()
    return now.toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    })
  })

  // Update active section based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = ['job-details', 'recruiting-details', 'organization-details']
      const sections = sectionIds.map(id => ({
        id,
        element: sectionRefs.current[id]
      }))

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
  
  // Form state
  const [title, setTitle] = useState(initialFormData?.title || '')
  const [requisitionType, setRequisitionType] = useState('')
  const [employmentType, setEmploymentType] = useState('')
  const [numberOfOpenings, setNumberOfOpenings] = useState('')
  const [jobCode, setJobCode] = useState(initialFormData?.jobCode || '')
  const [location, setLocation] = useState(initialFormData?.location || '')
  const [hiringManager, setHiringManager] = useState<{ name: string; email: string; initial: string; photo?: string } | null>(null)
  const [recruiter, setRecruiter] = useState<{ name: string; email: string; initial: string; photo?: string } | null>({
    name: 'Demo',
    email: 'demo@eightfolddemo-...',
    initial: 'D',
    photo: 'https://i.pravatar.cc/150?img=68'
  })
  const [targetHireDate, setTargetHireDate] = useState('')
  const [recruitingStartDate, setRecruitingStartDate] = useState('')
  const [department, setDepartment] = useState('')
  const [subDepartment, setSubDepartment] = useState('')
  
  const topSteps = [
    { id: 1, label: 'Fill requisition form', active: true, completed: false },
    { id: 2, label: 'Request approval', active: false, completed: false },
    { id: 3, label: 'Review and send', active: false, completed: false },
  ]

  const leftRailSteps = [
    { id: 'job-details', label: 'Job details', active: activeSection === 'job-details' },
    { id: 'recruiting-details', label: 'Recruiting details', active: activeSection === 'recruiting-details' },
    { id: 'organization-details', label: 'Organization details', active: activeSection === 'organization-details' },
  ]

  // Select options
  const titleOptions = [
    { value: '1', label: 'Enterprise Account Executive' },
    { value: '2', label: 'Sales Development Representative' },
    { value: '3', label: 'Sales Operations Manager' },
  ]

  const requisitionTypeOptions = [
    { value: '1', label: 'New Position' },
    { value: '2', label: 'Replacement' },
    { value: '3', label: 'Backfill' },
  ]

  const employmentTypeOptions = [
    { value: '1', label: 'Full-time' },
    { value: '2', label: 'Part-time' },
    { value: '3', label: 'Contract' },
  ]

  const hiringManagerOptions = [
    { value: '1', label: 'John Smith' },
    { value: '2', label: 'Jane Doe' },
    { value: '3', label: 'Mike Johnson' },
  ]

  const hiringManagerData: { [key: string]: { name: string; email: string; initial: string; photo?: string } } = {
    '1': { name: 'John Smith', email: 'john.smith@example.com', initial: 'J', photo: 'https://i.pravatar.cc/150?img=12' },
    '2': { name: 'Jane Doe', email: 'jane.doe@example.com', initial: 'J', photo: 'https://i.pravatar.cc/150?img=68' },
    '3': { name: 'Mike Johnson', email: 'mike.johnson@example.com', initial: 'M', photo: 'https://i.pravatar.cc/150?img=33' },
  }

  const departmentOptions = [
    { value: '1', label: 'Sales' },
    { value: '2', label: 'Engineering' },
    { value: '3', label: 'Marketing' },
    { value: '4', label: 'Operations' },
    { value: '5', label: 'Human Resources' },
  ]

  const subDepartmentOptions = [
    { value: '1', label: 'Enterprise Sales' },
    { value: '2', label: 'SMB Sales' },
    { value: '3', label: 'Inside Sales' },
    { value: '4', label: 'Channel Sales' },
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

  return (
    <div className="relative min-h-screen pb-20">

      {/* Template Banner */}
      <div className="bg-white border-b border-gray-200 mb-6">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">Position template</p>
              <h1 className="text-lg font-semibold text-gray-900">
                {displayTemplateName}
              </h1>
            </div>
            <Button
              variant="primaryOutline"
              size="default"
              onClick={() => {
                if (onChangeTemplate) {
                  onChangeTemplate()
                } else {
                  onBack()
                }
              }}
            >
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
                  <div 
                    key={step.id} 
                    className="flex items-start gap-3"
                  >
                    {/* Step Indicator Column */}
                    <div className="flex flex-col items-center flex-shrink-0 pt-0.5">
                      {/* Circle */}
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-colors ${
                          step.active
                            ? 'border-[#0D6D9E] bg-white'
                            : 'border-gray-300 bg-white'
                        }`}
                      >
                        {step.active ? (
                          <div className="w-2.5 h-2.5 rounded-full bg-[#0D6D9E]"></div>
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                        )}
                      </div>
                      
                      {/* Connector Line */}
                      {index < leftRailSteps.length - 1 && (
                        <div
                          className={`w-0.5 mt-1.5 mb-1.5 ${
                            step.active ? 'bg-[#0D6D9E]' : 'bg-gray-200'
                          }`}
                          style={{ height: '1.25rem' }}
                        />
                      )}
                    </div>
                    
                    {/* Step Label */}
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
                        className={`text-sm ${
                          step.active
                            ? 'text-[#0D6D9E] font-medium'
                            : 'text-gray-500'
                        }`}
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
            {/* Job Details Section */}
            <div 
              id="job-details"
              ref={(el) => { sectionRefs.current['job-details'] = el }}
              className="bg-white rounded-lg border border-gray-200 scroll-mt-24"
            >
                {/* Header */}
                <div className="border-b border-gray-200 p-6">
                  <h2 className="text-lg font-semibold text-gray-900">Job Details</h2>
                </div>

                {/* Form Fields */}
                <div className="p-6">
                  <div className="space-y-4">
                    {/* Title Hybrid Select */}
                    <HybridSelect
                      label="Title*"
                      options={titleOptions}
                      value={title}
                      onChange={(value) => {
                        setTitle(value)
                        // Update parent form data
                        if (onFormDataChange) {
                          onFormDataChange({
                            title: value,
                            location,
                            jobCode,
                            requisitionType,
                            employmentType,
                            numberOfOpenings,
                          })
                        }
                      }}
                      placeholder="Type or select from the list"
                    />

                    {/* Requisition Type Select */}
                    <Select
                      label="Requisition type"
                      options={requisitionTypeOptions}
                      value={requisitionType}
                      onChange={(value) => {
                        setRequisitionType(value)
                        // Update parent form data
                        if (onFormDataChange) {
                          onFormDataChange({
                            title,
                            location,
                            jobCode,
                            requisitionType: value,
                            employmentType,
                            numberOfOpenings,
                          })
                        }
                      }}
                      placeholder="Select an option"
                    />

                    {/* Employment Type Select */}
                    <Select
                      label="Employment type"
                      options={employmentTypeOptions}
                      value={employmentType}
                      onChange={(value) => {
                        setEmploymentType(value)
                        // Update parent form data
                        if (onFormDataChange) {
                          onFormDataChange({
                            title,
                            location,
                            jobCode,
                            requisitionType,
                            employmentType: value,
                            numberOfOpenings,
                          })
                        }
                      }}
                      placeholder="Select an option"
                    />

                    {/* Number of Openings Input */}
                    <Input
                      label="Number of openings*"
                      type="number"
                      value={numberOfOpenings}
                      onChange={(value) => {
                        setNumberOfOpenings(value)
                        // Update parent form data
                        if (onFormDataChange) {
                          onFormDataChange({
                            title,
                            location,
                            jobCode,
                            requisitionType,
                            employmentType,
                            numberOfOpenings: value,
                          })
                        }
                      }}
                      placeholder=" "
                    />

                    {/* Job Code Input */}
                    <Input
                      label="Job code"
                      value={jobCode}
                      onChange={(value) => {
                        setJobCode(value)
                        // Update parent form data
                        if (onFormDataChange) {
                          onFormDataChange({
                            title,
                            location,
                            jobCode: value,
                            requisitionType,
                            employmentType,
                            numberOfOpenings,
                          })
                        }
                      }}
                      placeholder=" "
                    />

                    {/* Location Input */}
                    <Input
                      label="Location*"
                      value={location}
                      onChange={(value) => {
                        setLocation(value)
                        // Update parent form data
                        if (onFormDataChange) {
                          onFormDataChange({
                            title,
                            location: value,
                            jobCode,
                            requisitionType,
                            employmentType,
                            numberOfOpenings,
                          })
                        }
                      }}
                      placeholder=" "
                    />

                    {/* Hiring Manager Select/Card */}
                    <div>
                      <Label className="mb-1.5 block text-gray-700">
                        Hiring manager*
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
                            <div className="w-10 h-10 rounded-full bg-gray-400 flex items-center justify-center flex-shrink-0">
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
                          
                          {/* Remove Button */}
                          <button
                            type="button"
                            onClick={() => setHiringManager(null)}
                            className="w-5 h-5 rounded-full border border-red-500 flex items-center justify-center hover:bg-red-50 transition-colors flex-shrink-0"
                            aria-label="Remove hiring manager"
                          >
                            <X className="w-3 h-3 text-red-500" />
                          </button>
                        </div>
                      ) : (
                        <Select
                          options={hiringManagerOptions}
                          value=""
                          onChange={(value) => {
                            if (value && hiringManagerData[value]) {
                              setHiringManager(hiringManagerData[value])
                            }
                          }}
                          placeholder="Type or select from the list"
                        />
                      )}
                    </div>

                    {/* Recruiter Card */}
                    <div>
                      <Label className="mb-1.5 block text-gray-700">
                        Recruiter*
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
                          
                          {/* Remove Button */}
                          <button
                            type="button"
                            onClick={() => setRecruiter(null)}
                            className="w-5 h-5 rounded-full border border-red-500 flex items-center justify-center hover:bg-red-50 transition-colors flex-shrink-0"
                            aria-label="Remove recruiter"
                          >
                            <X className="w-3 h-3 text-red-500" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center px-3 py-2 border border-gray-300 border-dashed rounded-md bg-gray-50 text-gray-500 text-sm">
                          No recruiter selected
                        </div>
                      )}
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
                {/* Header */}
                <div className="border-b border-gray-200 p-6">
                  <h2 className="text-lg font-semibold text-gray-900">Recruiting Details</h2>
                </div>

                {/* Form Fields */}
                <div className="p-6">
                  <div className="space-y-4">
                    {/* Target Hire Date */}
                    <Input
                      label="Target hire date"
                      type="date"
                      value={targetHireDate}
                      onChange={setTargetHireDate}
                    />

                    {/* Recruiting Start Date */}
                    <Input
                      label="Recruiting start date"
                      type="date"
                      value={recruitingStartDate}
                      onChange={setRecruitingStartDate}
                    />
                  </div>
                </div>
            </div>

            {/* Organization Details Section */}
            <div 
              id="organization-details"
              ref={(el) => { sectionRefs.current['organization-details'] = el }}
              className="bg-white rounded-lg border border-gray-200 scroll-mt-24"
            >
                {/* Header */}
                <div className="border-b border-gray-200 p-6">
                  <h2 className="text-lg font-semibold text-gray-900">Organization Details</h2>
                </div>

                {/* Form Fields */}
                <div className="p-6">
                  <div className="space-y-4">
                    {/* Department Select */}
                    <Select
                      label="Department"
                      options={departmentOptions}
                      value={department}
                      onChange={setDepartment}
                      placeholder="Select an option"
                    />

                    {/* Sub-department Select */}
                    <Select
                      label="Sub-department"
                      options={subDepartmentOptions}
                      value={subDepartment}
                      onChange={setSubDepartment}
                      placeholder="Select an option"
                    />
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
            {/* Start slot - Cancel button and autosave info */}
            <div className="flex items-center gap-4">
              <Button variant="primaryOutline" size="default" onClick={onBack}>
                Cancel
              </Button>
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <Check className="w-3.5 h-3.5 text-gray-400" />
                <span>Autosaved {lastSaved}</span>
              </div>
            </div>

            {/* End slot - Next button */}
            <div className="flex justify-end gap-2 flex-1">
              <Button
                variant="primary"
                size="default"
                onClick={() => {
                  if (onEditApprovers) {
                    onEditApprovers()
                  } else {
                    console.log('Edit approvers clicked')
                  }
                }}
              >
                Edit approvers
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RequisitionFormPage
