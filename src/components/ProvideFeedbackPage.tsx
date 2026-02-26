import { useState } from 'react'
import { ExternalLink, Briefcase, Clock, Sparkles, ChevronUp, Lightbulb, Plus, GraduationCap, ThumbsUp, ThumbsDown } from 'lucide-react'
import type { Lead } from '../data/leads'
import Header from './Header'
import StepNav from './ui/step-nav'
import { Button } from './ui/button'
import { Card, CardHeader, CardTitle, CardContent } from './ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs'
import { Chip } from './ui/chip'
import { NumberBadge } from './ui/number-badge'
import { Snackbar } from './ui/snackbar'
import { Label } from './ui/label'

const AVATAR_COLORS = [
  '#0D6D9E', '#8B4513', '#40B09A', '#9333EA', '#DC2626', '#F59E0B', '#059669',
  '#7C3AED', '#EA580C', '#0891B2', '#BE185D', '#0F766E', '#B91C1C', '#92400E',
  '#1E40AF', '#7E22CE', '#C2410C', '#0C4A6E', '#831843', '#065F46',
]

function getAvatarColor(lead: { id: string; avatarColorIndex?: number }): string {
  if (lead.avatarColorIndex != null) {
    return AVATAR_COLORS[lead.avatarColorIndex % AVATAR_COLORS.length]
  }
  const idNum = parseInt(lead.id, 10) || lead.id.charCodeAt(0)
  return AVATAR_COLORS[idNum % AVATAR_COLORS.length]
}

/** Skills shown for the candidate, keyed by role/position type. */
function getSkillsForRole(positionTitle: string): string[] {
  const t = positionTitle.toLowerCase()
  if (t.includes('recruiter') || t.includes('talent') || t.includes('hr ') || t.includes('sourcer')) {
    return [
      'Sourcing',
      'ATS',
      'Interviewing',
      'Candidate screening',
      'Stakeholder management',
      'Employer branding',
      'Offer negotiation',
      'LinkedIn Recruiter',
      'Calendaring',
      'Communication',
      'Pipeline management',
      'DEI',
    ]
  }
  if (t.includes('product manager') || t.includes('pm ') || t.includes('product owner')) {
    return [
      'Roadmapping',
      'Agile',
      'User research',
      'Stakeholder alignment',
      'Jira',
      'Prioritization',
      'Metrics',
      'Backlog management',
      'Cross-functional leadership',
      'Documentation',
      'A/B testing',
      'Discovery',
    ]
  }
  if (t.includes('engineer') || t.includes('developer') || t.includes('software')) {
    return [
      'JavaScript',
      'TypeScript',
      'React',
      'Python',
      'Node.js',
      'SQL',
      'REST APIs',
      'Git',
      'AWS',
      'Agile',
      'Code Review',
      'Testing',
    ]
  }
  return [
    'Communication',
    'Problem solving',
    'Collaboration',
    'Project management',
    'Microsoft Office',
    'Data analysis',
    'Leadership',
    'Organization',
    'Presentation',
    'Research',
    'Time management',
    'Adaptability',
  ]
}

type WorkEntry = {
  title: string
  company: string
  dates: string
  description?: string
}

function getWorkExperienceForRole(positionTitle: string): WorkEntry[] {
  const t = positionTitle.toLowerCase()
  if (t.includes('recruiter') || t.includes('talent') || t.includes('hr ') || t.includes('sourcer')) {
    return [
      { title: 'Senior Talent Recruiter', company: 'Horizon Staffing', dates: 'Mar 2020 - Present • 4yr 11mo', description: 'Full-cycle recruiting for tech and product roles. Built and maintained ...' },
      { title: 'Recruiter', company: 'Pinnacle HR Solutions', dates: 'Jun 2017 - Feb 2020 • 2yr 9mo', description: 'Sourced and placed candidates across operations and sales. Managed ATS and ...' },
      { title: 'Recruiting Coordinator', company: 'Summit Talent Group', dates: 'Aug 2015 - May 2017 • 1yr 10mo', description: 'Scheduled interviews, coordinated hiring manager feedback, and ...' },
      { title: 'HR Assistant', company: 'Metro Health System', dates: 'Jun 2014 - Jul 2015 • 1yr 2mo' },
    ]
  }
  if (t.includes('product manager') || t.includes('pm ') || t.includes('product owner')) {
    return [
      { title: 'Senior Product Manager', company: 'Nexus Products', dates: 'Jan 2021 - Present • 4yr 1mo', description: 'Own roadmap for B2B platform. Led discovery, prioritization, and ...' },
      { title: 'Product Manager', company: 'Flow Technologies', dates: 'Apr 2018 - Dec 2020 • 2yr 9mo', description: 'Shipped features for analytics and reporting. Worked with eng and design ...' },
      { title: 'Associate Product Manager', company: 'Scale Labs', dates: 'Jun 2016 - Mar 2018 • 1yr 10mo', description: 'Backlog management, user research, and stakeholder alignment. Supported ...' },
      { title: 'Product Analyst', company: 'DataFirst Inc', dates: 'Jul 2014 - May 2016 • 1yr 11mo' },
    ]
  }
  if (t.includes('engineer') || t.includes('developer') || t.includes('software')) {
    return [
      { title: 'Senior Software Engineer', company: 'TechFlow Systems', dates: 'Jun 2021 - Present • 3yr 8mo' },
      { title: 'Software Engineer', company: 'Meridian Labs', dates: 'Mar 2018 - May 2021 • 3yr 3mo', description: 'Built and maintained backend services and APIs for enterprise clients. Led migration to ...' },
      { title: 'Software Engineering Intern', company: 'DataCore Solutions', dates: 'May 2017 - Aug 2017 • 4mo', description: 'Developed internal tooling and automated tests. Participated in code reviews and ...' },
      { title: 'Junior Developer', company: 'StartupLab', dates: 'Jun 2016 - Feb 2018 • 1yr 9mo' },
    ]
  }
  return [
    { title: 'Senior Analyst', company: 'Northgate Consulting', dates: 'Aug 2020 - Present • 4yr 6mo', description: 'Led analysis and reporting for client projects. Supported stakeholder ...' },
    { title: 'Analyst', company: 'Unified Partners', dates: 'Mar 2017 - Jul 2020 • 3yr 5mo', description: 'Data analysis, documentation, and cross-functional coordination. Delivered ...' },
    { title: 'Coordinator', company: 'Regional Services', dates: 'Jun 2014 - Feb 2017 • 2yr 9mo' },
  ]
}

type EducationEntry = {
  degree: string
  dates: string
  description?: string
}

function getEducationForRole(positionTitle: string): EducationEntry[] {
  const t = positionTitle.toLowerCase()
  if (t.includes('recruiter') || t.includes('talent') || t.includes('hr ') || t.includes('sourcer')) {
    return [
      { degree: 'Bachelor of Arts (B.A.) in Human Resources Management', dates: 'Aug 2010 - May 2014', description: 'Focus on employment law, organizational behavior, and talent acquisition. ...' },
      { degree: 'Associate of Arts (A.A.), Business Administration', dates: 'Aug 2008 - May 2010' },
    ]
  }
  if (t.includes('product manager') || t.includes('pm ') || t.includes('product owner')) {
    return [
      { degree: 'Master of Business Administration (M.B.A.)', dates: 'Aug 2014 - May 2016', description: 'Concentration in product strategy and technology management. Capstone on ...' },
      { degree: 'Bachelor of Science (B.S.) in Economics', dates: 'Aug 2010 - May 2014' },
    ]
  }
  if (t.includes('engineer') || t.includes('developer') || t.includes('software')) {
    return [
      { degree: 'Bachelor of Science (B.S.) in Computer Science', dates: 'Aug 2014 - May 2018', description: 'Focus on algorithms and distributed systems. Completed senior thesis on ...' },
      { degree: 'Associate of Science (A.S.), Computer Science', dates: 'Aug 2012 - May 2014' },
    ]
  }
  return [
    { degree: 'Bachelor of Science (B.S.) in Business Administration', dates: 'Aug 2010 - May 2014', description: 'Concentration in analytics and operations. Relevant coursework in ...' },
    { degree: 'Associate of Arts (A.A.), General Studies', dates: 'Aug 2008 - May 2010' },
  ]
}

export interface ProvideFeedbackPageProps {
  positionTitle?: string
  positionId?: string
  /** URL to the originating pipeline (e.g. /positions/1). Used for breadcrumb link. */
  pipelineHref?: string
  /** Candidate selected for feedback from the pipeline */
  candidate?: Lead | null
  onBack?: () => void
  /** Called when the user submits feedback for the candidate. */
  onFeedbackSubmitted?: (candidate: Lead, details: FeedbackSubmissionDetails) => void
  /** Total number of steps (e.g. candidates to provide feedback on). Default 1. */
  totalSteps?: number
}

export interface FeedbackSubmissionDetails {
  date: string
  label: string
  considerForRole: 'up' | 'down' | null
}

const ProvideFeedbackPage = ({
  positionTitle = 'Position',
  positionId,
  pipelineHref,
  candidate,
  onBack,
  onFeedbackSubmitted,
  totalSteps = 1,
}: ProvideFeedbackPageProps) => {
  const [currentStep, setCurrentStep] = useState(1)
  const total = Math.max(1, totalSteps)
  const [aiCardExpanded, setAiCardExpanded] = useState(true)
  const [interviewNotes, setInterviewNotes] = useState('')
  const [greatOptions, setGreatOptions] = useState<string[]>([])
  const [notGreatOptions, setNotGreatOptions] = useState<string[]>([])
  const [otherComments, setOtherComments] = useState('')
  const [considerForRole, setConsiderForRole] = useState<'up' | 'down' | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  const toggleGreat = (option: string) => {
    setGreatOptions((prev) =>
      prev.includes(option) ? prev.filter((o) => o !== option) : [...prev, option]
    )
  }
  const toggleNotGreat = (option: string) => {
    setNotGreatOptions((prev) =>
      prev.includes(option) ? prev.filter((o) => o !== option) : [...prev, option]
    )
  }

  const skillsForRole = getSkillsForRole(positionTitle)
  const displayedSkills = skillsForRole.slice(0, 12)
  const remainingCount = Math.max(0, skillsForRole.length - 12)

  const workExperienceForRole = getWorkExperienceForRole(positionTitle)
  const displayedJobs = workExperienceForRole.slice(0, 3)
  const moreJobsCount = Math.max(0, workExperienceForRole.length - 3)

  const educationForRole = getEducationForRole(positionTitle)

  const subtitle = candidate
    ? [candidate.positionTitle, candidate.company].filter(Boolean).join(' • ') || undefined
    : undefined

  return (
    <div>
      <Header
        title="Provide feedback"
        breadcrumbs={[
          {
            label: positionTitle,
            ...(pipelineHref ? { href: pipelineHref, onClick: onBack } : { onClick: onBack }),
          },
        ]}
        secondaryActions={
          <StepNav
            current={currentStep}
            total={total}
            onPrevious={() => setCurrentStep((s) => Math.max(1, s - 1))}
            onNext={() => setCurrentStep((s) => Math.min(total, s + 1))}
          />
        }
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="flex flex-col gap-6">
          {/* Card 1: Candidate / Interview info */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            {/* Top: Candidate + Job requisition (from pipeline) */}
            <div className="p-6 flex items-start justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <div
                  className="h-14 w-14 shrink-0 rounded-full flex items-center justify-center text-white font-semibold text-lg"
                  style={{
                    backgroundColor: candidate ? getAvatarColor(candidate) : '#8B6914',
                  }}
                >
                  {candidate?.initial ?? '?'}
                </div>
                <div className="min-w-0">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 text-base font-semibold text-gray-900 hover:text-[#0D6D9E] transition-colors"
                  >
                    {candidate?.name ?? 'Candidate'}
                    <ExternalLink className="w-3.5 h-3.5 text-[#0D6D9E]" strokeWidth={2} />
                  </button>
                  <p className="text-sm text-gray-600 mt-0.5">
                    {subtitle ?? '—'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0D6D9E] hover:text-[#0A5A7A] shrink-0"
              >
                <Briefcase className="w-4 h-4" strokeWidth={2} />
                {positionTitle}{positionId ? ` (${positionId})` : ''}
              </button>
            </div>

            {/* Separator */}
            <div className="h-px bg-gray-200" />

            {/* Bottom: Interviewer, Interview, Status (hide Status when submitted) */}
            <div className={`p-6 grid gap-4 ${submitted ? 'grid-cols-2' : 'grid-cols-3'}`}>
              <div>
                <Label className="block mb-2">Interviewer</Label>
                <div className="flex items-center gap-2">
                  <img
                    src="https://i.pravatar.cc/150?img=47"
                    alt="Sarah Chen"
                    className="h-9 w-9 rounded-full object-cover shrink-0"
                  />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Sarah Chen</p>
                    <p className="text-xs text-gray-600">Talent recruiter</p>
                  </div>
                </div>
              </div>
              <div>
                <Label className="block mb-2">Interview</Label>
                <p className="text-sm font-semibold text-gray-900">Quick Feedback</p>
                <p className="text-xs text-gray-600 mt-0.5">Jan 29, 2026</p>
              </div>
              {!submitted && (
                <div>
                  <Label className="block mb-2">Status</Label>
                  <div className="flex items-start gap-2">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                      <Clock className="h-5 w-5" strokeWidth={2} />
                    </span>
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="text-sm font-medium text-gray-900">Feedback pending</span>
                      <p className="text-xs text-gray-600">Jan 29, 2026</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Card 2: Submit feedback faster with AI — only show when not submitted */}
          {!submitted && (
            <div
              className="rounded-lg border border-gray-200 overflow-hidden"
              style={{
                background: 'linear-gradient(to bottom, #F5F3FF 0%, #EFF6FF 100%)',
              }}
            >
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-base font-semibold text-gray-900 flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-[#0D6D9E]" strokeWidth={2} />
                      Submit feedback faster with AI
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Add interview notes to generate AI suggestions. You will be guided to review and manage all suggestions.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAiCardExpanded((e) => !e)}
                    className="shrink-0 p-1 rounded-md text-gray-500 hover:bg-gray-200/50 hover:text-gray-700 transition-colors"
                    aria-label={aiCardExpanded ? 'Collapse' : 'Expand'}
                  >
                    <ChevronUp
                      className={`h-5 w-5 transition-transform ${aiCardExpanded ? '' : 'rotate-180'}`}
                      strokeWidth={2}
                    />
                  </button>
                </div>
                {aiCardExpanded && (
                  <>
                    <div className="mt-4">
                      <textarea
                        value={interviewNotes}
                        onChange={(e) => setInterviewNotes(e.target.value)}
                        placeholder="Enter or paste interview notes..."
                        rows={6}
                        className="w-full rounded-[6px] border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0D6D9E] focus:ring-offset-2 focus:border-[#0D6D9E] resize-none"
                      />
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-4 flex-wrap">
                      <p className="text-xs text-gray-500 flex items-center gap-1.5">
                        <Lightbulb className="h-3.5 w-3.5 text-amber-500" strokeWidth={2} />
                        For more suggestions, add notes about &quot;Technical skills&quot;
                      </p>
                      <Button
                        type="button"
                        variant="primaryOutline"
                        size="default"
                        onClick={() => {}}
                      >
                        Generate suggestions
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Card 3: What's great / not great / other — form or output */}
          {submitted ? (
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-semibold text-gray-900">
                  Your feedback
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 pt-0">
                <div>
                  <Label className="block mb-2">Consider for role</Label>
                  <div className="flex items-center gap-2">
                    {considerForRole === 'up' && (
                      <ThumbsUp className="h-5 w-5 text-[#0D6D9E]" strokeWidth={2} fill="currentColor" aria-hidden />
                    )}
                    {considerForRole === 'down' && (
                      <ThumbsDown className="h-5 w-5 text-red-600" strokeWidth={2} fill="currentColor" aria-hidden />
                    )}
                    {considerForRole === null && <span className="text-sm text-gray-500">No response available</span>}
                  </div>
                </div>
                <div>
                  <Label className="block mb-2">What&apos;s great</Label>
                  <div className="flex flex-wrap gap-2">
                    {greatOptions.length > 0 ? greatOptions.map((o) => (
                      <Chip key={o} variant="default">{o}</Chip>
                    )) : <span className="text-sm text-gray-500">No response available</span>}
                  </div>
                </div>
                <div>
                  <Label className="block mb-2">What&apos;s not great</Label>
                  <div className="flex flex-wrap gap-2">
                    {notGreatOptions.length > 0 ? notGreatOptions.map((o) => (
                      <Chip key={o} variant="default">{o}</Chip>
                    )) : <span className="text-sm text-gray-500">No response available</span>}
                  </div>
                </div>
                <div>
                  <Label className="block mb-2">Other comments</Label>
                  <p className="text-sm text-gray-700 whitespace-pre-wrap rounded-[6px] border border-gray-200 bg-gray-50 px-3 py-2 min-h-[44px]">
                    {otherComments || 'No response available'}
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-semibold text-gray-900">
                  What&apos;s great about this candidate? (Select all that apply)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 pt-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                  {[
                    'Relevant experience',
                    'Appropriate overall experience',
                    'Academic/Professional qualifications',
                  ].map((option) => (
                    <label key={option} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={greatOptions.includes(option)}
                        onChange={() => toggleGreat(option)}
                        className="h-4 w-4 rounded border-gray-300 text-[#0D6D9E] focus:ring-[#0D6D9E] focus:ring-2"
                      />
                      <Label className="cursor-pointer font-normal">{option}</Label>
                    </label>
                  ))}
                  {['Relevant skills', 'Good growth trajectory'].map((option) => (
                    <label key={option} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={greatOptions.includes(option)}
                        onChange={() => toggleGreat(option)}
                        className="h-4 w-4 rounded border-gray-300 text-[#0D6D9E] focus:ring-[#0D6D9E] focus:ring-2"
                      />
                      <Label className="cursor-pointer font-normal">{option}</Label>
                    </label>
                  ))}
                </div>
                <button
                  type="button"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#0D6D9E] hover:text-[#0A5A7A]"
                >
                  <Plus className="h-4 w-4" strokeWidth={2} />
                  Add comment
                </button>

                <div className="pt-2">
                  <Label className="block mb-3">What&apos;s NOT great about this candidate? (Select all that apply)</Label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                    {[
                      'Insufficient relevant experience',
                      'Insufficient overall experience',
                      'Constant job switches',
                    ].map((option) => (
                      <label key={option} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notGreatOptions.includes(option)}
                          onChange={() => toggleNotGreat(option)}
                          className="h-4 w-4 rounded border-gray-300 text-[#0D6D9E] focus:ring-[#0D6D9E] focus:ring-2"
                        />
                        <Label className="cursor-pointer font-normal">{option}</Label>
                      </label>
                    ))}
                    {[
                      'Missing skills',
                      'Poor growth trajectory',
                      'Overqualified for the role',
                    ].map((option) => (
                      <label key={option} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notGreatOptions.includes(option)}
                          onChange={() => toggleNotGreat(option)}
                          className="h-4 w-4 rounded border-gray-300 text-[#0D6D9E] focus:ring-[#0D6D9E] focus:ring-2"
                        />
                        <Label className="cursor-pointer font-normal">{option}</Label>
                      </label>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-[#0D6D9E] hover:text-[#0A5A7A]"
                  >
                    <Plus className="h-4 w-4" strokeWidth={2} />
                    Add comment
                  </button>
                </div>

                <div className="pt-2">
                  <Label className="block mb-3">Any other comments</Label>
                  <textarea
                    value={otherComments}
                    onChange={(e) => setOtherComments(e.target.value)}
                    placeholder="Anything more about the reason for your decision"
                    rows={4}
                    className="w-full rounded-[6px] border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0D6D9E] focus:ring-offset-2 focus:border-[#0D6D9E] resize-none"
                  />
                </div>
              </CardContent>
            </Card>
          )}
          </div>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="h-auto w-full justify-start rounded-none border-0 border-b border-gray-200 bg-transparent p-0">
              <TabsTrigger
                value="overview"
                className="group relative rounded-none border-0 bg-transparent px-4 py-3.5 text-sm font-semibold text-black/60 transition-all duration-200 hover:bg-gray-50 data-[state=active]:bg-transparent data-[state=active]:text-[#0D6D9E] data-[state=active]:shadow-none"
              >
                Overview
                <span className="absolute bottom-0 left-0 right-0 hidden h-1 bg-[#0D6D9E] group-data-[state=active]:block" aria-hidden />
              </TabsTrigger>
              <TabsTrigger
                value="resume"
                className="group relative rounded-none border-0 bg-transparent px-4 py-3.5 text-sm font-semibold text-black/60 transition-all duration-200 hover:bg-gray-50 data-[state=active]:bg-transparent data-[state=active]:text-[#0D6D9E] data-[state=active]:shadow-none"
              >
                Resume
                <span className="absolute bottom-0 left-0 right-0 hidden h-1 bg-[#0D6D9E] group-data-[state=active]:block" aria-hidden />
              </TabsTrigger>
              <TabsTrigger
                value="feedback"
                className="group relative rounded-none border-0 bg-transparent px-4 py-3.5 text-sm font-semibold text-black/60 transition-all duration-200 hover:bg-gray-50 data-[state=active]:bg-transparent data-[state=active]:text-[#0D6D9E] data-[state=active]:shadow-none"
              >
                Feedback
                <span className="absolute bottom-0 left-0 right-0 hidden h-1 bg-[#0D6D9E] group-data-[state=active]:block" aria-hidden />
              </TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="space-y-6">
              <Card>
                <CardHeader className="space-y-0 pb-4">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-base font-semibold text-gray-900">
                      Work Experience
                    </CardTitle>
                    <NumberBadge variant="default">
                      {workExperienceForRole.length}
                    </NumberBadge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-0 pt-0">
                  {displayedJobs.map((job, index) => (
                    <div key={`${job.company}-${job.title}`}>
                      {index > 0 && <div className="h-px bg-gray-200" />}
                      <div className="flex gap-4 py-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E0F2FE] text-[#0D6D9E]">
                          <Briefcase className="h-5 w-5" strokeWidth={2} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-gray-900">{job.title}</p>
                          <p className="text-sm text-gray-900">{job.company}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{job.dates}</p>
                          {job.description != null && (
                            <p className="text-sm text-gray-600 mt-2">
                              {job.description}
                              <Button variant="link" className="text-[#0D6D9E] hover:text-[#0A5A7A] p-0 h-auto min-h-0 font-medium ml-1">
                                see more
                              </Button>
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {moreJobsCount > 0 && (
                    <div className="pt-4">
                      <Button variant="primaryOutline" size="default" className="gap-2">
                        See more
                        <NumberBadge variant="default">
                          {moreJobsCount}
                        </NumberBadge>
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="space-y-0 pb-4">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-base font-semibold text-gray-900">
                      Education
                    </CardTitle>
                    <NumberBadge variant="default">
                      {educationForRole.length}
                    </NumberBadge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-0 pt-0">
                  {educationForRole.map((edu, index) => (
                    <div key={`${edu.degree}-${edu.dates}`}>
                      {index > 0 && <div className="h-px bg-gray-200" />}
                      <div className="flex gap-4 py-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                          <GraduationCap className="h-5 w-5" strokeWidth={2} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-gray-900">{edu.degree}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{edu.dates}</p>
                          {edu.description != null && (
                            <p className="text-sm text-gray-600 mt-2">
                              {edu.description}
                              <Button variant="link" className="text-[#0D6D9E] hover:text-[#0A5A7A] p-0 h-auto min-h-0 font-medium ml-1">
                                see more
                              </Button>
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="space-y-0 pb-4">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-base font-semibold text-gray-900">
                      Skills
                    </CardTitle>
                    <NumberBadge variant="default">
                      {skillsForRole.length}
                    </NumberBadge>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-2">
                    {displayedSkills.map((skill) => (
                      <Chip key={skill} variant="default">
                        {skill}
                      </Chip>
                    ))}
                    {remainingCount > 0 && (
                      <Button variant="primaryOutline" size="sm">
                        {remainingCount} more
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="resume">
              <p className="text-sm text-gray-600">Resume content.</p>
            </TabsContent>
            <TabsContent value="feedback">
              <p className="text-sm text-gray-600">Feedback content.</p>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Fixed bottom button bar */}
      <div className="fixed bottom-0 left-0 right-0 z-10 border-t border-gray-200 bg-white px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {submitted ? (
            <div className="flex w-full justify-end">
              <Button
                type="button"
                variant="secondary"
                size="default"
                onClick={() => {
                  setToastMessage('Editing feedback')
                  setShowToast(true)
                  setSubmitted(false)
                  setTimeout(() => setShowToast(false), 3000)
                }}
              >
                Edit feedback
              </Button>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3">
                <p className="text-sm font-medium text-gray-700">
                  Should we consider the candidate for this role?
                </p>
                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => setConsiderForRole((v) => (v === 'up' ? null : 'up'))}
                    className={considerForRole === 'up' ? 'border-[#0D6D9E] bg-[#0D6D9E]/10 text-[#0D6D9E]' : ''}
                    aria-label="Yes, consider for role"
                  >
                    <ThumbsUp className="h-5 w-5" strokeWidth={2} />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => setConsiderForRole((v) => (v === 'down' ? null : 'down'))}
                    className={considerForRole === 'down' ? 'border-red-300 bg-red-50 text-red-600' : ''}
                    aria-label="No, do not consider for role"
                  >
                    <ThumbsDown className="h-5 w-5" strokeWidth={2} />
                  </Button>
                </div>
              </div>
              <Button
                type="button"
                variant="default"
                size="default"
                onClick={() => {
                  setToastMessage('Feedback submitted')
                  setShowToast(true)
                  setSubmitted(true)
                  if (candidate) {
                    const now = new Date()
                    const dateStr = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                    onFeedbackSubmitted?.(candidate, {
                      date: dateStr,
                      label: 'Demo',
                      considerForRole,
                    })
                  }
                  setTimeout(() => setShowToast(false), 3000)
                }}
              >
                Submit feedback
              </Button>
            </>
          )}
        </div>
      </div>

      <Snackbar
        message={toastMessage}
        open={showToast}
        onClose={() => setShowToast(false)}
      />
    </div>
  )
}

export default ProvideFeedbackPage
