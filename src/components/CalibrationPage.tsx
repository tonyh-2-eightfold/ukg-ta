import { useState } from 'react'
import { MoreVertical, Search, X, Plus, ChevronDown, ChevronUp, Info, AlignLeft, AlignCenter, AlignRight, Link, Image, Type, Quote, List, Pencil, CheckCircle2, Circle } from 'lucide-react'
import Header from './Header'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Slider } from './ui/slider'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select'

interface CalibrationPageProps {
  positionTitle?: string
  onBack?: () => void
  onConfirmCalibration?: () => void
  onShareWithHiringManager?: () => void
}

interface IdealCandidate {
  id: string
  name: string
  email: string
  photo?: string
  initial: string
}

const CalibrationPage = ({ 
  positionTitle = 'Position', 
  onBack,
  onConfirmCalibration,
  onShareWithHiringManager
}: CalibrationPageProps) => {
  const [whoToHire, setWhoToHire] = useState(positionTitle)
  const [jobLocations, setJobLocations] = useState<string[]>(['San Francisco, CA'])
  const [idealCandidates, setIdealCandidates] = useState<IdealCandidate[]>([])
  const [skills, setSkills] = useState<string[]>([])
  const [jobTitles, setJobTitles] = useState<string[]>([])
  const [companies, setCompanies] = useState<string[]>([])
  const [industries, setIndustries] = useState<string[]>([])
  const [seniorityLevels, setSeniorityLevels] = useState<string[]>([])
  const [experienceType, setExperienceType] = useState<'total' | 'relevant'>('total')
  const [yearsRange, setYearsRange] = useState<[number, number]>([0, 30])
  const [schools, setSchools] = useState<string[]>([])
  const [degrees, setDegrees] = useState<string[]>([])
  const [graduationYearFrom, setGraduationYearFrom] = useState<string>('n/a')
  const [graduationYearTo, setGraduationYearTo] = useState<string>('n/a')
  const [skillsOpen, setSkillsOpen] = useState(true)
  const [experienceOpen, setExperienceOpen] = useState(true)
  const [educationOpen, setEducationOpen] = useState(true)
  const [advancedOptionsOpen, setAdvancedOptionsOpen] = useState(false)
  const [relocationAllowed, setRelocationAllowed] = useState(false)
  const [confidentialPosition, setConfidentialPosition] = useState(false)
  const [workplaceType, setWorkplaceType] = useState<string>('')
  const [excludeShortTenures, setExcludeShortTenures] = useState<string>('')
  const [allowReferenceCalibration, setAllowReferenceCalibration] = useState(false)
  const [jobApplicationLink, setJobApplicationLink] = useState('https://app.eightfold.ai/careers/job?pid=39766265&cid={{candidateId}}&dor')
  const [jobDescription, setJobDescription] = useState('')
  const [calibrationNotes, setCalibrationNotes] = useState(`1. Mission, Objectives, and Milestones (Clarify things that we don't know):
2. Review Hiring Plan (10-15 minutes):
3. Interview Process Outline:`)
  const [completenessOpen, setCompletenessOpen] = useState(false)
  const [roleSearch, setRoleSearch] = useState('')
  const [showMoreRoles, setShowMoreRoles] = useState(false)
  const [showMoreCandidates, setShowMoreCandidates] = useState(false)
  const [showMoreTopSkills, setShowMoreTopSkills] = useState(false)
  const [showMoreTopCompanies, setShowMoreTopCompanies] = useState(false)
  const [showMoreTopSchools, setShowMoreTopSchools] = useState(false)
  
  // Top skills, companies, and schools data - based on position title
  const getTopSkills = () => {
    const titleLower = whoToHire.toLowerCase()
    if (titleLower.includes('engineer') || titleLower.includes('developer') || titleLower.includes('software')) {
      return ['JavaScript', 'React', 'TypeScript', 'Node.js', 'Python', 'Java', 'SQL', 'AWS']
    } else if (titleLower.includes('manager') || titleLower.includes('director')) {
      return ['Project Management', 'Agile', 'Leadership', 'Strategic Planning', 'Team Management', 'Budget Management', 'Stakeholder Management', 'Process Improvement']
    } else if (titleLower.includes('sales') || titleLower.includes('account')) {
      return ['CRM', 'Salesforce', 'Negotiation', 'Client Relations', 'Pipeline Management', 'Revenue Growth', 'Account Management', 'Cold Calling']
    } else if (titleLower.includes('marketing')) {
      return ['Digital Marketing', 'SEO', 'Content Strategy', 'Social Media', 'Analytics', 'Campaign Management', 'Brand Management', 'Market Research']
    } else if (titleLower.includes('data') || titleLower.includes('analyst')) {
      return ['SQL', 'Python', 'Data Analysis', 'Tableau', 'Machine Learning', 'Statistics', 'Excel', 'Power BI']
    }
    return ['Communication', 'Problem Solving', 'Teamwork', 'Leadership', 'Project Management', 'Analytics', 'Strategic Thinking', 'Time Management']
  }
  
  const getTopCompanies = () => {
    const titleLower = whoToHire.toLowerCase()
    if (titleLower.includes('engineer') || titleLower.includes('developer') || titleLower.includes('software') || titleLower.includes('data')) {
      return ['Google', 'Microsoft', 'Amazon', 'Apple', 'Meta', 'Netflix', 'Uber', 'Airbnb']
    } else if (titleLower.includes('sales') || titleLower.includes('account')) {
      return ['Salesforce', 'Oracle', 'SAP', 'Adobe', 'IBM', 'Dell', 'HP', 'Cisco']
    } else if (titleLower.includes('marketing')) {
      return ['Google', 'Meta', 'Amazon', 'Apple', 'Microsoft', 'Adobe', 'HubSpot', 'Salesforce']
    }
    return ['Google', 'Microsoft', 'Amazon', 'Apple', 'Meta', 'IBM', 'Oracle', 'Salesforce']
  }
  
  const getTopSchools = () => {
    const titleLower = whoToHire.toLowerCase()
    if (titleLower.includes('engineer') || titleLower.includes('developer') || titleLower.includes('software') || titleLower.includes('data')) {
      return ['Stanford University', 'MIT', 'UC Berkeley', 'Carnegie Mellon', 'University of Washington', 'Georgia Tech', 'UT Austin', 'University of Illinois']
    } else if (titleLower.includes('business') || titleLower.includes('manager') || titleLower.includes('sales')) {
      return ['Harvard Business School', 'Wharton', 'Stanford GSB', 'Kellogg', 'MIT Sloan', 'Columbia Business School', 'Booth', 'Tuck']
    }
    return ['Stanford University', 'MIT', 'UC Berkeley', 'Harvard University', 'Carnegie Mellon', 'University of Washington', 'Cornell University', 'Princeton University']
  }

  // Sample roles – match position type
  const getSampleRoles = () => {
    const titleLower = whoToHire.toLowerCase()
    if (titleLower.includes('engineer') || titleLower.includes('developer') || titleLower.includes('software')) {
      return [
        { id: '1', title: 'Software Engineer', company: 'Engineering' },
        { id: '2', title: 'Senior Developer', company: 'Platform' },
        { id: '3', title: 'Staff Engineer', company: 'Infrastructure' },
        { id: '4', title: 'Engineering Manager', company: 'Engineering' },
        { id: '5', title: 'DevOps Engineer', company: 'Operations' },
      ]
    }
    if (titleLower.includes('manager') || titleLower.includes('director') || titleLower.includes('product')) {
      return [
        { id: '1', title: 'Product Manager', company: 'Product' },
        { id: '2', title: 'Senior PM', company: 'Growth' },
        { id: '3', title: 'Director of Product', company: 'Product' },
        { id: '4', title: 'Program Manager', company: 'Operations' },
        { id: '5', title: 'Technical PM', company: 'Engineering' },
      ]
    }
    if (titleLower.includes('sales') || titleLower.includes('account')) {
      return [
        { id: '1', title: 'Account Executive', company: 'Sales' },
        { id: '2', title: 'Sales Representative', company: 'Sales' },
        { id: '3', title: 'Enterprise Account Manager', company: 'Sales' },
        { id: '4', title: 'Business Development', company: 'Sales' },
        { id: '5', title: 'Sales Manager', company: 'Sales' },
      ]
    }
    if (titleLower.includes('marketing')) {
      return [
        { id: '1', title: 'Marketing Manager', company: 'Marketing' },
        { id: '2', title: 'Content Strategist', company: 'Marketing' },
        { id: '3', title: 'Digital Marketing Specialist', company: 'Marketing' },
        { id: '4', title: 'Brand Manager', company: 'Marketing' },
        { id: '5', title: 'Growth Marketing', company: 'Marketing' },
      ]
    }
    if (titleLower.includes('data') || titleLower.includes('analyst')) {
      return [
        { id: '1', title: 'Data Scientist', company: 'Analytics' },
        { id: '2', title: 'Data Analyst', company: 'Analytics' },
        { id: '3', title: 'Business Intelligence Analyst', company: 'Analytics' },
        { id: '4', title: 'ML Engineer', company: 'Data' },
        { id: '5', title: 'Analytics Manager', company: 'Analytics' },
      ]
    }
    return [
      { id: '1', title: 'Software Engineer', company: 'Engineering' },
      { id: '2', title: 'Product Manager', company: 'Product' },
      { id: '3', title: 'Sales Representative', company: 'Sales' },
      { id: '4', title: 'Marketing Specialist', company: 'Marketing' },
      { id: '5', title: 'Data Analyst', company: 'Analytics' },
    ]
  }

  // Sample candidates – match position type (titles/companies align with getTopCompanies and role type)
  const getSampleCandidates = () => {
    const titleLower = whoToHire.toLowerCase()
    if (titleLower.includes('engineer') || titleLower.includes('developer') || titleLower.includes('software')) {
      return [
        { id: '1', name: 'Sarah Johnson', title: 'Senior Software Engineer', company: 'Google', initial: 'SJ', matchScore: 4.5 },
        { id: '2', name: 'Michael Chen', title: 'Staff Engineer', company: 'Microsoft', initial: 'MC', matchScore: 4.2 },
        { id: '3', name: 'Emily Rodriguez', title: 'Backend Developer', company: 'Amazon', initial: 'ER', matchScore: 3.8 },
        { id: '4', name: 'David Kim', title: 'Engineering Manager', company: 'Meta', initial: 'DK', matchScore: 4.7 },
        { id: '5', name: 'Lisa Wang', title: 'Frontend Engineer', company: 'Apple', initial: 'LW', matchScore: 4.0 },
      ]
    }
    if (titleLower.includes('manager') || titleLower.includes('director') || titleLower.includes('product')) {
      return [
        { id: '1', name: 'James Wilson', title: 'Senior Product Manager', company: 'Google', initial: 'JW', matchScore: 4.5 },
        { id: '2', name: 'Priya Patel', title: 'Director of Product', company: 'Microsoft', initial: 'PP', matchScore: 4.2 },
        { id: '3', name: 'Alex Rivera', title: 'Product Manager', company: 'Amazon', initial: 'AR', matchScore: 3.8 },
        { id: '4', name: 'Jordan Lee', title: 'Group PM', company: 'Meta', initial: 'JL', matchScore: 4.7 },
        { id: '5', name: 'Sam Taylor', title: 'Technical Product Manager', company: 'Apple', initial: 'ST', matchScore: 4.0 },
      ]
    }
    if (titleLower.includes('sales') || titleLower.includes('account')) {
      return [
        { id: '1', name: 'Chris Martinez', title: 'Account Executive', company: 'Salesforce', initial: 'CM', matchScore: 4.5 },
        { id: '2', name: 'Rachel Green', title: 'Enterprise Sales Rep', company: 'Oracle', initial: 'RG', matchScore: 4.2 },
        { id: '3', name: 'Kevin Nguyen', title: 'Sales Manager', company: 'Adobe', initial: 'KN', matchScore: 3.8 },
        { id: '4', name: 'Maria Santos', title: 'Senior Account Manager', company: 'SAP', initial: 'MS', matchScore: 4.7 },
        { id: '5', name: 'Tom Anderson', title: 'Business Development', company: 'Cisco', initial: 'TA', matchScore: 4.0 },
      ]
    }
    if (titleLower.includes('marketing')) {
      return [
        { id: '1', name: 'Nina Foster', title: 'Marketing Manager', company: 'Google', initial: 'NF', matchScore: 4.5 },
        { id: '2', name: 'Marcus Bell', title: 'Digital Marketing Lead', company: 'Meta', initial: 'MB', matchScore: 4.2 },
        { id: '3', name: 'Sofia Cruz', title: 'Content Strategist', company: 'Amazon', initial: 'SC', matchScore: 3.8 },
        { id: '4', name: 'Jake Morrison', title: 'Brand Manager', company: 'Apple', initial: 'JM', matchScore: 4.7 },
        { id: '5', name: 'Elena Vasquez', title: 'Growth Marketing', company: 'HubSpot', initial: 'EV', matchScore: 4.0 },
      ]
    }
    if (titleLower.includes('data') || titleLower.includes('analyst')) {
      return [
        { id: '1', name: 'Emily Rodriguez', title: 'Data Scientist', company: 'Amazon', initial: 'ER', matchScore: 4.5 },
        { id: '2', name: 'Ryan Liu', title: 'Senior Data Analyst', company: 'Google', initial: 'RL', matchScore: 4.2 },
        { id: '3', name: 'Jessica Park', title: 'ML Engineer', company: 'Microsoft', initial: 'JP', matchScore: 3.8 },
        { id: '4', name: 'Omar Hassan', title: 'Analytics Manager', company: 'Meta', initial: 'OH', matchScore: 4.7 },
        { id: '5', name: 'Yuki Tanaka', title: 'BI Analyst', company: 'Netflix', initial: 'YT', matchScore: 4.0 },
      ]
    }
    return [
      { id: '1', name: 'Sarah Johnson', title: 'Senior Software Engineer', company: 'Google', initial: 'SJ', matchScore: 4.5 },
      { id: '2', name: 'Michael Chen', title: 'Product Manager', company: 'Microsoft', initial: 'MC', matchScore: 4.2 },
      { id: '3', name: 'Emily Rodriguez', title: 'Data Scientist', company: 'Amazon', initial: 'ER', matchScore: 3.8 },
      { id: '4', name: 'David Kim', title: 'Engineering Manager', company: 'Meta', initial: 'DK', matchScore: 4.7 },
      { id: '5', name: 'Lisa Wang', title: 'UX Designer', company: 'Apple', initial: 'LW', matchScore: 4.0 },
    ]
  }
  
  const allTopSkills = getTopSkills()
  const allTopCompanies = getTopCompanies()
  const allTopSchools = getTopSchools()
  
  const displayedTopSkills = showMoreTopSkills ? allTopSkills : allTopSkills.slice(0, 3)
  const displayedTopCompanies = showMoreTopCompanies ? allTopCompanies : allTopCompanies.slice(0, 3)
  const displayedTopSchools = showMoreTopSchools ? allTopSchools : allTopSchools.slice(0, 3)
  
  const allRoles = getSampleRoles()
  const displayedRoles = showMoreRoles ? allRoles : allRoles.slice(0, 3)
  const filteredRoles = displayedRoles.filter(role => 
    role.title.toLowerCase().includes(roleSearch.toLowerCase()) ||
    role.company.toLowerCase().includes(roleSearch.toLowerCase())
  )
  
  const allSampleCandidates = getSampleCandidates()
  const displayedCandidates = showMoreCandidates ? allSampleCandidates : allSampleCandidates.slice(0, 3)
  
  // Calculate completeness percentage based on filled fields
  const calculateCompleteness = () => {
    let completed = 0
    const total = 5
    
    // Check job locations
    if (jobLocations.length > 0) completed++
    // Check ideal candidates (need at least 3)
    if (idealCandidates.length >= 3) completed++
    // Check skills (need at least 3)
    if (skills.length >= 3) completed++
    // Check job titles (need at least 3)
    if (jobTitles.length >= 3) completed++
    // Check years of experience range
    if (yearsRange[0] > 0 || yearsRange[1] < 30) completed++
    
    return Math.round((completed / total) * 100)
  }
  
  const completenessPercentage = calculateCompleteness()
  
  const seniorityOptions = ['CXO', 'Vice President', 'Director', 'Manager', 'Senior', 'Mid-level', 'Entry', 'Intern']
  const degreeOptions = ['Doctorate', 'Masters', 'Bachelors', 'Certificate']
  
  // Generate year options from current year going back 50 years, plus n/a
  const currentYear = new Date().getFullYear()
  const yearOptions = ['n/a', ...Array.from({ length: 50 }, (_, i) => String(currentYear - i))]

  const handleRemoveLocation = (locationToRemove: string) => {
    setJobLocations(jobLocations.filter(loc => loc !== locationToRemove))
  }

  const handleAddLocation = () => {
    // This will be handled by a dialog or input in the future
    const newLocation = prompt('Enter a new location:')
    if (newLocation && newLocation.trim()) {
      setJobLocations([...jobLocations, newLocation.trim()])
    }
  }

  const handleAddIdealCandidate = () => {
    // This will be handled by a dialog or search in the future
    console.log('Add ideal candidate')
  }

  const handleRemoveIdealCandidate = (candidateId: string) => {
    setIdealCandidates(idealCandidates.filter(c => c.id !== candidateId))
  }

  const handleAddSkill = () => {
    const newSkill = prompt('Enter a skill:')
    if (newSkill && newSkill.trim()) {
      setSkills([...skills, newSkill.trim()])
    }
  }

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(skills.filter(skill => skill !== skillToRemove))
  }

  const handleAddJobTitle = () => {
    const newJobTitle = prompt('Enter a job title:')
    if (newJobTitle && newJobTitle.trim()) {
      setJobTitles([...jobTitles, newJobTitle.trim()])
    }
  }

  const handleRemoveJobTitle = (titleToRemove: string) => {
    setJobTitles(jobTitles.filter(title => title !== titleToRemove))
  }

  const handleAddCompany = () => {
    const newCompany = prompt('Enter a company:')
    if (newCompany && newCompany.trim()) {
      setCompanies([...companies, newCompany.trim()])
    }
  }

  const handleRemoveCompany = (companyToRemove: string) => {
    setCompanies(companies.filter(company => company !== companyToRemove))
  }

  const handleAddIndustry = () => {
    const newIndustry = prompt('Enter an industry:')
    if (newIndustry && newIndustry.trim()) {
      setIndustries([...industries, newIndustry.trim()])
    }
  }

  const handleRemoveIndustry = (industryToRemove: string) => {
    setIndustries(industries.filter(industry => industry !== industryToRemove))
  }

  const handleSeniorityToggle = (level: string) => {
    if (seniorityLevels.includes(level)) {
      setSeniorityLevels(seniorityLevels.filter(l => l !== level))
    } else {
      setSeniorityLevels([...seniorityLevels, level])
    }
  }

  const handleAddSchool = () => {
    const newSchool = prompt('Enter a school:')
    if (newSchool && newSchool.trim()) {
      setSchools([...schools, newSchool.trim()])
    }
  }

  const handleRemoveSchool = (schoolToRemove: string) => {
    setSchools(schools.filter(school => school !== schoolToRemove))
  }

  const handleDegreeToggle = (degree: string) => {
    if (degrees.includes(degree)) {
      setDegrees(degrees.filter(d => d !== degree))
    } else {
      setDegrees([...degrees, degree])
    }
  }

  const handleRangeChange = (values: number[]) => {
    setYearsRange([values[0], values[1]])
  }

  const formatYearValue = (value: number): string => {
    return value >= 30 ? '30+' : String(value)
  }

  return (
    <div>
      <Header
        title="Calibration"
        breadcrumbs={[
          {
            label: 'Home',
            onClick: onBack,
          },
          {
            label: positionTitle,
          },
        ]}
        subtitle="Calibration captures the job requirements as agreed with the hiring manager."
        primaryAction={{
          label: 'Confirm calibration',
          onClick: onConfirmCalibration,
          size: 'Medium',
        }}
        secondaryActions={
          <>
            <Button variant="primaryOutline" size="default" onClick={onShareWithHiringManager}>
              Share with hiring manager
            </Button>
            <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
              <MoreVertical className="w-5 h-5 text-gray-600" strokeWidth={2} />
            </button>
          </>
        }
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* First Section: Who do you want to hire? */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Who do you want to hire?
              </h3>
              
              {/* Position */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Position
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    type="text"
                    value={whoToHire}
                    onChange={(e) => setWhoToHire(e.target.value)}
                    placeholder="Search for job title or role"
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Job locations */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Job locations
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  {jobLocations.map((location, index) => (
                    <div
                      key={index}
                      className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-full"
                    >
                      <span className="text-sm text-gray-900">{location}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveLocation(location)}
                        className="w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center hover:bg-gray-200 transition-colors"
                        aria-label={`Remove ${location}`}
                      >
                        <X className="w-3 h-3 text-gray-600" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={handleAddLocation}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                    aria-label="Add more locations"
                  >
                    <Plus className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>
            </div>

            {/* Second Section: Who is your ideal candidate? */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Who is your ideal candidate?
              </h3>
              
              <p className="text-sm text-gray-600">
                Candidates you have hired before, given offer to, or would hire in the future.
              </p>
              
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Ideal candidate
                </label>
                <div className="flex items-center gap-3 flex-wrap">
                  {idealCandidates.map((candidate) => (
                    <div
                      key={candidate.id}
                      className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-300 rounded-2xl"
                    >
                      {/* Avatar */}
                      {candidate.photo ? (
                        <img 
                          src={candidate.photo} 
                          alt={candidate.name}
                          className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-gray-400 flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-semibold text-white">
                            {candidate.initial}
                          </span>
                        </div>
                      )}
                      
                      {/* Name and Email */}
                      <div className="flex flex-col min-w-0 flex-1">
                        <span className="text-sm font-medium text-gray-900 truncate">
                          {candidate.name}
                        </span>
                        <span className="text-xs text-gray-600 truncate">
                          {candidate.email}
                        </span>
                      </div>
                      
                      {/* Remove Button */}
                      <button
                        type="button"
                        onClick={() => handleRemoveIdealCandidate(candidate.id)}
                        className="w-5 h-5 rounded-full border border-red-500 flex items-center justify-center hover:bg-red-50 transition-colors flex-shrink-0"
                        aria-label="Remove candidate"
                      >
                        <X className="w-3 h-3 text-red-500" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={handleAddIdealCandidate}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                    aria-label="Add ideal candidate"
                  >
                    <Plus className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>
            </div>

            {/* Third Section: Refine your requirements */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Refine your requirements
              </h3>

              <div className="space-y-8">
                {/* Skills/keywords subsection */}
              <div className="space-y-4">
                <button
                  type="button"
                  onClick={() => setSkillsOpen(!skillsOpen)}
                  className="flex items-center gap-2 w-full text-left"
                >
                  {skillsOpen ? (
                    <ChevronUp className="w-4 h-4 text-gray-600" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-600" />
                  )}
                  <label className="text-sm font-semibold text-gray-900 cursor-pointer">
                    Skills/keywords
                  </label>
                </button>
                {skillsOpen && (
                  <div className="pl-6">
                    <div className="flex flex-wrap items-center gap-2">
                      {skills.map((skill, index) => (
                    <div
                      key={index}
                      className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-full"
                    >
                      <span className="text-sm text-gray-900">{skill}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill)}
                        className="w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center hover:bg-gray-200 transition-colors"
                        aria-label={`Remove ${skill}`}
                      >
                        <X className="w-3 h-3 text-gray-600" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={handleAddSkill}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                    aria-label="Add skill"
                  >
                    <Plus className="w-4 h-4 text-gray-600" />
                  </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Experience subsection */}
              <div className="space-y-4 pt-2">
                <button
                  type="button"
                  onClick={() => setExperienceOpen(!experienceOpen)}
                  className="flex items-center gap-2 w-full text-left"
                >
                  {experienceOpen ? (
                    <ChevronUp className="w-4 h-4 text-gray-600" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-600" />
                  )}
                  <h4 className="text-base font-semibold text-gray-900">
                    Experience
                  </h4>
                </button>
                {experienceOpen && (
                  <div className="pl-6 space-y-4">
                    {/* Job titles */}
                    <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-3">
                    Job titles
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    {jobTitles.map((title, index) => (
                      <div
                        key={index}
                        className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-full"
                      >
                        <span className="text-sm text-gray-900">{title}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveJobTitle(title)}
                          className="w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center hover:bg-gray-200 transition-colors"
                          aria-label={`Remove ${title}`}
                        >
                          <X className="w-3 h-3 text-gray-600" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={handleAddJobTitle}
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                      aria-label="Add job title"
                    >
                      <Plus className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>

                {/* Companies */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-3">
                    Companies
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    {companies.map((company, index) => (
                      <div
                        key={index}
                        className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-full"
                      >
                        <span className="text-sm text-gray-900">{company}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveCompany(company)}
                          className="w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center hover:bg-gray-200 transition-colors"
                          aria-label={`Remove ${company}`}
                        >
                          <X className="w-3 h-3 text-gray-600" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={handleAddCompany}
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                      aria-label="Add company"
                    >
                      <Plus className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>

                {/* Industries */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-3">
                    Industries
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    {industries.map((industry, index) => (
                      <div
                        key={index}
                        className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-full"
                      >
                        <span className="text-sm text-gray-900">{industry}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveIndustry(industry)}
                          className="w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center hover:bg-gray-200 transition-colors"
                          aria-label={`Remove ${industry}`}
                        >
                          <X className="w-3 h-3 text-gray-600" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={handleAddIndustry}
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                      aria-label="Add industry"
                    >
                      <Plus className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>

                {/* Preferred seniority level */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-3">
                    Preferred seniority level
                  </label>
                  <div className="flex flex-wrap gap-4">
                    {seniorityOptions.map((level) => (
                      <label
                        key={level}
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={seniorityLevels.includes(level)}
                          onChange={() => handleSeniorityToggle(level)}
                          className="w-4 h-4 rounded border-gray-300 text-[#0D6D9E] focus:ring-[#0D6D9E] focus:ring-2"
                        />
                        <span className="text-sm text-gray-900">{level}</span>
                      </label>
                    ))}
                  </div>
                </div>

                    {/* Years of experience */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-3">
                        Years of experience
                      </label>
                      
                      {/* Radio buttons */}
                      <div className="flex gap-6 mb-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="experienceType"
                            value="total"
                            checked={experienceType === 'total'}
                            onChange={() => setExperienceType('total')}
                            className="w-4 h-4 border-gray-300 text-[#0D6D9E] focus:ring-[#0D6D9E] focus:ring-2"
                          />
                          <span className="text-sm text-gray-900">Total years</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="experienceType"
                            value="relevant"
                            checked={experienceType === 'relevant'}
                            onChange={() => setExperienceType('relevant')}
                            className="w-4 h-4 border-gray-300 text-[#0D6D9E] focus:ring-[#0D6D9E] focus:ring-2"
                          />
                          <span className="text-sm text-gray-900">Years relevant to the position</span>
                        </label>
                      </div>

                      {/* Range slider */}
                      <div className="relative py-4">
                        {/* Labels */}
                        <div className="flex justify-between mb-2">
                          <span className="text-xs text-gray-600">0</span>
                          <span className="text-xs text-gray-600">30+</span>
                        </div>
                        
                        {/* Slider */}
                        <Slider
                          value={yearsRange}
                          onValueChange={handleRangeChange}
                          min={0}
                          max={30}
                          step={1}
                          className="w-full"
                        />
                        
                        {/* Selected values */}
                        <div className="flex justify-center mt-6">
                          <span className="text-sm font-medium text-gray-900">
                            {formatYearValue(yearsRange[0])} - {formatYearValue(yearsRange[1])} years
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Education subsection */}
              <div className="space-y-4 pt-2">
                  <button
                    type="button"
                    onClick={() => setEducationOpen(!educationOpen)}
                    className="flex items-center gap-2 w-full text-left"
                  >
                    {educationOpen ? (
                      <ChevronUp className="w-4 h-4 text-gray-600" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-600" />
                    )}
                    <h4 className="text-base font-semibold text-gray-900">
                      Education
                    </h4>
                  </button>
                  {educationOpen && (
                    <div className="pl-6 space-y-4">
                      {/* Schools */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-3">
                          Schools
                        </label>
                        <div className="flex flex-wrap items-center gap-2">
                          {schools.map((school, index) => (
                            <div
                              key={index}
                              className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-full"
                            >
                              <span className="text-sm text-gray-900">{school}</span>
                              <button
                                type="button"
                                onClick={() => handleRemoveSchool(school)}
                                className="w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center hover:bg-gray-200 transition-colors"
                                aria-label={`Remove ${school}`}
                              >
                                <X className="w-3 h-3 text-gray-600" />
                              </button>
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={handleAddSchool}
                            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                            aria-label="Add school"
                          >
                            <Plus className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>
                      </div>

                      {/* Degrees */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-3">
                          Degrees
                        </label>
                        <div className="flex flex-wrap gap-4">
                          {degreeOptions.map((degree) => (
                            <label
                              key={degree}
                              className="flex items-center gap-2 cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                checked={degrees.includes(degree)}
                                onChange={() => handleDegreeToggle(degree)}
                                className="w-4 h-4 rounded border-gray-300 text-[#0D6D9E] focus:ring-[#0D6D9E] focus:ring-2"
                              />
                              <span className="text-sm text-gray-900">{degree}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      {/* Graduation year */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-3">
                          Graduation year
                        </label>
                        <div className="flex items-center gap-3">
                          <Select value={graduationYearFrom} onValueChange={setGraduationYearFrom}>
                            <SelectTrigger className="w-32">
                              <SelectValue placeholder="n/a" />
                            </SelectTrigger>
                            <SelectContent>
                              {yearOptions.map((year) => (
                                <SelectItem key={year} value={year}>
                                  {year}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <span className="text-sm text-gray-600">to</span>
                          <Select value={graduationYearTo} onValueChange={setGraduationYearTo}>
                            <SelectTrigger className="w-32">
                              <SelectValue placeholder="n/a" />
                            </SelectTrigger>
                            <SelectContent>
                              {yearOptions.map((year) => (
                                <SelectItem key={year} value={year}>
                                  {year}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Advanced Options subsection */}
                <div className="space-y-4 pt-2">
                  <button
                    type="button"
                    onClick={() => setAdvancedOptionsOpen(!advancedOptionsOpen)}
                    className="flex items-center gap-2 w-full text-left mb-0"
                  >
                    {advancedOptionsOpen ? (
                      <ChevronUp className="w-4 h-4 text-gray-600" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-600" />
                    )}
                    <h4 className="text-base font-semibold text-gray-900">
                      Advanced Options
                    </h4>
                  </button>

                  {advancedOptionsOpen && (
                    <div className="space-y-6 pl-6">
                      {/* Location Preferences */}
                      <div>
                    <div className="flex items-center gap-2 mb-3">
                      <h4 className="text-sm font-semibold text-gray-900">
                        Location Preferences
                      </h4>
                      <button className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50">
                        <Info className="w-3 h-3 text-gray-400" />
                      </button>
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={relocationAllowed}
                        onChange={(e) => setRelocationAllowed(e.target.checked)}
                        className="w-4 h-4 rounded border-gray-300 text-[#0D6D9E] focus:ring-[#0D6D9E] focus:ring-2"
                      />
                      <span className="text-sm text-gray-900">Relocation Allowed</span>
                    </label>
                  </div>

                  {/* Workplace Type */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <h4 className="text-sm font-semibold text-gray-900">
                        Workplace Type
                      </h4>
                      <button className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50">
                        <Info className="w-3 h-3 text-gray-400" />
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-4">
                      {['Onsite', 'Hybrid', 'Remote'].map((type) => (
                        <label key={type} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="workplaceType"
                            value={type}
                            checked={workplaceType === type}
                            onChange={(e) => setWorkplaceType(e.target.value)}
                            className="w-4 h-4 border-gray-300 text-[#0D6D9E] focus:ring-[#0D6D9E] focus:ring-2"
                          />
                          <span className="text-sm text-gray-900">{type}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Exclude short tenures */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <h4 className="text-sm font-semibold text-gray-900">
                        Exclude short tenures
                      </h4>
                      <button className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50">
                        <Info className="w-3 h-3 text-gray-400" />
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-4">
                      {['Do not exclude', 'Less than 6 months', 'Less than 1 year'].map((option) => (
                        <label key={option} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="excludeShortTenures"
                            value={option}
                            checked={excludeShortTenures === option}
                            onChange={(e) => setExcludeShortTenures(e.target.value)}
                            className="w-4 h-4 border-gray-300 text-[#0D6D9E] focus:ring-[#0D6D9E] focus:ring-2"
                          />
                          <span className="text-sm text-gray-900">{option}</span>
                        </label>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      Average tenure of the most recent 3 positions.
                    </p>
                  </div>

                  {/* Settings */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <h4 className="text-sm font-semibold text-gray-900">
                        Settings
                      </h4>
                      <button className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50">
                        <Info className="w-3 h-3 text-gray-400" />
                      </button>
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={confidentialPosition}
                        onChange={(e) => setConfidentialPosition(e.target.checked)}
                        className="w-4 h-4 rounded border-gray-300 text-[#0D6D9E] focus:ring-[#0D6D9E] focus:ring-2"
                      />
                      <span className="text-sm text-gray-900">Confidential Position</span>
                    </label>
                  </div>

                  {/* Candidate Position Visibility Settings */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <h4 className="text-sm font-semibold text-gray-900">
                        Candidate Position Visibility Settings
                      </h4>
                      <button className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50">
                        <Info className="w-3 h-3 text-gray-400" />
                      </button>
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={allowReferenceCalibration}
                        onChange={(e) => setAllowReferenceCalibration(e.target.checked)}
                        className="w-4 h-4 rounded border-gray-300 text-[#0D6D9E] focus:ring-[#0D6D9E] focus:ring-2"
                      />
                      <span className="text-sm text-gray-900">
                        Allow as a reference calibration in Calibration Assistant
                      </span>
                    </label>
                  </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Job Description Section */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Job Description
              </h3>

              {/* Job Application Link */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Job Application Link
                </label>
                <div className="flex items-center gap-2">
                  <Input
                    type="text"
                    value={jobApplicationLink}
                    onChange={(e) => setJobApplicationLink(e.target.value)}
                    className="flex-1"
                  />
                  <Button variant="primaryOutline" size="default">
                    Go
                  </Button>
                </div>
              </div>

              {/* Job Description Rich Text Editor */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Job Description
                </label>
                <div className="border border-gray-300 rounded-md focus-within:ring-2 focus-within:ring-[#0D6D9E] focus-within:ring-offset-2 focus-within:border-[#0D6D9E] flex flex-col">
                  {/* Rich text editor toolbar */}
                  <div className="flex items-center gap-1 p-2 bg-gray-50 border-b border-gray-200 flex-wrap rounded-t-md">
                    {/* Text Style Dropdown */}
                    <Select defaultValue="normal">
                      <SelectTrigger className="w-24 h-8 text-xs border-0 bg-transparent shadow-none">
                        <SelectValue>Normal</SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="normal">Normal</SelectItem>
                        <SelectItem value="h1">Heading 1</SelectItem>
                        <SelectItem value="h2">Heading 2</SelectItem>
                        <SelectItem value="h3">Heading 3</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="w-px h-6 bg-gray-300"></div>
                    
                    {/* Text Formatting */}
                    <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Bold">
                      <span className="text-sm font-bold">B</span>
                    </button>
                    <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Italic">
                      <span className="text-sm italic">I</span>
                    </button>
                    <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Underline">
                      <span className="text-sm underline">U</span>
                    </button>
                    <div className="w-px h-6 bg-gray-300"></div>
                    
                    {/* Blockquote */}
                    <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Blockquote">
                      <Quote className="w-4 h-4 text-gray-600" />
                    </button>
                    <div className="w-px h-6 bg-gray-300"></div>
                    
                    {/* Lists */}
                    <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Bullet List">
                      <List className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Numbered List">
                      <span className="text-sm">1.</span>
                    </button>
                    <div className="w-px h-6 bg-gray-300"></div>
                    
                    {/* Alignment */}
                    <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Align Left">
                      <AlignLeft className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Align Center">
                      <AlignCenter className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Align Right">
                      <AlignRight className="w-4 h-4 text-gray-600" />
                    </button>
                    <div className="w-px h-6 bg-gray-300"></div>
                    
                    {/* Insert */}
                    <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Insert Link">
                      <Link className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Insert Image">
                      <Image className="w-4 h-4 text-gray-600" />
                    </button>
                    <div className="w-px h-6 bg-gray-300"></div>
                    
                    {/* Text Formatting/Color */}
                    <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Text Formatting">
                      <Type className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                  
                  {/* Content Area */}
                  <textarea
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="Describe the role to help candidates learn about this opportunity."
                    className="w-full min-h-[300px] p-4 border-0 outline-none text-sm resize-none rounded-b-md italic text-gray-400"
                  />
                </div>
              </div>

              {/* AI Assistant Section */}
              <div className="border border-purple-200 rounded-lg p-4 bg-purple-50/30">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <Search className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 mb-3">
                      Update information that job seekers want to know?
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Button variant="secondary" size="default">
                        Create a Job Description using similar position JD
                      </Button>
                      <Button variant="primaryOutline" size="default" className="gap-1.5">
                        <Pencil className="w-5 h-5" />
                        Enter prompt
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Save Button */}
              <div className="flex justify-center pt-4">
                <Button variant="primary" size="lg">
                  Save Job Description
                </Button>
              </div>
            </div>

            {/* Calibration Notes Section */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Calibration Notes
              </h3>

              {/* Rich Text Editor */}
              <div className="border border-gray-300 rounded-md focus-within:ring-2 focus-within:ring-[#0D6D9E] focus-within:ring-offset-2 focus-within:border-[#0D6D9E] flex flex-col">
                {/* Rich text editor toolbar */}
                <div className="flex items-center gap-1 p-2 bg-gray-50 border-b border-gray-200 flex-wrap rounded-t-md">
                  {/* Font Size Dropdown */}
                  <Select defaultValue="normal">
                    <SelectTrigger className="w-20 h-8 text-xs border-0 bg-transparent shadow-none">
                      <SelectValue>Normal</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  {/* Font Family Dropdown */}
                  <Select defaultValue="sans-serif">
                    <SelectTrigger className="w-24 h-8 text-xs border-0 bg-transparent shadow-none">
                      <SelectValue>Sans Serif</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sans-serif">Sans Serif</SelectItem>
                      <SelectItem value="serif">Serif</SelectItem>
                      <SelectItem value="monospace">Monospace</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="w-px h-6 bg-gray-300"></div>
                  
                  {/* Text Formatting */}
                  <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Bold">
                    <span className="text-sm font-bold">B</span>
                  </button>
                  <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Italic">
                    <span className="text-sm italic">I</span>
                  </button>
                  <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Underline">
                    <span className="text-sm underline">U</span>
                  </button>
                  <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Text Color">
                    <div className="flex flex-col items-center">
                      <span className="text-xs">A</span>
                      <div className="w-3 h-1 bg-black rounded"></div>
                    </div>
                  </button>
                  <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Link">
                    <Link className="w-4 h-4 text-gray-600" />
                  </button>
                  <div className="w-px h-6 bg-gray-300"></div>
                  
                  {/* Lists */}
                  <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Bullet List">
                    <List className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Numbered List">
                    <span className="text-sm">1.</span>
                  </button>
                  <div className="w-px h-6 bg-gray-300"></div>
                  
                  {/* Alignment */}
                  <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Align Left">
                    <AlignLeft className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Align Center">
                    <AlignCenter className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Align Right">
                    <AlignRight className="w-4 h-4 text-gray-600" />
                  </button>
                  <div className="w-px h-6 bg-gray-300"></div>
                  
                  {/* Clear Formatting */}
                  <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Clear Formatting">
                    <span className="text-xs">T<sub className="text-[10px]">x</sub></span>
                  </button>
                </div>
                
                {/* Content Area */}
                <textarea
                  value={calibrationNotes}
                  onChange={(e) => setCalibrationNotes(e.target.value)}
                  className="w-full min-h-[300px] p-4 border-0 outline-none text-sm resize-none rounded-b-md"
                />
              </div>

              {/* Save Notes Button */}
              <div className="flex justify-start pt-2">
                <Button variant="primary" size="default">
                  Save Notes
                </Button>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-1">
            {/* Calibration Completeness Card */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <button
                type="button"
                onClick={() => setCompletenessOpen(!completenessOpen)}
                className="flex items-center justify-between w-full text-left py-2"
              >
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-semibold text-gray-900">
                    Calibration Completeness
                  </h3>
                  <span className="text-sm font-medium text-[#13A85A]">
                    {completenessPercentage}%
                  </span>
                </div>
                {completenessOpen ? (
                  <ChevronUp className="w-4 h-4 text-gray-600" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-600" />
                )}
              </button>

              {completenessOpen && (
                <div className="space-y-3 pt-2">
                  {/* Add job location(s) */}
                  <div className="flex items-center gap-2">
                    {jobLocations.length > 0 ? (
                      <CheckCircle2 className="w-5 h-5 text-[#13A85A] flex-shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-gray-300 flex-shrink-0" />
                    )}
                    <span className="text-sm text-gray-900">Add job location(s).</span>
                  </div>

                  {/* Add at least 3 ideal candidates */}
                  <div className="flex items-center gap-2">
                    {idealCandidates.length >= 3 ? (
                      <CheckCircle2 className="w-5 h-5 text-[#13A85A] flex-shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-gray-300 flex-shrink-0" />
                    )}
                    <span className="text-sm text-gray-900">Add at least 3 ideal candidates.</span>
                  </div>

                  {/* Add at least 3 preferred skills */}
                  <div className="flex items-center gap-2">
                    {skills.length >= 3 ? (
                      <CheckCircle2 className="w-5 h-5 text-[#13A85A] flex-shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-gray-300 flex-shrink-0" />
                    )}
                    <span className="text-sm text-gray-900">Add at least 3 preferred skills.</span>
                  </div>

                  {/* Add at least 3 alternate job titles */}
                  <div className="flex items-center gap-2">
                    {jobTitles.length >= 3 ? (
                      <CheckCircle2 className="w-5 h-5 text-[#13A85A] flex-shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-gray-300 flex-shrink-0" />
                    )}
                    <span className="text-sm text-gray-900">Add at least 3 alternate job titles.</span>
                  </div>

                  {/* Range of experience */}
                  <div className="flex items-center gap-2">
                    {(yearsRange[0] > 0 || yearsRange[1] < 30) ? (
                      <CheckCircle2 className="w-5 h-5 text-[#13A85A] flex-shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-gray-300 flex-shrink-0" />
                    )}
                    <span className="text-sm text-gray-900">Range of experience.</span>
                  </div>
                </div>
              )}
            </div>

            {/* Metrics Card */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 mt-6">
              <div className="grid grid-cols-3 gap-4">
                {/* Candidates */}
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#40B09A] mb-1">
                    1.2k
                  </div>
                  <div className="text-sm text-gray-500">
                    Candidates
                  </div>
                </div>

                {/* Likely to Respond */}
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#40B09A] mb-1">
                    147
                  </div>
                  <div className="flex items-center justify-center gap-1">
                    <div className="text-sm text-gray-500">
                      <span>Likely to</span>
                      <br />
                      <span>Respond</span>
                    </div>
                    <button className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 flex-shrink-0">
                      <Info className="w-3 h-3 text-gray-400" />
                    </button>
                  </div>
                </div>

                {/* Diversity */}
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#40B09A] mb-1">
                    43%
                  </div>
                  <div className="flex items-center justify-center gap-1">
                    <div className="text-sm text-gray-500">
                      Diversity
                    </div>
                    <button className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 flex-shrink-0">
                      <Info className="w-3 h-3 text-gray-400" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Calibration Assistant Card */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 mt-6">
              <h3 className="text-base font-semibold text-gray-900 mb-2">
                Calibration assistant
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Preview and copy from calibrations
              </p>

              {/* Roles in your company subsection */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">
                  Roles in your company
                </h4>
                
                {/* Search */}
                <div className="relative mb-3">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    type="text"
                    value={roleSearch}
                    onChange={(e) => setRoleSearch(e.target.value)}
                    placeholder="Search roles..."
                    className="pl-10"
                  />
                </div>

                {/* Role Cards */}
                <div className="space-y-2 mb-3">
                  {filteredRoles.map((role) => (
                    <div
                      key={role.id}
                      className="p-3 border border-gray-200 rounded-lg hover:border-[#0D6D9E] transition-colors cursor-pointer"
                    >
                      <div className="text-sm font-medium text-gray-900">{role.title}</div>
                      <div className="text-xs text-gray-500">{role.company}</div>
                    </div>
                  ))}
                </div>

                {/* Add more / See more */}
                {!showMoreRoles && allRoles.length > 3 && (
                  <button
                    type="button"
                    onClick={() => setShowMoreRoles(true)}
                    className="text-sm text-[#0D6D9E] hover:text-[#0A5A7A] font-medium"
                  >
                    See more
                  </button>
                )}
                {showMoreRoles && (
                  <button
                    type="button"
                    onClick={() => setShowMoreRoles(false)}
                    className="text-sm text-[#0D6D9E] hover:text-[#0A5A7A] font-medium"
                  >
                    Show less
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    // Handle add more roles
                    console.log('Add more roles')
                  }}
                  className="ml-4 text-sm text-[#0D6D9E] hover:text-[#0A5A7A] font-medium"
                >
                  Add more
                </button>
              </div>

              {/* Sample candidate subsection */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-3">
                  Sample candidate
                </h4>

                {/* Candidate Cards */}
                <div className="space-y-3 mb-3">
                  {displayedCandidates.map((candidate) => (
                    <div
                      key={candidate.id}
                      className="p-3 border border-gray-200 rounded-lg"
                    >
                      <div className="flex items-start gap-3">
                        {/* Avatar */}
                        <div className="w-10 h-10 rounded-full bg-gray-400 flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-semibold text-white">
                            {candidate.initial}
                          </span>
                        </div>
                        
                        {/* Name, Title/Company, and Match Score */}
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-gray-900">{candidate.name}</div>
                          <div className="text-xs text-gray-500 mb-2">{candidate.title} • {candidate.company}</div>
                          
                          {/* Match Score */}
                          <div className="flex items-center gap-1 mb-2">
                              {[1, 2, 3, 4, 5].map((index) => {
                                const fullCount = Math.floor(candidate.matchScore)
                                const hasHalf = candidate.matchScore % 1 !== 0
                                const isFull = index <= fullCount
                                const isHalf = hasHalf && index === fullCount + 1
                                
                                if (isFull) {
                                  return (
                                    <div
                                      key={index}
                                      className="w-2.5 h-2.5 rounded-full bg-[#0D6D9E]"
                                    />
                                  )
                                } else if (isHalf) {
                                  return (
                                    <div
                                      key={index}
                                      className="w-2.5 h-2.5 rounded-full relative bg-[#0D6D9E] overflow-hidden"
                                    >
                                      <div className="absolute inset-0 bg-gray-200 rounded-full" style={{ clipPath: 'inset(0 0 0 50%)' }} />
                                    </div>
                                  )
                                } else {
                                  return (
                                    <div
                                      key={index}
                                      className="w-2.5 h-2.5 rounded-full bg-gray-200"
                                    />
                                  )
                                }
                              })}
                          </div>
                          
                          {/* Add as ideal button */}
                          <button
                            onClick={() => {
                              // Handle add as ideal candidate
                              const newCandidate: IdealCandidate = {
                                id: candidate.id,
                                name: candidate.name,
                                email: `${candidate.name.toLowerCase().replace(' ', '.')}@example.com`,
                                initial: candidate.initial,
                              }
                              setIdealCandidates([...idealCandidates, newCandidate])
                            }}
                            className="px-3 py-1.5 text-xs font-medium text-[#0D6D9E] border border-[#0D6D9E] rounded-md hover:bg-[#0D6D9E]/10 transition-colors"
                          >
                            Add as ideal
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* See more */}
                {!showMoreCandidates && allSampleCandidates.length > 3 && (
                  <button
                    type="button"
                    onClick={() => setShowMoreCandidates(true)}
                    className="text-sm text-[#0D6D9E] hover:text-[#0A5A7A] font-medium"
                  >
                    See more
                  </button>
                )}
                {showMoreCandidates && (
                  <button
                    type="button"
                    onClick={() => setShowMoreCandidates(false)}
                    className="text-sm text-[#0D6D9E] hover:text-[#0A5A7A] font-medium"
                  >
                    Show less
                  </button>
                )}
              </div>

              {/* Top skills subsection */}
              <div className="mt-6">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">
                  Top skills
                </h4>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  {displayedTopSkills.map((skill, index) => (
                    <div
                      key={index}
                      className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-full"
                    >
                      <span className="text-sm text-gray-900">{skill}</span>
                      <button
                        type="button"
                        onClick={() => {
                          // Handle add skill from chip
                          if (!skills.includes(skill)) {
                            setSkills([...skills, skill])
                          }
                        }}
                        className="w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center hover:bg-gray-200 transition-colors flex-shrink-0"
                        aria-label={`Add ${skill}`}
                      >
                        <Plus className="w-3 h-3 text-gray-600" />
                      </button>
                    </div>
                  ))}
                </div>
                {!showMoreTopSkills && allTopSkills.length > 3 && (
                  <button
                    type="button"
                    onClick={() => setShowMoreTopSkills(true)}
                    className="text-sm text-[#0D6D9E] hover:text-[#0A5A7A] font-medium"
                  >
                    See more
                  </button>
                )}
                {showMoreTopSkills && (
                  <button
                    type="button"
                    onClick={() => setShowMoreTopSkills(false)}
                    className="text-sm text-[#0D6D9E] hover:text-[#0A5A7A] font-medium"
                  >
                    Show less
                  </button>
                )}
              </div>

              {/* Top companies subsection */}
              <div className="mt-6">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">
                  Top companies
                </h4>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  {displayedTopCompanies.map((company, index) => (
                    <div
                      key={index}
                      className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-full"
                    >
                      <span className="text-sm text-gray-900">{company}</span>
                      <button
                        type="button"
                        onClick={() => {
                          // Handle add company from chip
                          if (!companies.includes(company)) {
                            setCompanies([...companies, company])
                          }
                        }}
                        className="w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center hover:bg-gray-200 transition-colors flex-shrink-0"
                        aria-label={`Add ${company}`}
                      >
                        <Plus className="w-3 h-3 text-gray-600" />
                      </button>
                    </div>
                  ))}
                </div>
                {!showMoreTopCompanies && allTopCompanies.length > 3 && (
                  <button
                    type="button"
                    onClick={() => setShowMoreTopCompanies(true)}
                    className="text-sm text-[#0D6D9E] hover:text-[#0A5A7A] font-medium"
                  >
                    See more
                  </button>
                )}
                {showMoreTopCompanies && (
                  <button
                    type="button"
                    onClick={() => setShowMoreTopCompanies(false)}
                    className="text-sm text-[#0D6D9E] hover:text-[#0A5A7A] font-medium"
                  >
                    Show less
                  </button>
                )}
              </div>

              {/* Top schools subsection */}
              <div className="mt-6">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">
                  Top schools
                </h4>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  {displayedTopSchools.map((school, index) => (
                    <div
                      key={index}
                      className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-full"
                    >
                      <span className="text-sm text-gray-900">{school}</span>
                      <button
                        type="button"
                        onClick={() => {
                          // Handle add school from chip
                          if (!schools.includes(school)) {
                            setSchools([...schools, school])
                          }
                        }}
                        className="w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center hover:bg-gray-200 transition-colors flex-shrink-0"
                        aria-label={`Add ${school}`}
                      >
                        <Plus className="w-3 h-3 text-gray-600" />
                      </button>
                    </div>
                  ))}
                </div>
                {!showMoreTopSchools && allTopSchools.length > 3 && (
                  <button
                    type="button"
                    onClick={() => setShowMoreTopSchools(true)}
                    className="text-sm text-[#0D6D9E] hover:text-[#0A5A7A] font-medium"
                  >
                    See more
                  </button>
                )}
                {showMoreTopSchools && (
                  <button
                    type="button"
                    onClick={() => setShowMoreTopSchools(false)}
                    className="text-sm text-[#0D6D9E] hover:text-[#0A5A7A] font-medium"
                  >
                    Show less
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CalibrationPage
