import { useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { Network, FileText, Users, MessageCircle, MoreVertical, Inbox, Mail, ChevronDown, ChevronLeft, ChevronRight, Filter, Info, Star, FileText as FileTextIcon, Calendar, Clock, MessageSquare, X, Minus, Expand, Search, AlignLeft, AlignCenter, AlignRight, Link, Image, Undo, Redo, Type, Quote, Code, List, AlertCircle, CalendarDays, ThumbsUp, ThumbsDown } from 'lucide-react'
import { leads, type Lead } from '../data/leads'
import { positions } from '../data/positions'
import AirLogo from '../assets/logos/AIR-logo.svg'

const AVATAR_COLOR_COUNT = 20

/** Generate 64 placeholder leads for a newly created position (no leads in data). */
function generateLeadsForNewPosition(positionId: string, count: number): Lead[] {
  const firstNames = ['Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Quinn', 'Avery']
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis']
  const locations = ['San Francisco, CA', 'New York, NY', 'Austin, TX', 'Seattle, WA', 'Boston, MA', 'Denver, CO', 'Chicago, IL', 'San Jose, CA']
  const sources = ['Referral', 'LinkedIn', 'Career Site', 'Indeed', 'Recruiter']
  const titles = ['Software Engineer', 'Product Manager', 'Data Analyst', 'Sales Representative', 'Marketing Specialist', 'UX Designer', 'DevOps Engineer', 'Project Manager']
  const companies = ['Google', 'Microsoft', 'Amazon', 'Meta', 'Apple', 'Salesforce', 'Adobe', 'Netflix', 'Uber', 'Stripe']
  const contactDates = ['Jan 15, 2026', 'Jan 18, 2026', 'Jan 20, 2026', 'Jan 22, 2026', 'Jan 25, 2026', 'Jan 27, 2026', 'Jan 28, 2026']
  const contactPeople = ['Jen L', 'Melissa V', 'Demo', 'Recruiter', 'Talent Team']
  const outreachTimes = ['9:15 AM, Jan 28, 2026', '8:49 AM, Jan 28, 2026', '2:30 PM, Jan 27, 2026', '11:00 AM, Jan 26, 2026', '4:45 PM, Jan 25, 2026']
  const outreachStatuses = ['Sent', 'Opened', 'Replied', 'Clicked']
  const dateAdded = '2026-01-28'
  return Array.from({ length: count }, (_, i) => {
    const first = firstNames[i % firstNames.length]
    const last = lastNames[Math.floor(i / firstNames.length) % lastNames.length]
    const name = `${first} ${last}`
    const initial = `${first[0]}${last[0]}`
    const id = `new-${positionId}-${i + 1}`
    const hasContacted = i < 28
    const hasOutreach = i < 45
    return {
      id,
      name,
      email: `${name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
      location: locations[i % locations.length],
      matchScore: 3.5 + (i % 15) / 10,
      status: 'New' as Lead['status'],
      source: sources[i % sources.length],
      dateAdded,
      positionId,
      positionTitle: titles[i % titles.length],
      company: companies[i % companies.length],
      initial,
      avatarColorIndex: i % AVATAR_COLOR_COUNT,
      lastContacted: hasContacted
        ? { date: contactDates[i % contactDates.length], contactPerson: contactPeople[i % contactPeople.length] }
        : undefined,
      outreachStatus: hasOutreach ? outreachStatuses[i % outreachStatuses.length] : undefined,
      outreachSentAt: hasOutreach ? outreachTimes[i % outreachTimes.length] : undefined,
      outreachSentBy: hasOutreach ? contactPeople[i % contactPeople.length] : undefined,
    }
  })
}
import PositionHealthCard from './PositionHealthCard'
import PipelineActionsContainer from './PipelineActionsContainer'
import Drawer from './Drawer'
import ScheduleAMeetingDrawer from './ScheduleAMeetingDrawer'
import RequestToScheduleDrawer from './RequestToScheduleDrawer'
import FeedbackDrawer from './FeedbackDrawer'
import { Button as ShadcnButton } from './ui/button'
import { Badge } from './ui/badge'
import { Input } from './ui/input'
import { Label } from './ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select'
import {
  Tabs,
  TabsContent,
} from './ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog'
import { Snackbar } from './ui/snackbar'
import { ToggleGroup } from './ui/button-toggle'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table'
import { Tooltip } from './ui/tooltip'
import type { FeedbackSubmissionDetails } from './ProvideFeedbackPage'

/** Format dateAdded (YYYY-MM-DD) for display in Contacted on / Outreach status. */
function formatDateAdded(iso: string): string {
  try {
    const d = new Date(iso + 'T12:00:00')
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  } catch {
    return iso
  }
}

interface PositionPipelinePageProps {
  onBack?: () => void
  positionId?: string | null
  activeTab?: string
  onTabChange?: (tab: string) => void
  onCountsChange?: (counts: {
    leads: number
    contacted: number
    employees: number
    applicants: number
    recruiterScreen: number
    hmScreen: number
    onsiteInterviewOffer: number
    hired: number
  }) => void
  onCalibrateClick?: () => void
  onProvideFeedbackClick?: (candidate: Lead) => void
  /** Lead id -> list of submitted feedback details. Renders "N submitted" link with tooltip. */
  feedbackSubmissions?: Record<string, FeedbackSubmissionDetails[]>
  onCreateOfferClick?: (candidateName?: string) => void
}

function FeedbackSubmittedTooltipContent({ submissions }: { submissions: FeedbackSubmissionDetails[] }) {
  const count = submissions.length
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5">
        <span className="text-sm text-gray-900">Submitted</span>
        <span className="inline-flex items-center justify-center rounded-md bg-gray-200 px-1.5 py-0.5 text-xs font-medium text-gray-700">
          {count}
        </span>
        <span className="text-sm text-gray-900">:</span>
      </div>
      {submissions.map((s, i) => (
        <div key={i} className="flex items-center justify-between gap-2">
          <span className="text-sm text-gray-900">{s.label} - {s.date}</span>
          {s.considerForRole === 'up' && (
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-green-500 text-white">
              <ThumbsUp className="h-3.5 w-3.5" strokeWidth={2} fill="currentColor" />
            </span>
          )}
          {s.considerForRole === 'down' && (
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-red-500 text-white">
              <ThumbsDown className="h-3.5 w-3.5" strokeWidth={2} fill="currentColor" />
            </span>
          )}
          {s.considerForRole === null && (
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-gray-300 text-gray-600">
              <span className="text-xs">—</span>
            </span>
          )}
        </div>
      ))}
    </div>
  )
}

const PositionPipelinePage = ({ positionId, activeTab = 'overview', onTabChange, onCountsChange, onCalibrateClick, onProvideFeedbackClick, feedbackSubmissions, onCreateOfferClick }: PositionPipelinePageProps) => {
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [leadsState, setLeadsState] = useState(leads)
  const [selectedLeads, setSelectedLeads] = useState<Set<string>>(new Set())
  const [contactMenuOpen, setContactMenuOpen] = useState<boolean>(false)
  const [advanceStageMenuOpen, setAdvanceStageMenuOpen] = useState<boolean>(false)
  const [hoverContactMenuOpen, setHoverContactMenuOpen] = useState<string | null>(null)
  const [contactDrawerOpen, setContactDrawerOpen] = useState<boolean>(false)
  const [drawerMinimized, setDrawerMinimized] = useState<boolean>(false)
  const [selectedTemplate, setSelectedTemplate] = useState<string>('screen-air')
  const [templateSearch, setTemplateSearch] = useState<string>('')
  const [emailTab, setEmailTab] = useState<string>('inline-mail')
  const [fromEmail, setFromEmail] = useState<string>('')
  const [subject, setSubject] = useState<string>('')
  const [composeText, setComposeText] = useState<string>('')
  const [missingEmailDialogOpen, setMissingEmailDialogOpen] = useState<boolean>(false)
  const [selectedLeadForEmail, setSelectedLeadForEmail] = useState<{ id: string; name: string } | null>(null)
  const [newEmail, setNewEmail] = useState<string>('')
  const [emailError, setEmailError] = useState<string>('')
  const [sendConfirmationOpen, setSendConfirmationOpen] = useState<boolean>(false)
  const [showToast, setShowToast] = useState<boolean>(false)
  const [emailsSentCount, setEmailsSentCount] = useState<number>(0)
  const [menuPosition, setMenuPosition] = useState<{ top: number; right: number } | null>(null)
  const [advanceStageDialogOpen, setAdvanceStageDialogOpen] = useState<boolean>(false)
  const [selectedAdvanceStage, setSelectedAdvanceStage] = useState<string | null>(null)
  const [dontAskAgain, setDontAskAgain] = useState<boolean>(false)
  const [schedulingDrawerOpen, setSchedulingDrawerOpen] = useState<boolean>(false)
  const [requestToScheduleDrawerOpen, setRequestToScheduleDrawerOpen] = useState<boolean>(false)
  const [schedulingDrawerCandidateName, setSchedulingDrawerCandidateName] = useState<string | null>(null)
  const [schedulingDrawerLeadIds, setSchedulingDrawerLeadIds] = useState<string[]>([])
  const [feedbackDrawerOpen, setFeedbackDrawerOpen] = useState<boolean>(false)
  const [feedbackDrawerCandidate, setFeedbackDrawerCandidate] = useState<Lead | null>(null)
  const [scheduleMenuOpen, setScheduleMenuOpen] = useState<boolean>(false)
  const [hoverScheduleMenuOpen, setHoverScheduleMenuOpen] = useState<string | null>(null)
  const [hoverFeedbackMenuOpen, setHoverFeedbackMenuOpen] = useState<string | null>(null)
  const itemsPerPage = 20

  // Template data
  const templates = [
    { id: 'screen-air', name: 'Screen AIR', opened: 100, replied: 50, subject: 'Exciting Opportunity at Our Company' },
    { id: 'confidential-outreach', name: 'Confidential Outreach', opened: 50, replied: 38, subject: 'Confidential Position - Your Expertise Needed' },
    { id: 'outreach-template-2', name: 'Outreach Template 2', opened: 67, replied: 25, subject: 'Join Our Growing Team' },
    { id: 'outreach-template-1', name: 'Outreach Template 1', opened: 75, replied: 33, subject: 'Career Opportunity - Let\'s Connect' },
  ]

  const filteredTemplates = templates.filter(template =>
    template.name.toLowerCase().includes(templateSearch.toLowerCase())
  )

  // From email options
  const fromEmailOptions = [
    { value: 'recruiter@company.com', label: 'recruiter@company.com' },
    { value: 'hiring@company.com', label: 'hiring@company.com' },
    { value: 'talent@company.com', label: 'talent@company.com' },
  ]

  // Update subject when template changes
  useEffect(() => {
    if (selectedTemplate) {
      const template = templates.find(t => t.id === selectedTemplate)
      if (template) {
        setSubject(template.subject)
      }
    }
  }, [selectedTemplate])

  // Avatar color variations
  const avatarColors = [
    '#0D6D9E', // Blue
    '#8B4513', // Brown
    '#40B09A', // Teal
    '#9333EA', // Purple
    '#DC2626', // Red
    '#F59E0B', // Amber
    '#059669', // Green
    '#7C3AED', // Violet
    '#EA580C', // Orange
    '#0891B2', // Cyan
    '#BE185D', // Pink
    '#0F766E', // Teal Dark
    '#B91C1C', // Red Dark
    '#92400E', // Brown Dark
    '#1E40AF', // Blue Dark
    '#7E22CE', // Purple Dark
    '#C2410C', // Orange Dark
    '#0C4A6E', // Sky Dark
    '#831843', // Pink Dark
    '#065F46', // Green Dark
  ]

  // Function to get avatar color based on lead ID or explicit avatarColorIndex (for variety on new pipeline)
  const getAvatarColor = (lead: { id: string; avatarColorIndex?: number }) => {
    if (lead.avatarColorIndex != null) {
      return avatarColors[lead.avatarColorIndex % avatarColors.length]
    }
    const idNum = parseInt(lead.id) || lead.id.charCodeAt(0)
    const colorIndex = idNum % avatarColors.length
    return avatarColors[colorIndex]
  }

  // Filter leads by position (same logic for counts and displayedLeads)
  const leadsForPosition = useCallback(
    (list: typeof leadsState) =>
      positionId ? list.filter((l) => l.positionId != null && String(l.positionId) === String(positionId)) : list,
    [positionId]
  )

  // Calculate counts for each tab – must match the filters used for each tab’s content
  const calculateCounts = useCallback(
    (leads: typeof leadsState) => {
      const filtered = leadsForPosition(leads)
      return {
        leads: filtered.filter((l) => l.status === 'New').length,
        contacted: filtered.filter((l) => l.status === 'Contacted').length,
        employees: 0, // TODO: Add employees filtering logic
        applicants: 0, // TODO: Add applicants filtering logic
        recruiterScreen: filtered.filter((l) => l.status === 'RecruiterScreen').length,
        hmScreen: filtered.filter((l) => l.status === 'Qualified').length,
        onsiteInterviewOffer: filtered.filter((l) => l.status === 'Offer' || l.status === 'Interviewing').length,
        hired: filtered.filter((l) => l.status === 'Hired').length,
      }
    },
    [leadsForPosition]
  )

  // Seed 64 leads for a newly created position that has no leads in the data
  useEffect(() => {
    if (!positionId) return
    setLeadsState((prev) => {
      const forPosition = prev.filter((l) => l.positionId != null && String(l.positionId) === String(positionId))
      if (forPosition.length > 0) return prev
      const newLeads = generateLeadsForNewPosition(positionId, 64)
      return [...prev, ...newLeads]
    })
  }, [positionId])

  // Update counts when leadsState or positionId changes
  useEffect(() => {
    if (onCountsChange) {
      const counts = calculateCounts(leadsState)
      onCountsChange(counts)
    }
  }, [leadsState, positionId, calculateCounts, onCountsChange])

  // Filter leads based on positionId and activeTab
  // For overview tab, show all leads (no status filter)
  // For other tabs, filter by status (same position filter as calculateCounts)
  let displayedLeads = leadsForPosition(leadsState)
  
  // Filter by status based on active tab (overview shows all leads)
  if (activeTab === 'contacted') {
    displayedLeads = displayedLeads.filter(l => l.status === 'Contacted')
  } else if (activeTab === 'leads') {
    // For leads tab, show only leads with status 'New'
    displayedLeads = displayedLeads.filter(l => l.status === 'New')
  } else if (activeTab === 'employees') {
    // TODO: Add employees filtering logic
    displayedLeads = []
  } else if (activeTab === 'applicants') {
    // TODO: Add applicants filtering logic
    displayedLeads = []
  } else if (activeTab === 'recruiterScreen') {
    displayedLeads = displayedLeads.filter(l => l.status === 'RecruiterScreen')
  } else if (activeTab === 'hmScreen') {
    displayedLeads = displayedLeads.filter(l => l.status === 'Qualified')
  } else if (activeTab === 'onsiteInterviewOffer') {
    displayedLeads = displayedLeads.filter(l => l.status === 'Offer' || l.status === 'Interviewing')
  } else if (activeTab === 'hired') {
    displayedLeads = displayedLeads.filter(l => l.status === 'Hired')
  }
  // For 'overview' tab, don't filter by status - show all leads
  
  // Pagination calculations for leads
  const totalLeads = displayedLeads.length
  const totalPages = Math.ceil(totalLeads / itemsPerPage) || 1
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedLeads = displayedLeads.slice(startIndex, endIndex)

  // Reset to page 1 when activeTab changes or positionId changes
  useEffect(() => {
    setCurrentPage(1)
    setSelectedLeads(new Set())
    setContactMenuOpen(false)
    setAdvanceStageMenuOpen(false)
  }, [activeTab, positionId])

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      if (contactMenuOpen && !target.closest('.contact-menu-container')) {
        setContactMenuOpen(false)
      }
      if (advanceStageMenuOpen && !target.closest('.advance-stage-menu-container')) {
        setAdvanceStageMenuOpen(false)
      }
      if (hoverContactMenuOpen && !target.closest('.hover-contact-menu-container')) {
        setHoverContactMenuOpen(null)
      }
      if (scheduleMenuOpen && !target.closest('.schedule-menu-container')) {
        setScheduleMenuOpen(false)
      }
      if (hoverScheduleMenuOpen && !target.closest('.hover-schedule-menu-container')) {
        setHoverScheduleMenuOpen(null)
      }
      if (hoverFeedbackMenuOpen && !target.closest('.hover-feedback-menu-container')) {
        setHoverFeedbackMenuOpen(null)
      }
    }
    if (contactMenuOpen || advanceStageMenuOpen || scheduleMenuOpen || hoverContactMenuOpen || hoverScheduleMenuOpen || hoverFeedbackMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [contactMenuOpen, advanceStageMenuOpen, scheduleMenuOpen, hoverContactMenuOpen, hoverScheduleMenuOpen, hoverFeedbackMenuOpen])

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  // Validate email format
  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email.trim()) {
      return 'Email is required'
    }
    if (!emailRegex.test(email)) {
      return 'Please enter a valid email address'
    }
    return ''
  }

  const handleEmailChange = (value: string) => {
    setNewEmail(value)
    if (emailError) {
      setEmailError(validateEmail(value))
    }
  }

  const handleSaveEmail = () => {
    const error = validateEmail(newEmail)
    if (error) {
      setEmailError(error)
      return
    }
    // Update lead email in state
    if (selectedLeadForEmail) {
      setLeadsState(prevLeads => 
        prevLeads.map(lead => 
          lead.id === selectedLeadForEmail.id 
            ? { ...lead, email: newEmail.trim() }
            : lead
        )
      )
    }
    setMissingEmailDialogOpen(false)
    setSelectedLeadForEmail(null)
    setNewEmail('')
    setEmailError('')
  }

  const handleAdvanceStage = (stage: string) => {
    setSelectedAdvanceStage(stage)
    setAdvanceStageMenuOpen(false)
    setAdvanceStageDialogOpen(true)
  }

  const handleConfirmAdvanceStage = () => {
    if (selectedAdvanceStage && selectedLeads.size > 0) {
      // Map stage names to status values
      const stageToStatusMap: { [key: string]: 'New' | 'Contacted' | 'RecruiterScreen' | 'Qualified' | 'Interviewing' | 'Offer' | 'Hired' } = {
        'New': 'New',
        'Recruiter Screen': 'RecruiterScreen',
        'Hiring Manager Screen': 'Qualified',
        'Phone Interview': 'Interviewing',
        'Onsite Interview': 'Interviewing',
        'Reference Check': 'Interviewing',
        'Offer': 'Offer',
        'Hired': 'Hired',
        'Candidate Declined': 'Contacted', // Keep as contacted if declined
      }
      
      const newStatus = stageToStatusMap[selectedAdvanceStage] || 'Contacted'
      
      // Update lead statuses
      setLeadsState(prevLeads => {
        const updatedLeads = prevLeads.map(lead => {
          if (selectedLeads.has(lead.id)) {
            return {
              ...lead,
              status: newStatus
            }
          }
          return lead
        })
        
        // Update counts
        if (onCountsChange) {
          const counts = calculateCounts(updatedLeads)
          onCountsChange(counts)
        }
        
        return updatedLeads
      })
      
      // Clear selected leads
      setSelectedLeads(new Set())
    }
    
    setAdvanceStageDialogOpen(false)
    setSelectedAdvanceStage(null)
    setDontAskAgain(false)
  }

  const handleSendEmail = () => {
    // Count emails that will be sent (leads with valid emails)
    const selectedLeadsArray = Array.from(selectedLeads)
    const leadsToUpdate = selectedLeadsArray.filter(leadId => {
      const lead = leadsState.find(l => l.id === leadId)
      return lead && lead.email && lead.email.trim() !== ''
    })
    const validEmailsCount = leadsToUpdate.length
    
    if (validEmailsCount === 0) {
      // No valid emails to send
      return
    }
    
    // Update lead status to 'Contacted' for successfully sent emails
    setLeadsState(prevLeads => {
      const updatedLeads = prevLeads.map(lead => {
        if (selectedLeads.has(lead.id) && lead.email && lead.email.trim() !== '') {
          return {
            ...lead,
            status: 'Contacted' as const,
            lastContacted: {
              date: new Date().toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric', 
                year: 'numeric' 
              }),
              contactPerson: 'You'
            }
          }
        }
        return lead
      })
      
      // Update counts immediately after state change
      if (onCountsChange) {
        const counts = calculateCounts(updatedLeads)
        onCountsChange(counts)
      }
      
      return updatedLeads
    })
    
    // Switch to contacted tab if we're currently on leads tab
    if (activeTab === 'leads' && onTabChange && validEmailsCount > 0) {
      // Use a small delay to ensure state update is processed
      setTimeout(() => {
        onTabChange('contacted')
      }, 100)
    }
    
    // Clear selected leads after sending
    setSelectedLeads(new Set())
    
    // Close confirmation dialog
    setSendConfirmationOpen(false)
    // Close drawer after sending
    setContactDrawerOpen(false)
    
    // Show toast with count
    setEmailsSentCount(validEmailsCount)
    setShowToast(true)
    
    // Auto-hide toast after 3 seconds
    setTimeout(() => {
      setShowToast(false)
    }, 3000)
  }

  return (
    <>
      {/* Hover Contact Menu Portal */}
      {hoverContactMenuOpen && menuPosition && typeof document !== 'undefined' && createPortal(
        <>
          <div 
            className="fixed inset-0 z-[9999]"
            onClick={() => {
              setHoverContactMenuOpen(null)
              setMenuPosition(null)
            }}
          />
          <div 
            className="hover-contact-menu-container fixed w-40 bg-white border border-gray-200 rounded-md shadow-lg z-[10000]"
            style={{
              top: `${menuPosition.top}px`,
              right: `${menuPosition.right}px`
            }}
          >
            <button
              onClick={(e) => {
                e.stopPropagation()
                setHoverContactMenuOpen(null)
                setMenuPosition(null)
                setContactDrawerOpen(true)
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
            >
              <Mail className="w-4 h-4 text-gray-600" />
              <span>Email</span>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                // Handle SMS action
                setHoverContactMenuOpen(null)
                setMenuPosition(null)
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
            >
              <MessageSquare className="w-4 h-4 text-gray-600" />
              <span>SMS</span>
            </button>
          </div>
        </>,
        document.body
      )}

      {/* Hover Schedule Menu Portal (candidate row Calendar button) */}
      {hoverScheduleMenuOpen && menuPosition && typeof document !== 'undefined' && createPortal(
        <>
          <div
            className="fixed inset-0 z-[9999]"
            onClick={() => {
              setHoverScheduleMenuOpen(null)
              setMenuPosition(null)
            }}
          />
          <div
            className="hover-schedule-menu-container fixed w-52 bg-white border border-gray-200 rounded-md shadow-lg z-[10000]"
            style={{
              top: `${menuPosition.top}px`,
              right: `${menuPosition.right}px`
            }}
          >
            <button
              onClick={(e) => {
                e.stopPropagation()
                const lead = leadsState.find(l => l.id === hoverScheduleMenuOpen)
                setSchedulingDrawerCandidateName(lead?.name ?? null)
                setSchedulingDrawerLeadIds(hoverScheduleMenuOpen ? [hoverScheduleMenuOpen] : [])
                setRequestToScheduleDrawerOpen(true)
                setHoverScheduleMenuOpen(null)
                setMenuPosition(null)
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
            >
              <CalendarDays className="w-4 h-4 text-gray-600" />
              <span>Request to schedule</span>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                const lead = leadsState.find(l => l.id === hoverScheduleMenuOpen)
                setSchedulingDrawerCandidateName(lead?.name ?? null)
                setSchedulingDrawerLeadIds(lead ? [lead.id] : [])
                setSchedulingDrawerOpen(true)
                setHoverScheduleMenuOpen(null)
                setMenuPosition(null)
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
            >
              <Calendar className="w-4 h-4 text-gray-600" />
              <span>Schedule a meeting</span>
            </button>
          </div>
        </>,
        document.body
      )}

      {/* Hover Feedback Menu Portal (candidate row second icon – FileText) */}
      {hoverFeedbackMenuOpen && menuPosition && typeof document !== 'undefined' && createPortal(
        <>
          <div
            className="fixed inset-0 z-[9999]"
            onClick={() => {
              setHoverFeedbackMenuOpen(null)
              setMenuPosition(null)
            }}
          />
          <div
            className="hover-feedback-menu-container fixed w-48 bg-white border border-gray-200 rounded-md shadow-lg z-[10000]"
            style={{
              top: `${menuPosition.top}px`,
              right: `${menuPosition.right}px`
            }}
          >
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                const lead = leadsState.find((l) => l.id === hoverFeedbackMenuOpen)
                if (lead) {
                  setFeedbackDrawerCandidate(lead)
                  setFeedbackDrawerOpen(true)
                }
                setHoverFeedbackMenuOpen(null)
                setMenuPosition(null)
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
            >
              <span>Request feedback</span>
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                const lead = leadsState.find((l) => l.id === hoverFeedbackMenuOpen)
                if (lead) {
                  onProvideFeedbackClick?.(lead)
                }
                setHoverFeedbackMenuOpen(null)
                setMenuPosition(null)
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
            >
              <span>Provide feedback</span>
            </button>
          </div>
        </>,
        document.body
      )}

      {/* Snackbar (Ignite DLS) – shown when primary action (Send) is pressed in Contact drawer */}
      <Snackbar
        message={`${emailsSentCount} ${emailsSentCount === 1 ? 'email' : 'emails'} successfully sent`}
        open={showToast}
        onClose={() => setShowToast(false)}
      />

      {/* Send Confirmation Dialog */}
      <Dialog 
        open={sendConfirmationOpen}
        onOpenChange={setSendConfirmationOpen}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Confirm Send</DialogTitle>
            <DialogDescription>
              Are you sure you want to send this email?
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex justify-end gap-3 mt-6">
            <ShadcnButton
              onClick={() => setSendConfirmationOpen(false)}
              variant="secondary"
            >
              Cancel
            </ShadcnButton>
            <ShadcnButton
              onClick={handleSendEmail}
              variant="primary"
            >
              Send
            </ShadcnButton>
          </div>
        </DialogContent>
      </Dialog>

      {/* Advance Stage Confirmation Dialog */}
      <Dialog 
        open={advanceStageDialogOpen}
        onOpenChange={setAdvanceStageDialogOpen}
      >
        <DialogContent className="sm:max-w-lg">
          <DialogHeader className="mb-6">
            <DialogTitle>Confirm ATS action</DialogTitle>
          </DialogHeader>
          
          {selectedAdvanceStage && selectedLeads.size > 0 && (() => {
            const selectedLeadsArray = Array.from(selectedLeads)
            const firstLead = leadsState.find(l => l.id === selectedLeadsArray[0])
            // Get position name from the pipeline's position
            const pipelinePosition = positionId ? positions.find(p => p.positionId === positionId) : null
            const positionTitle = pipelinePosition?.title || (positionId ? `Position ${positionId}` : 'Position')
            const candidateCount = selectedLeads.size
            
            return (
              <>
                {/* Action Summary Section */}
                <div className="bg-[#E6F2FF] rounded-md p-4 mb-4">
                  <p className="text-sm text-gray-900">
                    You are about to advance {candidateCount} candidate{candidateCount !== 1 ? 's' : ''} in Acme Inc. for <strong>{positionTitle}</strong>
                  </p>
                  <p className="text-sm text-gray-900 mt-2">
                    Advance to: <strong>{selectedAdvanceStage}</strong>
                  </p>
                </div>

                {/* Candidate Information */}
                {firstLead && (
                  <div className="flex items-center gap-3 mb-4">
                    <div 
                      className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: getAvatarColor(firstLead) }}
                    >
                      <span className="text-sm font-semibold text-white">{firstLead.initial}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-gray-900">
                        {firstLead.name}
                      </h3>
                      <p className="text-xs text-gray-600">
                        {firstLead.positionTitle || 'Candidate'}
                      </p>
                    </div>
                  </div>
                )}

                {/* Action Bar with Checkbox and Buttons */}
                <div className="flex items-center justify-between gap-3">
                  {/* Don't ask again checkbox */}
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="dont-ask-again"
                      checked={dontAskAgain}
                      onChange={(e) => setDontAskAgain(e.target.checked)}
                      className="w-4 h-4 text-[#0D6D9E] border-gray-300 rounded focus:ring-[#0D6D9E]"
                    />
                    <Label htmlFor="dont-ask-again" className="text-sm text-gray-700 cursor-pointer">
                      Don't ask again
                    </Label>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <ShadcnButton
                      onClick={() => {
                        setAdvanceStageDialogOpen(false)
                        setSelectedAdvanceStage(null)
                        setDontAskAgain(false)
                      }}
                      variant="secondary"
                    >
                      Cancel
                    </ShadcnButton>
                    <ShadcnButton
                      onClick={handleConfirmAdvanceStage}
                      variant="primary"
                    >
                      Confirm
                    </ShadcnButton>
                  </div>
                </div>
              </>
            )
          })()}
        </DialogContent>
      </Dialog>

      {/* Missing Email Dialog */}
      <Dialog 
        open={missingEmailDialogOpen && !!selectedLeadForEmail}
        onOpenChange={(open) => {
          if (!open) {
            setMissingEmailDialogOpen(false)
            setSelectedLeadForEmail(null)
            setNewEmail('')
            setEmailError('')
          }
        }}
      >
        <DialogContent className="sm:max-w-md">
          {selectedLeadForEmail && (
            <>
              <DialogHeader className="mb-4">
                <DialogTitle>{selectedLeadForEmail.name}</DialogTitle>
              </DialogHeader>
              
              {/* Email Input Field */}
              <div className="space-y-2 mb-6">
                <Label htmlFor="email-input" className="text-sm font-medium text-gray-700">
                  Email
                </Label>
                <Input
                  id="email-input"
                  type="email"
                  value={newEmail}
                  onChange={(e) => handleEmailChange(e.target.value)}
                  placeholder="Enter Email"
                  className={emailError ? 'border-red-500 focus-visible:ring-red-500' : ''}
                />
                <p className="text-sm text-red-700 font-medium">Missing Email</p>
                {emailError && (
                  <p className="text-sm text-red-600">{emailError}</p>
                )}
              </div>

              {/* Save Button */}
              <div className="flex justify-end">
                <ShadcnButton
                  onClick={handleSaveEmail}
                  variant="primary"
                  disabled={!newEmail.trim() || !!validateEmail(newEmail)}
                >
                  Save
                </ShadcnButton>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Contact Drawer */}
      <Drawer
        open={contactDrawerOpen}
        onOpenChange={setContactDrawerOpen}
        title="Contact"
        subtitle={
          selectedLeads.size > 1
            ? (() => {
                const names = Array.from(selectedLeads)
                  .map((id) => leadsState.find((l) => l.id === id)?.name)
                  .filter((n): n is string => Boolean(n))
                const visibleNames = names.slice(0, 2).join(', ')
                const overflowCount = names.length - 2
                return (
                  <>
                    <span className="truncate min-w-0">{visibleNames}</span>
                    {overflowCount > 0 && (
                      <span className="flex-shrink-0 whitespace-nowrap">
                        {' '}
                        + {overflowCount} more
                      </span>
                    )}
                  </>
                )
              })()
            : undefined
        }
        maxWidth="half"
        minimized={drawerMinimized}
        headerActions={
          <>
            <button
              onClick={() => setDrawerMinimized(true)}
              className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
              aria-label="Minimize drawer"
              disabled={drawerMinimized}
            >
              <Minus className="w-4 h-4 text-gray-600" strokeWidth={2} />
            </button>
            <button
              onClick={() => setDrawerMinimized(false)}
              className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
              aria-label="Maximize drawer"
              disabled={!drawerMinimized}
            >
              <Expand className="w-4 h-4 text-gray-600" strokeWidth={2} />
            </button>
          </>
        }
        footer={
          !drawerMinimized && (
            <div className="w-full flex items-center justify-between gap-3">
              <ShadcnButton
                type="button"
                variant="secondary"
                size="default"
                onClick={() => {}}
              >
                Preview
              </ShadcnButton>
              <div className="flex items-center gap-3">
                <ShadcnButton
                  type="button"
                  variant="secondary"
                  size="default"
                  onClick={() => {}}
                >
                  Save as template
                </ShadcnButton>
                <ShadcnButton
                  type="button"
                  variant="primary"
                  size="default"
                  onClick={() => setSendConfirmationOpen(true)}
                >
                  Send
                </ShadcnButton>
              </div>
            </div>
          )
        }
      >
        <div className="flex-1 overflow-y-auto py-6 space-y-6 min-h-0">
                  {/* To Field */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="to" className="text-sm font-medium text-gray-700">To</Label>
                      <div className="flex items-center gap-2">
                        <button className="text-sm text-[#0D6D9E] hover:text-[#0D6D9E]/80 font-medium">
                          CC
                        </button>
                        <button className="text-sm text-[#0D6D9E] hover:text-[#0D6D9E]/80 font-medium">
                          BCC
                        </button>
                      </div>
                    </div>
                    <div className="relative">
                      <div className="min-h-[42px] max-h-[200px] border border-gray-300 rounded-md px-3 py-2 flex flex-wrap items-start gap-2 overflow-y-auto focus-within:ring-2 focus-within:ring-[#0D6D9E] focus-within:ring-offset-2 focus-within:border-[#0D6D9E]">
                        {Array.from(selectedLeads).map(leadId => {
                          const lead = leadsState.find(l => l.id === leadId)
                          if (!lead) return null
                          const hasEmail = lead.email && lead.email.trim() !== ''
                          return (
                            <div
                              key={leadId}
                              className={`inline-flex items-center rounded-md border px-2.5 py-1 text-sm flex items-center gap-1.5 ${
                                hasEmail
                                  ? 'bg-[#E6F2FF] text-[#0D6D9E] border-[#0D6D9E]/20'
                                  : 'bg-red-50 text-red-700 border-red-200 cursor-pointer hover:bg-red-100'
                              }`}
                              onClick={!hasEmail ? (e) => {
                                e.preventDefault()
                                e.stopPropagation()
                                setSelectedLeadForEmail({ id: lead.id, name: lead.name })
                                setMissingEmailDialogOpen(true)
                                setNewEmail('')
                                setEmailError('')
                              } : undefined}
                            >
                              <div
                                className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-medium text-white flex-shrink-0"
                                style={{ backgroundColor: getAvatarColor(lead) }}
                              >
                                {lead.initial}
                              </div>
                              {!hasEmail && (
                                <AlertCircle className="w-3.5 h-3.5 text-red-600 flex-shrink-0" />
                              )}
                              <span className="whitespace-nowrap">{lead.name}</span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  const newSelected = new Set(selectedLeads)
                                  newSelected.delete(leadId)
                                  setSelectedLeads(newSelected)
                                }}
                                className={`ml-1 rounded-full p-0.5 transition-colors flex-shrink-0 ${
                                  hasEmail
                                    ? 'hover:bg-[#0D6D9E]/10'
                                    : 'hover:bg-red-200'
                                }`}
                              >
                                <X className={`w-3 h-3 ${hasEmail ? 'text-[#0D6D9E]' : 'text-red-600'}`} strokeWidth={2} />
                              </button>
                            </div>
                          )
                        })}
                        <input
                          type="text"
                          placeholder={selectedLeads.size === 0 ? "Add recipients..." : ""}
                          className="flex-1 min-w-[120px] border-0 outline-none text-sm bg-transparent py-1"
                        />
                      </div>
                    </div>
                    {(() => {
                      const selectedLeadsArray = Array.from(selectedLeads)
                      const leadsWithoutEmail = selectedLeadsArray.filter(leadId => {
                        const lead = leadsState.find(l => l.id === leadId)
                        return lead && !lead.email
                      }).length
                      
                      if (leadsWithoutEmail > 0) {
                        return (
                          <p className="text-sm text-red-600 mt-1">
                            {leadsWithoutEmail} {leadsWithoutEmail === 1 ? 'email' : 'emails'} missing
                          </p>
                        )
                      }
                      return null
                    })()}
                  </div>

                  {/* Template Field – same Select component as From field */}
                  <div className="space-y-2">
                    <Label htmlFor="template" className="text-sm font-medium text-gray-700">Template</Label>
                    <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                      <SelectTrigger id="template" className="w-full">
                        <SelectValue placeholder="Select a template..." />
                      </SelectTrigger>
                      <SelectContent className="z-[10000] p-0">
                        {/* Search – keep open when interacting */}
                        <div className="p-3 border-b border-gray-200" onClick={(e) => e.stopPropagation()}>
                          <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                              type="text"
                              placeholder="Search template."
                              value={templateSearch}
                              onChange={(e) => setTemplateSearch(e.target.value)}
                              className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#0D6D9E] focus:ring-offset-2"
                            />
                          </div>
                        </div>
                        {filteredTemplates.map((template) => (
                          <SelectItem key={template.id} value={template.id}>
                            {template.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Email Composition Section */}
                  <div className="mt-6 space-y-4">
                    {/* Inmail / + toggle – above From */}
                    <div className="flex items-center gap-3 flex-wrap">
                      <ToggleGroup
                        value={emailTab}
                        onValueChange={setEmailTab}
                        options={[
                          { value: 'inline-mail', label: 'Inmail' },
                          { value: 'add-action', label: '+' },
                        ]}
                      />
                    </div>

                    <Tabs value={emailTab} onValueChange={setEmailTab}>
                      <TabsContent value="inline-mail" className="space-y-4 mt-0">
                        {/* From Field */}
                        <div className="space-y-2">
                          <Label htmlFor="from" className="text-sm font-medium text-gray-700">From</Label>
                          <Select value={fromEmail} onValueChange={setFromEmail}>
                            <SelectTrigger id="from" className="w-full">
                              <SelectValue placeholder="Select email address..." />
                            </SelectTrigger>
                            <SelectContent>
                              {fromEmailOptions.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                  {option.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        {/* Subject Field */}
                        <div className="space-y-2">
                          <Label htmlFor="subject" className="text-sm font-medium text-gray-700">Subject</Label>
                          <input
                            id="subject"
                            type="text"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            placeholder="Email subject..."
                            className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6D9E] focus-visible:ring-offset-2"
                          />
                        </div>

                        {/* Compose Text Area - Rich Text Editor */}
                        <div className="space-y-2">
                          <Label htmlFor="compose" className="text-sm font-medium text-gray-700">Compose</Label>
                          <div className="border border-gray-300 rounded-md focus-within:ring-2 focus-within:ring-[#0D6D9E] focus-within:ring-offset-2 focus-within:border-[#0D6D9E] flex flex-col">
                            {/* Rich text editor toolbar - inside the textarea container */}
                            <div className="flex items-center gap-1 p-2 bg-gray-50 border-b border-gray-200 flex-wrap">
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
                              <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Strikethrough">
                                <span className="text-sm line-through">S</span>
                              </button>
                              <div className="w-px h-6 bg-gray-300"></div>
                              
                              {/* Headings */}
                              <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Heading">
                                <Type className="w-4 h-4 text-gray-600" />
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
                              
                              {/* Special Formatting */}
                              <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Quote">
                                <Quote className="w-4 h-4 text-gray-600" />
                              </button>
                              <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Code">
                                <Code className="w-4 h-4 text-gray-600" />
                              </button>
                              <div className="w-px h-6 bg-gray-300"></div>
                              
                              {/* Undo/Redo */}
                              <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Undo">
                                <Undo className="w-4 h-4 text-gray-600" />
                              </button>
                              <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Redo">
                                <Redo className="w-4 h-4 text-gray-600" />
                              </button>
                            </div>
                            <textarea
                              id="compose"
                              value={composeText}
                              onChange={(e) => setComposeText(e.target.value)}
                              placeholder="Compose your email..."
                              className="w-full min-h-[300px] p-4 border-0 outline-none text-sm resize-none"
                            />
                          </div>
                        </div>
                      </TabsContent>
                      <TabsContent value="add-action" className="space-y-4 mt-0">
                        {/* Add action content - to be implemented */}
                        <div className="text-center py-12 text-gray-500">
                          <p className="text-sm">Add action content will go here</p>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </div>
                </div>
      </Drawer>

      <div className="space-y-6">
      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
                  {/* Position Health Card */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1">
                      <PositionHealthCard onCalibrateClick={onCalibrateClick} />
                    </div>
                    <div className="lg:col-span-2 space-y-6">
                      {/* Improve Position Pipeline Section */}
                      <PipelineActionsContainer />

                      {/* Position Details Table */}
                      <div className="bg-white rounded-lg border border-gray-200">
                        <div className="px-6 py-4 border-b border-gray-200">
                          <h2 className="text-xl font-semibold text-gray-900">Position details</h2>
                        </div>
                        <div className="divide-y divide-gray-200">
                          {/* Job Distribution */}
                          <div className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors">
                            <div className="flex items-center gap-3">
                              <Network className="w-5 h-5 text-gray-600" strokeWidth={1.5} />
                              <span className="text-sm font-medium text-gray-900">Job Distribution</span>
                            </div>
                            <ShadcnButton variant="outline" size="sm" className="text-gray-700 whitespace-nowrap">
                              View job distribution
                            </ShadcnButton>
                          </div>

                          {/* Job Description */}
                          <div className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors">
                            <div className="flex items-center gap-3">
                              <FileText className="w-5 h-5 text-gray-600" strokeWidth={1.5} />
                              <span className="text-sm font-medium text-gray-900">Job Description</span>
                            </div>
                            <ShadcnButton variant="outline" size="sm" className="text-gray-700 whitespace-nowrap">
                              View job description
                            </ShadcnButton>
                          </div>

                          {/* Hiring team */}
                          <div className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors">
                            <div className="flex items-center gap-3">
                              <Users className="w-5 h-5 text-gray-600" strokeWidth={1.5} />
                              <span className="text-sm font-medium text-gray-900">Hiring team</span>
                            </div>
                            <ShadcnButton variant="outline" size="sm" className="text-gray-700 whitespace-nowrap">
                              View hiring team
                            </ShadcnButton>
                          </div>

                          {/* Career site */}
                          <div className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors">
                            <div className="flex items-center gap-3">
                              <MessageCircle className="w-5 h-5 text-gray-600" strokeWidth={1.5} />
                              <span className="text-sm font-medium text-gray-900">Career site</span>
                            </div>
                            <ShadcnButton variant="outline" size="sm" className="text-gray-700 whitespace-nowrap">
                              View career site
                            </ShadcnButton>
                          </div>
                        </div>
                      </div>

                      {/* Position Activities Card */}
                      <div className="bg-white rounded-lg border border-gray-200">
                        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                          <h2 className="text-xl font-semibold text-gray-900">Position activities</h2>
                          <div className="flex items-center gap-2">
                            <button className="text-sm text-gray-600 hover:text-gray-900 whitespace-nowrap">View all</button>
                            <Badge variant="secondary" size="pill" className="px-2 py-0.5 text-xs">
                              5
                            </Badge>
                          </div>
                        </div>
                        <div className="divide-y divide-gray-200">
                          {/* Activity 1 */}
                          <div className="flex items-center gap-3 px-6 py-4">
                            <div className="w-8 h-8 rounded-full bg-[#0D6D9E] flex items-center justify-center flex-shrink-0">
                              <span className="text-xs font-semibold text-white">HM</span>
                            </div>
                            <div className="flex-1">
                              <p className="text-sm text-gray-900">Hiring Manager approved the position</p>
                            </div>
                            <div className="text-sm text-gray-500 whitespace-nowrap">
                              8:02 AM, Jan 27, 2026
                            </div>
                          </div>

                          {/* Activity 2 */}
                          <div className="flex items-center gap-3 px-6 py-4">
                            <div className="w-8 h-8 rounded-full bg-[#8B4513] flex items-center justify-center flex-shrink-0">
                              <span className="text-xs font-semibold text-white">R</span>
                            </div>
                            <div className="flex-1">
                              <p className="text-sm text-gray-900">Recruiter approved the position request</p>
                            </div>
                            <div className="text-sm text-gray-500 whitespace-nowrap">
                              8:01 AM, Jan 27, 2026
                            </div>
                          </div>

                          {/* Activity 3 */}
                          <div className="flex items-center gap-3 px-6 py-4">
                            <div className="w-8 h-8 rounded-full bg-[#8B4513] flex items-center justify-center flex-shrink-0">
                              <span className="text-xs font-semibold text-white">R</span>
                            </div>
                            <div className="flex-1">
                              <p className="text-sm text-gray-900">Recruiter added a comment to the position request</p>
                            </div>
                            <div className="text-sm text-gray-500 whitespace-nowrap">
                              8:00 AM, Jan 27, 2026
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Position Documents Card */}
                      <div className="bg-white rounded-lg border border-gray-200">
                        <div className="p-6">
                          {/* Header */}
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h2 className="text-xl font-semibold text-gray-900 mb-2">Position documents</h2>
                              <p className="text-sm text-gray-600">
                                The AI agent will answer candidate questions based on information in these documents.
                              </p>
                            </div>
                            <ShadcnButton variant="primaryOutline" size="sm" className="whitespace-nowrap">
                              Manage documents
                            </ShadcnButton>
                          </div>

                          {/* FAQ Document Section */}
                          <div className="mb-6">
                            <div className="flex items-center justify-between mb-3">
                              <h3 className="text-sm font-semibold text-gray-900">FAQ document</h3>
                              <div className="flex items-center gap-2">
                                <button className="text-sm text-gray-500 hover:text-gray-700 whitespace-nowrap">Manage FAQs</button>
                                <button className="w-5 h-5 flex items-center justify-center text-gray-500 hover:text-gray-700">
                                  <MoreVertical className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant="secondary" size="pill" className="px-2.5 py-0.5 text-xs bg-yellow-100 text-yellow-800 border-yellow-200">
                                Unanswered 0
                              </Badge>
                              <Badge variant="secondary" size="pill" className="px-2.5 py-0.5 text-xs bg-blue-100 text-blue-800 border-blue-200">
                                Answered 0
                              </Badge>
                            </div>
                          </div>

                          {/* Content Area / Placeholder */}
                          <div className="flex flex-col items-center justify-center py-12 border-t border-gray-200">
                            <div className="w-16 h-16 rounded-lg border-2 border-dashed border-[#0D6D9E]/30 flex items-center justify-center mb-4 bg-[#0D6D9E]/5">
                              <Inbox className="w-8 h-8 text-[#0D6D9E]" strokeWidth={1.5} />
                            </div>
                            <p className="text-sm text-gray-500">All uploaded files will show up here.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
        </div>
      )}

      {activeTab === 'leads' && (
        <>
          {/* Action Bar or Filters Bar */}
          {selectedLeads.size > 0 ? (
            <div className="flex items-center gap-2 flex-wrap justify-start py-4">
              {/* Advance Stage */}
              <div className="relative advance-stage-menu-container">
                <button 
                  onClick={() => setAdvanceStageMenuOpen(!advanceStageMenuOpen)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors"
                >
                  <span>Advance Stage</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {advanceStageMenuOpen && (
                  <div className="absolute top-full left-0 mt-1 w-56 bg-white border border-gray-200 rounded-md shadow-lg z-50 py-2">
                    {/* New */}
                    <button
                      onClick={() => handleAdvanceStage('New')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      New
                    </button>
                    {/* Recruiter Screen */}
                    <button
                      onClick={() => handleAdvanceStage('Recruiter Screen')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Recruiter Screen
                    </button>
                    {/* Hiring Manager Screen */}
                    <button
                      onClick={() => handleAdvanceStage('Hiring Manager Screen')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Hiring Manager Screen
                    </button>
                    {/* Phone Interview */}
                    <button
                      onClick={() => handleAdvanceStage('Phone Interview')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Phone Interview
                    </button>
                    {/* Onsite Interview */}
                    <button
                      onClick={() => handleAdvanceStage('Onsite Interview')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Onsite Interview
                    </button>
                    {/* Reference Check */}
                    <button
                      onClick={() => handleAdvanceStage('Reference Check')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Reference Check
                    </button>
                    {/* Offer */}
                    <button
                      onClick={() => handleAdvanceStage('Offer')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Offer
                    </button>
                    {/* Candidate Declined */}
                    <button
                      onClick={() => handleAdvanceStage('Candidate Declined')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Candidate Declined
                    </button>
                    {/* Hired */}
                    <button
                      onClick={() => handleAdvanceStage('Hired')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Hired
                    </button>
                  </div>
                )}
              </div>

              {/* Contact */}
              <div className="relative contact-menu-container">
                <button 
                  onClick={() => setContactMenuOpen(!contactMenuOpen)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors"
                >
                  <span>Contact</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {contactMenuOpen && (
                  <div className="absolute top-full left-0 mt-1 w-40 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                    <button
                      onClick={() => {
                        setContactMenuOpen(false)
                        setContactDrawerOpen(true)
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      <Mail className="w-4 h-4 text-gray-600" />
                      <span>Email</span>
                    </button>
                    <button
                      onClick={() => {
                        // Handle SMS action
                        setContactMenuOpen(false)
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      <MessageSquare className="w-4 h-4 text-gray-600" />
                      <span>SMS</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Schedule */}
              <div className="relative schedule-menu-container">
                <button
                  onClick={() => setScheduleMenuOpen(!scheduleMenuOpen)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors"
                >
                  <CalendarDays className="w-4 h-4" />
                  <span>Schedule</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {scheduleMenuOpen && (
                  <div className="absolute top-full left-0 mt-1 w-52 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                    <button
                      onClick={() => {
                        setScheduleMenuOpen(false)
                        const leadIds = Array.from(selectedLeads)
                        const firstLead = leadIds[0] ? leadsState.find(l => l.id === leadIds[0]) : null
                        setSchedulingDrawerCandidateName(firstLead?.name ?? null)
                        setSchedulingDrawerLeadIds(leadIds)
                        setRequestToScheduleDrawerOpen(true)
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      <CalendarDays className="w-4 h-4 text-gray-600" />
                      <span>Request to schedule</span>
                    </button>
                    <button
                      onClick={() => {
                        setScheduleMenuOpen(false)
                        const firstSelectedId = Array.from(selectedLeads)[0]
                        const firstLead = firstSelectedId ? leadsState.find(l => l.id === firstSelectedId) : null
                        setSchedulingDrawerCandidateName(firstLead?.name ?? null)
                        setSchedulingDrawerLeadIds(Array.from(selectedLeads))
                        setSchedulingDrawerOpen(true)
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      <Calendar className="w-4 h-4 text-gray-600" />
                      <span>Schedule a meeting</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Feedback */}
              <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors">
                <span>Feedback</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {/* Interview with AI */}
              <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-[#4C1D95] text-sm font-medium bg-[#EDE9FE] hover:bg-[#DDD6FE] transition-colors focus:outline-none focus:ring-2 focus:ring-[#5B21B6] focus:ring-offset-2">
                <img src={AirLogo} alt="AIR" className="h-5 w-5 flex-shrink-0 object-contain" />
                <span>Interview with AI</span>
              </button>

              {/* Archive */}
              <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors">
                <span>Archive</span>
              </button>

              {/* Add to ATS */}
              <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors">
                <span>Add to ATS</span>
              </button>

              {/* Add as Ideal Candidate */}
              <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors">
                <span>Add as Ideal Candidate</span>
              </button>

              {/* More Options */}
              <button className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors ml-auto">
                <MoreVertical className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 flex-wrap justify-start py-4">
                {/* Views Filter */}
                <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#40B09A]/10 text-[#0D6D9E] text-sm font-medium hover:bg-[#40B09A]/20 transition-colors">
                  <span>Views : All Matched Leads</span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {/* Separator */}
                <div className="w-px h-6 bg-gray-300"></div>

                {/* Highlights Filter */}
                <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 text-gray-700 text-sm font-medium hover:bg-gray-200 transition-colors">
                  <span>Highlights</span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {/* Diversity Filter */}
                <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 text-gray-700 text-sm font-medium hover:bg-gray-200 transition-colors">
                  <span>Diversity</span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {/* Location Filter */}
                <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#40B09A]/10 text-[#0D6D9E] text-sm font-medium hover:bg-[#40B09A]/20 transition-colors">
                  <span>Location</span>
                  <Badge variant="secondary" size="pill" className="px-1.5 py-0.5 text-xs bg-white text-gray-700">
                    1
                  </Badge>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {/* Skills/Keywords Filter */}
                <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#40B09A]/10 text-[#0D6D9E] text-sm font-medium hover:bg-[#40B09A]/20 transition-colors">
                  <span>Skills/Keywords</span>
                  <Badge variant="secondary" size="pill" className="px-1.5 py-0.5 text-xs bg-white text-gray-700">
                    20
                  </Badge>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {/* Title Filter */}
                <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#40B09A]/10 text-[#0D6D9E] text-sm font-medium hover:bg-[#40B09A]/20 transition-colors">
                  <span>Title</span>
                  <Badge variant="secondary" size="pill" className="px-1.5 py-0.5 text-xs bg-white text-gray-700">
                    1
                  </Badge>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {/* All Filters */}
                <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 text-gray-700 text-sm font-medium hover:bg-gray-200 transition-colors">
                  <Filter className="w-4 h-4" />
                  <span>All filters</span>
                  <Badge variant="secondary" size="pill" className="px-1.5 py-0.5 text-xs bg-[#40B09A]/10 text-gray-700">
                    0
                  </Badge>
                </button>
              </div>
          )}

          {/* Data Table */}
          <div className="bg-white rounded-lg border border-gray-200 mt-6 space-y-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-b border-gray-200 hover:bg-transparent">
                        <TableHead className="px-6 py-3 text-left text-sm font-semibold text-gray-700 w-[320px] min-w-[320px]">
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              className="w-4 h-4 text-[#0D6D9E] border-gray-300 rounded focus:ring-[#0D6D9E]"
                              checked={selectedLeads.size === paginatedLeads.length && paginatedLeads.length > 0}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedLeads(new Set(paginatedLeads.map(l => l.id)))
                                } else {
                                  setSelectedLeads(new Set())
                                }
                              }}
                            />
                            <span>Candidate</span>
                            <Badge variant="secondary" size="pill" className="px-2 py-0.5 text-xs bg-gray-100 text-gray-700">
                              {totalLeads}
                            </Badge>
                          </div>
                        </TableHead>
                        <TableHead className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                          <span>Match</span>
                        </TableHead>
                        <TableHead className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Contacted On</TableHead>
                        <TableHead className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Outreach Status</TableHead>
                        <TableHead className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Feedback</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {paginatedLeads.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={5} className="px-6 py-8 text-center text-gray-500">
                            No candidates found
                          </TableCell>
                        </TableRow>
                      ) : (
                        paginatedLeads.map((lead) => (
                        <TableRow key={lead.id} className={`hover:bg-[#E6F2FF] transition-colors group ${(hoverContactMenuOpen === lead.id || hoverScheduleMenuOpen === lead.id || hoverFeedbackMenuOpen === lead.id) ? 'bg-[#E6F2FF]' : ''}`}>
                          <TableCell className="px-6 py-4 w-[320px] min-w-[320px] relative z-10 overflow-visible">
                            <div className="flex items-center gap-3">
                              <input
                                type="checkbox"
                                className="w-4 h-4 text-[#0D6D9E] border-gray-300 rounded focus:ring-[#0D6D9E]"
                                checked={selectedLeads.has(lead.id)}
                                onChange={(e) => {
                                  const newSelected = new Set(selectedLeads)
                                  if (e.target.checked) {
                                    newSelected.add(lead.id)
                                  } else {
                                    newSelected.delete(lead.id)
                                  }
                                  setSelectedLeads(newSelected)
                                }}
                              />
                              <div 
                                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                                style={{ backgroundColor: getAvatarColor(lead) }}
                              >
                                <span className="text-sm font-semibold text-white">{lead.initial}</span>
                              </div>
                              <div className="flex-1 min-w-0 relative">
                                <h3 className="text-sm font-semibold text-gray-900 mb-0.5">
                                  {lead.name}
                                </h3>
                                <p className="text-xs text-gray-600 truncate">{lead.positionTitle}{lead.company ? ` • ${lead.company}` : ''}</p>
                                {/* Action Buttons - Overlay on hover (stack above row content) */}
                                <div className={`absolute right-0 top-0 flex items-center gap-1 transition-opacity z-[100] ${(hoverContactMenuOpen === lead.id || hoverScheduleMenuOpen === lead.id || hoverFeedbackMenuOpen === lead.id) ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                                  <button className="w-8 h-8 rounded border border-[#0D6D9E] flex items-center justify-center hover:bg-[#0D6D9E]/10 transition-colors bg-white">
                                    <Star className="w-4 h-4 text-[#0D6D9E]" strokeWidth={2} />
                                  </button>
                                  <div className="relative hover-feedback-menu-container z-30">
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation()
                                        const rect = e.currentTarget.getBoundingClientRect()
                                        setMenuPosition({ top: rect.bottom + 4, right: window.innerWidth - rect.right })
                                        setHoverFeedbackMenuOpen(hoverFeedbackMenuOpen === lead.id ? null : lead.id)
                                        setHoverContactMenuOpen(null)
                                        setHoverScheduleMenuOpen(null)
                                      }}
                                      className="w-8 h-8 rounded border border-[#0D6D9E] flex items-center justify-center hover:bg-[#0D6D9E]/10 transition-colors bg-white relative z-30"
                                    >
                                      <FileTextIcon className="w-4 h-4 text-[#0D6D9E]" strokeWidth={2} />
                                      <ChevronDown className="w-2.5 h-2.5 text-[#0D6D9E] absolute bottom-0.5 right-0.5" strokeWidth={3} />
                                    </button>
                                  </div>
                                  <div className="relative hover-contact-menu-container z-30">
                                    <button 
                                      onClick={(e) => {
                                        e.stopPropagation()
                                        const rect = e.currentTarget.getBoundingClientRect()
                                        setMenuPosition({ top: rect.bottom + 4, right: window.innerWidth - rect.right })
                                        setHoverContactMenuOpen(hoverContactMenuOpen === lead.id ? null : lead.id)
                                      }}
                                      className="w-8 h-8 rounded border border-[#0D6D9E] flex items-center justify-center hover:bg-[#0D6D9E]/10 transition-colors bg-white relative z-30"
                                    >
                                      <Mail className="w-4 h-4 text-[#0D6D9E]" strokeWidth={2} />
                                      <ChevronDown className="w-2.5 h-2.5 text-[#0D6D9E] absolute bottom-0.5 right-0.5" strokeWidth={3} />
                                    </button>
                                  </div>
                                  <div className="relative hover-schedule-menu-container z-30">
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation()
                                        const rect = e.currentTarget.getBoundingClientRect()
                                        setMenuPosition({ top: rect.bottom + 4, right: window.innerWidth - rect.right })
                                        setHoverScheduleMenuOpen(hoverScheduleMenuOpen === lead.id ? null : lead.id)
                                      }}
                                      className="w-8 h-8 rounded border border-[#0D6D9E] flex items-center justify-center hover:bg-[#0D6D9E]/10 transition-colors bg-white relative z-30"
                                    >
                                      <Calendar className="w-4 h-4 text-[#0D6D9E]" strokeWidth={2} />
                                      <Clock className="w-2.5 h-2.5 text-[#0D6D9E] absolute bottom-0.5 right-0.5" strokeWidth={2.5} />
                                      <ChevronDown className="w-2 h-2 text-[#0D6D9E] absolute bottom-0 right-0" strokeWidth={3} />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="px-6 py-4 text-left">
                            <div className="flex items-center gap-1">
                              {[1, 2, 3, 4, 5].map((index) => {
                                const fullCount = Math.floor(lead.matchScore)
                                const hasHalf = lead.matchScore % 1 !== 0
                                const isFull = index <= fullCount
                                const isHalf = hasHalf && index === fullCount + 1
                                
                                if (isFull) {
                                  return (
                                    <div
                                      key={index}
                                      className="w-3 h-3 rounded-full bg-[#0D6D9E]"
                                    />
                                  )
                                } else if (isHalf) {
                                  return (
                                    <div
                                      key={index}
                                      className="w-3 h-3 rounded-full relative bg-[#0D6D9E] overflow-hidden"
                                    >
                                      <div className="absolute inset-0 bg-gray-200 rounded-full" style={{ clipPath: 'inset(0 0 0 50%)' }} />
                                    </div>
                                  )
                                } else {
                                  return (
                                    <div
                                      key={index}
                                      className="w-3 h-3 rounded-full bg-gray-200"
                                    />
                                  )
                                }
                              })}
                            </div>
                          </TableCell>
                          <TableCell className="px-6 py-4">
                            {lead.lastContacted ? (
                              <div className="flex flex-col">
                                <span className="text-sm text-gray-900">{lead.lastContacted.date}</span>
                                <span className="text-xs text-gray-600">{lead.lastContacted.contactPerson}</span>
                              </div>
                            ) : lead.outreachSentAt ? (
                              <div className="flex flex-col">
                                <span className="text-sm text-gray-900">{lead.outreachSentAt}</span>
                                <span className="text-xs text-gray-600">{lead.outreachSentBy ?? 'Recruiter'}</span>
                              </div>
                            ) : (activeTab as string) === 'contacted' ? (
                              <div className="flex flex-col">
                                <span className="text-sm text-gray-900">{formatDateAdded(lead.dateAdded)}</span>
                                <span className="text-xs text-gray-600">Recruiter</span>
                              </div>
                            ) : (
                              <span className="text-sm text-gray-400">—</span>
                            )}
                          </TableCell>
                          <TableCell className="px-6 py-4">
                            {lead.outreachStatus || lead.outreachSentAt ? (
                              <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4 text-gray-600 shrink-0" strokeWidth={2} />
                                <div className="flex flex-col">
                                  <span className="text-sm text-gray-900">{lead.outreachStatus ?? 'Sent'}</span>
                                  {lead.outreachSentAt && <span className="text-xs text-gray-600">{lead.outreachSentAt}</span>}
                                </div>
                              </div>
                            ) : (activeTab as string) === 'contacted' ? (
                              <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4 text-gray-600 shrink-0" strokeWidth={2} />
                                <div className="flex flex-col">
                                  <span className="text-sm text-gray-900">Sent</span>
                                  <span className="text-xs text-gray-600">{formatDateAdded(lead.dateAdded)}</span>
                                </div>
                              </div>
                            ) : (
                              <span className="text-sm text-gray-400">—</span>
                            )}
                          </TableCell>
                          <TableCell className="px-6 py-4">
                            {((feedbackSubmissions ?? {})[lead.id]?.length ?? 0) > 0 ? (
                              <Tooltip
                                side="top"
                                content={<FeedbackSubmittedTooltipContent submissions={(feedbackSubmissions ?? {})[lead.id] ?? []} />}
                              >
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.preventDefault()
                                    e.stopPropagation()
                                    setFeedbackDrawerCandidate(lead)
                                    setFeedbackDrawerOpen(true)
                                  }}
                                  className="text-sm text-[#0D6D9E] hover:text-[#0A5A7A] hover:underline cursor-pointer"
                                >
                                  {(feedbackSubmissions ?? {})[lead.id]?.length ?? 0} submitted
                                </button>
                              </Tooltip>
                            ) : lead.feedback ? (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault()
                                  e.stopPropagation()
                                  setFeedbackDrawerCandidate(lead)
                                  setFeedbackDrawerOpen(true)
                                }}
                                className="text-sm text-[#0D6D9E] hover:text-[#0A5A7A] hover:underline cursor-pointer text-left"
                              >
                                {lead.feedback}
                              </button>
                            ) : (
                              <span className="text-sm text-gray-400">—</span>
                            )}
                          </TableCell>
                        </TableRow>
                      ))
                      )}
                    </TableBody>
                  </Table>
                </div>
                
                {/* Pagination */}
                <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    Showing {startIndex + 1} to {Math.min(endIndex, totalLeads)} of {totalLeads} candidates
                  </div>
                  <div className="flex items-center gap-2">
                    {/* Previous Button */}
                    <button
                      onClick={handlePrevious}
                      disabled={currentPage === 1}
                      className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    {/* Page Numbers */}
                    <div className="flex items-center gap-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                        if (
                          page === 1 ||
                          page === totalPages ||
                          (page >= currentPage - 1 && page <= currentPage + 1)
                        ) {
                          return (
                            <button
                              key={page}
                              onClick={() => handlePageChange(page)}
                              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                                currentPage === page
                                  ? 'bg-[#0D6D9E] text-white'
                                  : 'text-gray-700 hover:bg-gray-100'
                              }`}
                            >
                              {page}
                            </button>
                          )
                        } else if (page === currentPage - 2 || page === currentPage + 2) {
                          return <span key={page} className="px-2 text-gray-500">...</span>
                        }
                        return null
                      })}
                    </div>

                    {/* Next Button */}
                    <button
                      onClick={handleNext}
                      disabled={currentPage === totalPages}
                      className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
        </>
      )}

      {(activeTab === 'contacted' || activeTab === 'recruiterScreen' || activeTab === 'hmScreen') && (
        <>
          {/* Action Bar or Filters Bar */}
          {selectedLeads.size > 0 ? (
            <div className="flex items-center gap-2 flex-wrap justify-start py-4">
              {/* Advance Stage */}
              <div className="relative advance-stage-menu-container">
                <button 
                  onClick={() => setAdvanceStageMenuOpen(!advanceStageMenuOpen)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors"
                >
                  <span>Advance Stage</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {advanceStageMenuOpen && (
                  <div className="absolute top-full left-0 mt-1 w-56 bg-white border border-gray-200 rounded-md shadow-lg z-50 py-2">
                    {/* New */}
                    <button
                      onClick={() => handleAdvanceStage('New')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      New
                    </button>
                    {/* Recruiter Screen */}
                    <button
                      onClick={() => handleAdvanceStage('Recruiter Screen')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Recruiter Screen
                    </button>
                    {/* Hiring Manager Screen */}
                    <button
                      onClick={() => handleAdvanceStage('Hiring Manager Screen')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Hiring Manager Screen
                    </button>
                    {/* Phone Interview */}
                    <button
                      onClick={() => handleAdvanceStage('Phone Interview')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Phone Interview
                    </button>
                    {/* Onsite Interview */}
                    <button
                      onClick={() => handleAdvanceStage('Onsite Interview')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Onsite Interview
                    </button>
                    {/* Reference Check */}
                    <button
                      onClick={() => handleAdvanceStage('Reference Check')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Reference Check
                    </button>
                    {/* Offer */}
                    <button
                      onClick={() => handleAdvanceStage('Offer')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Offer
                    </button>
                    {/* Candidate Declined */}
                    <button
                      onClick={() => handleAdvanceStage('Candidate Declined')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Candidate Declined
                    </button>
                    {/* Hired */}
                    <button
                      onClick={() => handleAdvanceStage('Hired')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Hired
                    </button>
                  </div>
                )}
              </div>

              {/* Contact */}
              <div className="relative contact-menu-container">
                <button 
                  onClick={() => setContactMenuOpen(!contactMenuOpen)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors"
                >
                  <span>Contact</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {contactMenuOpen && (
                  <div className="absolute top-full left-0 mt-1 w-40 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                    <button
                      onClick={() => {
                        setContactMenuOpen(false)
                        setContactDrawerOpen(true)
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      <Mail className="w-4 h-4 text-gray-600" />
                      <span>Email</span>
                    </button>
                    <button
                      onClick={() => {
                        // Handle SMS action
                        setContactMenuOpen(false)
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      <MessageSquare className="w-4 h-4 text-gray-600" />
                      <span>SMS</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Schedule */}
              <div className="relative schedule-menu-container">
                <button
                  onClick={() => setScheduleMenuOpen(!scheduleMenuOpen)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors"
                >
                  <CalendarDays className="w-4 h-4" />
                  <span>Schedule</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {scheduleMenuOpen && (
                  <div className="absolute top-full left-0 mt-1 w-52 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                    <button
                      onClick={() => {
                        setScheduleMenuOpen(false)
                        const leadIds = Array.from(selectedLeads)
                        const firstLead = leadIds[0] ? leadsState.find(l => l.id === leadIds[0]) : null
                        setSchedulingDrawerCandidateName(firstLead?.name ?? null)
                        setSchedulingDrawerLeadIds(leadIds)
                        setRequestToScheduleDrawerOpen(true)
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      <CalendarDays className="w-4 h-4 text-gray-600" />
                      <span>Request to schedule</span>
                    </button>
                    <button
                      onClick={() => {
                        setScheduleMenuOpen(false)
                        const firstSelectedId = Array.from(selectedLeads)[0]
                        const firstLead = firstSelectedId ? leadsState.find(l => l.id === firstSelectedId) : null
                        setSchedulingDrawerCandidateName(firstLead?.name ?? null)
                        setSchedulingDrawerLeadIds(Array.from(selectedLeads))
                        setSchedulingDrawerOpen(true)
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      <Calendar className="w-4 h-4 text-gray-600" />
                      <span>Schedule a meeting</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Interview with AI */}
              <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-[#4C1D95] text-sm font-medium bg-[#EDE9FE] hover:bg-[#DDD6FE] transition-colors focus:outline-none focus:ring-2 focus:ring-[#5B21B6] focus:ring-offset-2">
                <img src={AirLogo} alt="AIR" className="h-5 w-5 flex-shrink-0 object-contain" />
                <span>Interview with AI</span>
              </button>

              {/* Feedback */}
              <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors">
                <span>Feedback</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {/* Archive */}
              <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors">
                <span>Archive</span>
              </button>

              {/* Add to ATS */}
              <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors">
                <span>Add to ATS</span>
              </button>

              {/* Add as Ideal Candidate */}
              <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors">
                <span>Add as Ideal Candidate</span>
              </button>

              {/* More Options */}
              <button className="w-8 h-8 rounded-full bg-[#E6F2FF] border border-[#0D6D9E]/20 flex items-center justify-center hover:bg-[#0D6D9E]/10 transition-colors">
                <MoreVertical className="w-4 h-4 text-[#0D6D9E]" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 flex-wrap justify-between py-4">
              <div className="flex items-center gap-2 flex-wrap">
                {/* Views Selector */}
                <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#40B09A]/10 text-[#0D6D9E] text-sm font-medium hover:bg-[#40B09A]/20 transition-colors">
                  <span>Views : All {activeTab === 'recruiterScreen' ? 'Recruiter Screens' : activeTab === 'hmScreen' ? 'HM Screens' : 'Contacted'}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {/* Recruiter Screen / HM Screen: Employee dropdown; Contacted: Outreach Statistics, Match Score, Highlights */}
                {(activeTab === 'recruiterScreen' || activeTab === 'hmScreen') ? (
                  <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors">
                    <span>Employee</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                ) : (
                  <>
                    <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors">
                      <span>Outreach Statistics</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors">
                      <span>Match Score</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors">
                      <span>Highlights</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </>
                )}

                {/* All Filters */}
                <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors">
                  <Filter className="w-4 h-4" />
                  <span>All filters</span>
                  <Badge variant="secondary" size="pill" className="px-1.5 py-0.5 text-xs bg-[#40B09A]/10 text-gray-700">
                    0
                  </Badge>
                </button>
              </div>

              {/* Sort By Selector */}
              <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors">
                <span>Sort by{(activeTab === 'recruiterScreen' || activeTab === 'hmScreen') ? '' : ' : Contacted On - High to Low'}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Data Table */}
          <div className="bg-white rounded-lg border border-gray-200 mt-6 space-y-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-b border-gray-200 hover:bg-transparent">
                        <TableHead className="px-6 py-3 text-left text-sm font-semibold text-gray-700 w-[320px] min-w-[320px]">
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              className="w-4 h-4 text-[#0D6D9E] border-gray-300 rounded focus:ring-[#0D6D9E]"
                              checked={selectedLeads.size === paginatedLeads.length && paginatedLeads.length > 0}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedLeads(new Set(paginatedLeads.map(l => l.id)))
                                } else {
                                  setSelectedLeads(new Set())
                                }
                              }}
                            />
                            <span>Candidate</span>
                            <Badge variant="secondary" size="pill" className="px-2 py-0.5 text-xs bg-gray-100 text-gray-700">
                              {totalLeads}
                            </Badge>
                          </div>
                        </TableHead>
                        <TableHead className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                          <span>Match</span>
                        </TableHead>
                        <TableHead className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Contacted On</TableHead>
                        <TableHead className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Outreach Status</TableHead>
                        <TableHead className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Feedback</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {paginatedLeads.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={5} className="px-6 py-8 text-center text-gray-500">
                            No candidates found
                          </TableCell>
                        </TableRow>
                      ) : (
                        paginatedLeads.map((lead) => (
                        <TableRow key={lead.id} className={`hover:bg-[#E6F2FF] transition-colors group ${(hoverContactMenuOpen === lead.id || hoverScheduleMenuOpen === lead.id || hoverFeedbackMenuOpen === lead.id) ? 'bg-[#E6F2FF]' : ''}`}>
                          <TableCell className="px-6 py-4 w-[320px] min-w-[320px] relative z-10 overflow-visible">
                            <div className="flex items-center gap-3">
                              <input
                                type="checkbox"
                                className="w-4 h-4 text-[#0D6D9E] border-gray-300 rounded focus:ring-[#0D6D9E]"
                                checked={selectedLeads.has(lead.id)}
                                onChange={(e) => {
                                  const newSelected = new Set(selectedLeads)
                                  if (e.target.checked) {
                                    newSelected.add(lead.id)
                                  } else {
                                    newSelected.delete(lead.id)
                                  }
                                  setSelectedLeads(newSelected)
                                }}
                              />
                              <div 
                                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                                style={{ backgroundColor: getAvatarColor(lead) }}
                              >
                                <span className="text-sm font-semibold text-white">{lead.initial}</span>
                              </div>
                              <div className="flex-1 min-w-0 relative">
                                <h3 className="text-sm font-semibold text-gray-900 mb-0.5">
                                  {lead.name}
                                </h3>
                                <p className="text-xs text-gray-600 truncate">{lead.positionTitle}{lead.company ? ` • ${lead.company}` : ''}</p>
                                {/* Action Buttons - Overlay on hover (stack above row content) */}
                                <div className={`absolute right-0 top-0 flex items-center gap-1 transition-opacity z-[100] ${(hoverContactMenuOpen === lead.id || hoverScheduleMenuOpen === lead.id || hoverFeedbackMenuOpen === lead.id) ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                                  <button className="w-8 h-8 rounded border border-[#0D6D9E] flex items-center justify-center hover:bg-[#0D6D9E]/10 transition-colors bg-white">
                                    <Star className="w-4 h-4 text-[#0D6D9E]" strokeWidth={2} />
                                  </button>
                                  <div className="relative hover-feedback-menu-container z-30">
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation()
                                        const rect = e.currentTarget.getBoundingClientRect()
                                        setMenuPosition({ top: rect.bottom + 4, right: window.innerWidth - rect.right })
                                        setHoverFeedbackMenuOpen(hoverFeedbackMenuOpen === lead.id ? null : lead.id)
                                        setHoverContactMenuOpen(null)
                                        setHoverScheduleMenuOpen(null)
                                      }}
                                      className="w-8 h-8 rounded border border-[#0D6D9E] flex items-center justify-center hover:bg-[#0D6D9E]/10 transition-colors bg-white relative z-30"
                                    >
                                      <FileTextIcon className="w-4 h-4 text-[#0D6D9E]" strokeWidth={2} />
                                      <ChevronDown className="w-2.5 h-2.5 text-[#0D6D9E] absolute bottom-0.5 right-0.5" strokeWidth={3} />
                                    </button>
                                  </div>
                                  <div className="relative hover-contact-menu-container z-30">
                                    <button 
                                      onClick={(e) => {
                                        e.stopPropagation()
                                        const rect = e.currentTarget.getBoundingClientRect()
                                        setMenuPosition({ top: rect.bottom + 4, right: window.innerWidth - rect.right })
                                        setHoverContactMenuOpen(hoverContactMenuOpen === lead.id ? null : lead.id)
                                      }}
                                      className="w-8 h-8 rounded border border-[#0D6D9E] flex items-center justify-center hover:bg-[#0D6D9E]/10 transition-colors bg-white relative z-30"
                                    >
                                      <Mail className="w-4 h-4 text-[#0D6D9E]" strokeWidth={2} />
                                      <ChevronDown className="w-2.5 h-2.5 text-[#0D6D9E] absolute bottom-0.5 right-0.5" strokeWidth={3} />
                                    </button>
                                  </div>
                                  <div className="relative hover-schedule-menu-container z-30">
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation()
                                        const rect = e.currentTarget.getBoundingClientRect()
                                        setMenuPosition({ top: rect.bottom + 4, right: window.innerWidth - rect.right })
                                        setHoverScheduleMenuOpen(hoverScheduleMenuOpen === lead.id ? null : lead.id)
                                      }}
                                      className="w-8 h-8 rounded border border-[#0D6D9E] flex items-center justify-center hover:bg-[#0D6D9E]/10 transition-colors bg-white relative z-30"
                                    >
                                      <Calendar className="w-4 h-4 text-[#0D6D9E]" strokeWidth={2} />
                                      <Clock className="w-2.5 h-2.5 text-[#0D6D9E] absolute bottom-0.5 right-0.5" strokeWidth={2.5} />
                                      <ChevronDown className="w-2 h-2 text-[#0D6D9E] absolute bottom-0 right-0" strokeWidth={3} />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="px-6 py-4 text-left">
                            <div className="flex items-center gap-1">
                              {[1, 2, 3, 4, 5].map((index) => {
                                const fullCount = Math.floor(lead.matchScore)
                                const hasHalf = lead.matchScore % 1 !== 0
                                const isFull = index <= fullCount
                                const isHalf = hasHalf && index === fullCount + 1
                                
                                if (isFull) {
                                  return (
                                    <div
                                      key={index}
                                      className="w-3 h-3 rounded-full bg-[#0D6D9E]"
                                    />
                                  )
                                } else if (isHalf) {
                                  return (
                                    <div
                                      key={index}
                                      className="w-3 h-3 rounded-full relative bg-[#0D6D9E] overflow-hidden"
                                    >
                                      <div className="absolute inset-0 bg-gray-200 rounded-full" style={{ clipPath: 'inset(0 0 0 50%)' }} />
                                    </div>
                                  )
                                } else {
                                  return (
                                    <div
                                      key={index}
                                      className="w-3 h-3 rounded-full bg-gray-200"
                                    />
                                  )
                                }
                              })}
                            </div>
                          </TableCell>
                          <TableCell className="px-6 py-4">
                            {lead.lastContacted ? (
                              <div className="flex flex-col">
                                <span className="text-sm text-gray-900">{lead.lastContacted.date}</span>
                                <span className="text-xs text-gray-600">{lead.lastContacted.contactPerson}</span>
                              </div>
                            ) : lead.outreachSentAt ? (
                              <div className="flex flex-col">
                                <span className="text-sm text-gray-900">{lead.outreachSentAt}</span>
                                <span className="text-xs text-gray-600">{lead.outreachSentBy ?? 'Recruiter'}</span>
                              </div>
                            ) : (activeTab as string) === 'contacted' ? (
                              <div className="flex flex-col">
                                <span className="text-sm text-gray-900">{formatDateAdded(lead.dateAdded)}</span>
                                <span className="text-xs text-gray-600">Recruiter</span>
                              </div>
                            ) : (
                              <span className="text-sm text-gray-400">—</span>
                            )}
                          </TableCell>
                          <TableCell className="px-6 py-4">
                            {lead.outreachStatus || lead.outreachSentAt ? (
                              <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4 text-gray-600 shrink-0" strokeWidth={2} />
                                <div className="flex flex-col">
                                  <span className="text-sm text-gray-900">{lead.outreachStatus ?? 'Sent'}</span>
                                  {lead.outreachSentAt && <span className="text-xs text-gray-600">{lead.outreachSentAt}</span>}
                                </div>
                              </div>
                            ) : (activeTab as string) === 'contacted' ? (
                              <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4 text-gray-600 shrink-0" strokeWidth={2} />
                                <div className="flex flex-col">
                                  <span className="text-sm text-gray-900">Sent</span>
                                  <span className="text-xs text-gray-600">{formatDateAdded(lead.dateAdded)}</span>
                                </div>
                              </div>
                            ) : (
                              <span className="text-sm text-gray-400">—</span>
                            )}
                          </TableCell>
                          <TableCell className="px-6 py-4">
                            {((feedbackSubmissions ?? {})[lead.id]?.length ?? 0) > 0 ? (
                              <Tooltip
                                side="top"
                                content={<FeedbackSubmittedTooltipContent submissions={(feedbackSubmissions ?? {})[lead.id] ?? []} />}
                              >
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.preventDefault()
                                    e.stopPropagation()
                                    setFeedbackDrawerCandidate(lead)
                                    setFeedbackDrawerOpen(true)
                                  }}
                                  className="text-sm text-[#0D6D9E] hover:text-[#0A5A7A] hover:underline cursor-pointer"
                                >
                                  {(feedbackSubmissions ?? {})[lead.id]?.length ?? 0} submitted
                                </button>
                              </Tooltip>
                            ) : lead.feedback ? (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault()
                                  e.stopPropagation()
                                  setFeedbackDrawerCandidate(lead)
                                  setFeedbackDrawerOpen(true)
                                }}
                                className="text-sm text-[#0D6D9E] hover:text-[#0A5A7A] hover:underline cursor-pointer text-left"
                              >
                                {lead.feedback}
                              </button>
                            ) : (
                              <span className="text-sm text-gray-400">—</span>
                            )}
                          </TableCell>
                        </TableRow>
                      ))
                      )}
                    </TableBody>
                  </Table>
                </div>
                
                {/* Pagination */}
                <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    Showing {startIndex + 1} to {Math.min(endIndex, totalLeads)} of {totalLeads} candidates
                  </div>
                  <div className="flex items-center gap-2">
                    {/* Previous Button */}
                    <button
                      onClick={handlePrevious}
                      disabled={currentPage === 1}
                      className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    {/* Page Numbers */}
                    <div className="flex items-center gap-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                        if (
                          page === 1 ||
                          page === totalPages ||
                          (page >= currentPage - 1 && page <= currentPage + 1)
                        ) {
                          return (
                            <button
                              key={page}
                              onClick={() => handlePageChange(page)}
                              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                                currentPage === page
                                  ? 'bg-[#0D6D9E] text-white'
                                  : 'text-gray-700 hover:bg-gray-100'
                              }`}
                            >
                              {page}
                            </button>
                          )
                        } else if (page === currentPage - 2 || page === currentPage + 2) {
                          return <span key={page} className="px-2 text-gray-500">...</span>
                        }
                        return null
                      })}
                    </div>

                    {/* Next Button */}
                    <button
                      onClick={handleNext}
                      disabled={currentPage === totalPages}
                      className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
        </>
      )}

      {activeTab === 'onsiteInterviewOffer' && (
        <>
          {/* Action Bar or Filters Bar */}
          {selectedLeads.size > 0 ? (
            <div className="flex items-center gap-2 flex-wrap justify-start py-4">
              {/* Advance Stage */}
              <div className="relative advance-stage-menu-container">
                <button 
                  onClick={() => setAdvanceStageMenuOpen(!advanceStageMenuOpen)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors"
                >
                  <span>Advance Stage</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {advanceStageMenuOpen && (
                  <div className="absolute top-full left-0 mt-1 w-56 bg-white border border-gray-200 rounded-md shadow-lg z-50 py-2">
                    {/* New */}
                    <button
                      onClick={() => handleAdvanceStage('New')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      New
                    </button>
                    {/* Recruiter Screen */}
                    <button
                      onClick={() => handleAdvanceStage('Recruiter Screen')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Recruiter Screen
                    </button>
                    {/* Hiring Manager Screen */}
                    <button
                      onClick={() => handleAdvanceStage('Hiring Manager Screen')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Hiring Manager Screen
                    </button>
                    {/* Phone Interview */}
                    <button
                      onClick={() => handleAdvanceStage('Phone Interview')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Phone Interview
                    </button>
                    {/* Onsite Interview */}
                    <button
                      onClick={() => handleAdvanceStage('Onsite Interview')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Onsite Interview
                    </button>
                    {/* Reference Check */}
                    <button
                      onClick={() => handleAdvanceStage('Reference Check')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Reference Check
                    </button>
                    {/* Offer */}
                    <button
                      onClick={() => handleAdvanceStage('Offer')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Offer
                    </button>
                    {/* Candidate Declined */}
                    <button
                      onClick={() => handleAdvanceStage('Candidate Declined')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Candidate Declined
                    </button>
                    {/* Hired */}
                    <button
                      onClick={() => handleAdvanceStage('Hired')}
                      className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      Hired
                    </button>
                  </div>
                )}
              </div>

              {/* Create offer */}
              <button
                onClick={() => {
                  const firstSelectedId = Array.from(selectedLeads)[0]
                  const firstLead = firstSelectedId ? leadsState.find(l => l.id === firstSelectedId) : null
                  onCreateOfferClick?.(firstLead?.name)
                }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors"
              >
                <span>Create offer</span>
              </button>

              {/* Contact */}
              <div className="relative contact-menu-container">
                <button 
                  onClick={() => setContactMenuOpen(!contactMenuOpen)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors"
                >
                  <span>Contact</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {contactMenuOpen && (
                  <div className="absolute top-full left-0 mt-1 w-40 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                    <button
                      onClick={() => {
                        setContactMenuOpen(false)
                        setContactDrawerOpen(true)
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      <Mail className="w-4 h-4 text-gray-600" />
                      <span>Email</span>
                    </button>
                    <button
                      onClick={() => {
                        // Handle SMS action
                        setContactMenuOpen(false)
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      <MessageSquare className="w-4 h-4 text-gray-600" />
                      <span>SMS</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Schedule */}
              <div className="relative schedule-menu-container">
                <button
                  onClick={() => setScheduleMenuOpen(!scheduleMenuOpen)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors"
                >
                  <CalendarDays className="w-4 h-4" />
                  <span>Schedule</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {scheduleMenuOpen && (
                  <div className="absolute top-full left-0 mt-1 w-52 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                    <button
                      onClick={() => {
                        setScheduleMenuOpen(false)
                        const leadIds = Array.from(selectedLeads)
                        const firstLead = leadIds[0] ? leadsState.find(l => l.id === leadIds[0]) : null
                        setSchedulingDrawerCandidateName(firstLead?.name ?? null)
                        setSchedulingDrawerLeadIds(leadIds)
                        setRequestToScheduleDrawerOpen(true)
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      <CalendarDays className="w-4 h-4 text-gray-600" />
                      <span>Request to schedule</span>
                    </button>
                    <button
                      onClick={() => {
                        setScheduleMenuOpen(false)
                        const firstSelectedId = Array.from(selectedLeads)[0]
                        const firstLead = firstSelectedId ? leadsState.find(l => l.id === firstSelectedId) : null
                        setSchedulingDrawerCandidateName(firstLead?.name ?? null)
                        setSchedulingDrawerLeadIds(Array.from(selectedLeads))
                        setSchedulingDrawerOpen(true)
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                    >
                      <Calendar className="w-4 h-4 text-gray-600" />
                      <span>Schedule a meeting</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Feedback */}
              <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors">
                <span>Feedback</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {/* Reject */}
              <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors">
                <span>Reject</span>
              </button>

              {/* Add as Ideal Candidate */}
              <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors">
                <span>Add as Ideal Candidate</span>
              </button>

              {/* Add to Event */}
              <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors">
                <span>Add to Event</span>
              </button>

              {/* Add to a Community */}
              <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors">
                <span>Add to a Community</span>
              </button>

              {/* More Options */}
              <button className="w-8 h-8 rounded-full bg-[#E6F2FF] border border-[#0D6D9E]/20 flex items-center justify-center hover:bg-[#0D6D9E]/10 transition-colors">
                <MoreVertical className="w-4 h-4 text-[#0D6D9E]" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 flex-wrap justify-between py-4">
              <div className="flex items-center gap-2 flex-wrap">
                {/* Create offer - always visible on this tab */}
                <button
                  onClick={() => onCreateOfferClick?.()}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#E6F2FF] text-[#0D6D9E] text-sm font-medium hover:bg-[#0D6D9E]/20 transition-colors"
                >
                  <span>Create offer</span>
                </button>
                {/* Views Selector */}
                <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#40B09A]/10 text-[#0D6D9E] text-sm font-medium hover:bg-[#40B09A]/20 transition-colors">
                  <span>Views : All Onsite Interviews & Offers</span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {/* Employee Filter */}
                <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors">
                  <span>Employee</span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {/* All Filters */}
                <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors">
                  <Filter className="w-4 h-4" />
                  <span>All filters</span>
                  <Badge variant="secondary" size="pill" className="px-1.5 py-0.5 text-xs bg-[#40B09A]/10 text-gray-700">
                    0
                  </Badge>
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>

              {/* Sort By Selector */}
              <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors">
                <span>Sort by</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Data Table */}
          <div className="bg-white rounded-lg border border-gray-200 mt-6 space-y-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-b border-gray-200 hover:bg-transparent">
                        <TableHead className="px-6 py-3 text-left text-sm font-semibold text-gray-700 w-[320px] min-w-[320px]">
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              className="w-4 h-4 text-[#0D6D9E] border-gray-300 rounded focus:ring-[#0D6D9E]"
                              checked={selectedLeads.size === paginatedLeads.length && paginatedLeads.length > 0}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedLeads(new Set(paginatedLeads.map(l => l.id)))
                                } else {
                                  setSelectedLeads(new Set())
                                }
                              }}
                            />
                            <span>Candidate</span>
                            <Badge variant="secondary" size="pill" className="px-2 py-0.5 text-xs bg-gray-100 text-gray-700">
                              {totalLeads}
                            </Badge>
                          </div>
                        </TableHead>
                        <TableHead className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                          <div className="flex items-center gap-1">
                            <span>Match</span>
                            <Info className="w-4 h-4 text-gray-400" />
                          </div>
                        </TableHead>
                        <TableHead className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Application Details</TableHead>
                        <TableHead className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Latest Activity</TableHead>
                        <TableHead className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Feedback</TableHead>
                        <TableHead className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Offer Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {paginatedLeads.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={6} className="px-6 py-8 text-center text-gray-500">
                            No candidates found
                          </TableCell>
                        </TableRow>
                      ) : (
                        paginatedLeads.map((lead) => (
                        <TableRow key={lead.id} className={`hover:bg-[#E6F2FF] transition-colors group ${(hoverContactMenuOpen === lead.id || hoverScheduleMenuOpen === lead.id || hoverFeedbackMenuOpen === lead.id) ? 'bg-[#E6F2FF]' : ''}`}>
                          <TableCell className="px-6 py-4 w-[320px] min-w-[320px] relative z-10 overflow-visible">
                            <div className="flex items-center gap-3">
                              <input
                                type="checkbox"
                                className="w-4 h-4 text-[#0D6D9E] border-gray-300 rounded focus:ring-[#0D6D9E]"
                                checked={selectedLeads.has(lead.id)}
                                onChange={(e) => {
                                  const newSelected = new Set(selectedLeads)
                                  if (e.target.checked) {
                                    newSelected.add(lead.id)
                                  } else {
                                    newSelected.delete(lead.id)
                                  }
                                  setSelectedLeads(newSelected)
                                }}
                              />
                              <div 
                                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                                style={{ backgroundColor: getAvatarColor(lead) }}
                              >
                                <span className="text-sm font-semibold text-white">{lead.initial}</span>
                              </div>
                              <div className="flex-1 min-w-0 relative">
                                <h3 className="text-sm font-semibold text-gray-900 mb-0.5">
                                  {lead.name}
                                </h3>
                                <p className="text-xs text-gray-600 truncate">{lead.positionTitle}{lead.company ? ` • ${lead.company}` : ''}</p>
                                {/* Action Buttons - Overlay on hover (stack above row content) */}
                                <div className={`absolute right-0 top-0 flex items-center gap-1 transition-opacity z-[100] ${(hoverContactMenuOpen === lead.id || hoverScheduleMenuOpen === lead.id || hoverFeedbackMenuOpen === lead.id) ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                                  <button className="w-8 h-8 rounded border border-[#0D6D9E] flex items-center justify-center hover:bg-[#0D6D9E]/10 transition-colors bg-white">
                                    <Star className="w-4 h-4 text-[#0D6D9E]" strokeWidth={2} />
                                  </button>
                                  <div className="relative hover-feedback-menu-container z-30">
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation()
                                        const rect = e.currentTarget.getBoundingClientRect()
                                        setMenuPosition({ top: rect.bottom + 4, right: window.innerWidth - rect.right })
                                        setHoverFeedbackMenuOpen(hoverFeedbackMenuOpen === lead.id ? null : lead.id)
                                        setHoverContactMenuOpen(null)
                                        setHoverScheduleMenuOpen(null)
                                      }}
                                      className="w-8 h-8 rounded border border-[#0D6D9E] flex items-center justify-center hover:bg-[#0D6D9E]/10 transition-colors bg-white relative z-30"
                                    >
                                      <FileTextIcon className="w-4 h-4 text-[#0D6D9E]" strokeWidth={2} />
                                      <ChevronDown className="w-2.5 h-2.5 text-[#0D6D9E] absolute bottom-0.5 right-0.5" strokeWidth={3} />
                                    </button>
                                  </div>
                                  <div className="relative hover-contact-menu-container z-30">
                                    <button 
                                      onClick={(e) => {
                                        e.stopPropagation()
                                        const rect = e.currentTarget.getBoundingClientRect()
                                        setMenuPosition({ top: rect.bottom + 4, right: window.innerWidth - rect.right })
                                        setHoverContactMenuOpen(hoverContactMenuOpen === lead.id ? null : lead.id)
                                      }}
                                      className="w-8 h-8 rounded border border-[#0D6D9E] flex items-center justify-center hover:bg-[#0D6D9E]/10 transition-colors bg-white relative z-30"
                                    >
                                      <Mail className="w-4 h-4 text-[#0D6D9E]" strokeWidth={2} />
                                      <ChevronDown className="w-2.5 h-2.5 text-[#0D6D9E] absolute bottom-0.5 right-0.5" strokeWidth={3} />
                                    </button>
                                  </div>
                                  <div className="relative hover-schedule-menu-container z-30">
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation()
                                        const rect = e.currentTarget.getBoundingClientRect()
                                        setMenuPosition({ top: rect.bottom + 4, right: window.innerWidth - rect.right })
                                        setHoverScheduleMenuOpen(hoverScheduleMenuOpen === lead.id ? null : lead.id)
                                      }}
                                      className="w-8 h-8 rounded border border-[#0D6D9E] flex items-center justify-center hover:bg-[#0D6D9E]/10 transition-colors bg-white relative z-30"
                                    >
                                      <Calendar className="w-4 h-4 text-[#0D6D9E]" strokeWidth={2} />
                                      <Clock className="w-2.5 h-2.5 text-[#0D6D9E] absolute bottom-0.5 right-0.5" strokeWidth={2.5} />
                                      <ChevronDown className="w-2 h-2 text-[#0D6D9E] absolute bottom-0 right-0" strokeWidth={3} />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="px-6 py-4 text-left">
                            <div className="flex items-center gap-1">
                              {[1, 2, 3, 4, 5].map((index) => {
                                const fullCount = Math.floor(lead.matchScore)
                                const hasHalf = lead.matchScore % 1 !== 0
                                const isFull = index <= fullCount
                                const isHalf = hasHalf && index === fullCount + 1
                                
                                if (isFull) {
                                  return (
                                    <div
                                      key={index}
                                      className="w-3 h-3 rounded-full bg-[#0D6D9E]"
                                    />
                                  )
                                } else if (isHalf) {
                                  return (
                                    <div
                                      key={index}
                                      className="w-3 h-3 rounded-full relative bg-[#0D6D9E] overflow-hidden"
                                    >
                                      <div className="absolute inset-0 bg-gray-200 rounded-full" style={{ clipPath: 'inset(0 0 0 50%)' }} />
                                    </div>
                                  )
                                } else {
                                  return (
                                    <div
                                      key={index}
                                      className="w-3 h-3 rounded-full bg-gray-200"
                                    />
                                  )
                                }
                              })}
                            </div>
                          </TableCell>
                          <TableCell className="px-6 py-4">
                            {lead.lastApplication ? (
                              <div className="flex flex-col">
                                <span className="text-sm text-gray-900">
                                  {lead.lastApplication.date} • {lead.lastApplication.source}
                                </span>
                                <span className="text-xs text-gray-600 truncate">{lead.lastApplication.role}</span>
                              </div>
                            ) : (
                              <span className="text-sm text-gray-400">—</span>
                            )}
                          </TableCell>
                          <TableCell className="px-6 py-4">
                            {lead.lastContacted ? (
                              <div className="flex flex-col">
                                <span className="text-sm text-gray-900">{lead.lastContacted.date}</span>
                                <span className="text-xs text-gray-600">{lead.lastContacted.contactPerson}</span>
                              </div>
                            ) : (
                              <span className="text-sm text-gray-400">—</span>
                            )}
                          </TableCell>
                          <TableCell className="px-6 py-4">
                            {((feedbackSubmissions ?? {})[lead.id]?.length ?? 0) > 0 ? (
                              <Tooltip
                                side="top"
                                content={<FeedbackSubmittedTooltipContent submissions={(feedbackSubmissions ?? {})[lead.id] ?? []} />}
                              >
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.preventDefault()
                                    e.stopPropagation()
                                    setFeedbackDrawerCandidate(lead)
                                    setFeedbackDrawerOpen(true)
                                  }}
                                  className="text-sm text-[#0D6D9E] hover:text-[#0A5A7A] hover:underline cursor-pointer"
                                >
                                  {(feedbackSubmissions ?? {})[lead.id]?.length ?? 0} submitted
                                </button>
                              </Tooltip>
                            ) : lead.feedback ? (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault()
                                  e.stopPropagation()
                                  setFeedbackDrawerCandidate(lead)
                                  setFeedbackDrawerOpen(true)
                                }}
                                className="text-sm text-[#0D6D9E] hover:text-[#0A5A7A] hover:underline cursor-pointer text-left"
                              >
                                {lead.feedback}
                              </button>
                            ) : (
                              <span className="text-sm text-gray-400">—</span>
                            )}
                          </TableCell>
                          <TableCell className="px-6 py-4">
                            <span className="text-sm text-gray-400">—</span>
                          </TableCell>
                        </TableRow>
                      ))
                      )}
                    </TableBody>
                  </Table>
                </div>
                
                {/* Pagination */}
                <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    Showing {startIndex + 1} to {Math.min(endIndex, totalLeads)} of {totalLeads} candidates
                  </div>
                  <div className="flex items-center gap-2">
                    {/* Previous Button */}
                    <button
                      onClick={handlePrevious}
                      disabled={currentPage === 1}
                      className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    {/* Page Numbers */}
                    <div className="flex items-center gap-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                        if (
                          page === 1 ||
                          page === totalPages ||
                          (page >= currentPage - 1 && page <= currentPage + 1)
                        ) {
                          return (
                            <button
                              key={page}
                              onClick={() => handlePageChange(page)}
                              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                                currentPage === page
                                  ? 'bg-[#0D6D9E] text-white'
                                  : 'text-gray-700 hover:bg-gray-100'
                              }`}
                            >
                              {page}
                            </button>
                          )
                        } else if (page === currentPage - 2 || page === currentPage + 2) {
                          return <span key={page} className="px-2 text-gray-500">...</span>
                        }
                        return null
                      })}
                    </div>

                    {/* Next Button */}
                    <button
                      onClick={handleNext}
                      disabled={currentPage === totalPages}
                      className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
        </>
      )}

      {activeTab !== 'overview' && activeTab !== 'leads' && activeTab !== 'contacted' && activeTab !== 'offers' && activeTab !== 'onsiteInterviewOffer' && (
        <div className="text-center py-12">
          <p className="text-gray-600">Content for {activeTab} tab</p>
        </div>
      )}

      <ScheduleAMeetingDrawer
        open={schedulingDrawerOpen}
        onOpenChange={setSchedulingDrawerOpen}
        title="Schedule a meeting"
        subtitle={
          schedulingDrawerLeadIds.length > 1
            ? (() => {
                const names = schedulingDrawerLeadIds
                  .map((id) => leadsState.find((l) => l.id === id)?.name)
                  .filter((n): n is string => Boolean(n))
                const visibleNames = names.slice(0, 2).join(', ')
                const overflowCount = names.length - 2
                return (
                  <>
                    <span className="truncate min-w-0">{visibleNames}</span>
                    {overflowCount > 0 && (
                      <span className="flex-shrink-0 whitespace-nowrap">
                        {' '}
                        + {overflowCount} more
                      </span>
                    )}
                  </>
                )
              })()
            : schedulingDrawerCandidateName
              ? `With ${schedulingDrawerCandidateName}`
              : undefined
        }
        onSubmit={() => {
          // Capture lead ids so update isn't affected by state batching
          const leadIds = [...schedulingDrawerLeadIds]
          // Move scheduled candidate(s) to HM Screen (Qualified) so they appear in HM Screen tab
          if (leadIds.length > 0) {
            setLeadsState((prev) =>
              prev.map((l) =>
                leadIds.includes(l.id)
                  ? { ...l, status: 'Qualified' as const }
                  : l
              )
            )
            setSelectedLeads((prev) => {
              const next = new Set(prev)
              leadIds.forEach((id) => next.delete(id))
              return next
            })
          }
          setSchedulingDrawerLeadIds([])
        }}
      />
      <FeedbackDrawer
        open={feedbackDrawerOpen}
        onOpenChange={(open) => {
          setFeedbackDrawerOpen(open)
          if (!open) setFeedbackDrawerCandidate(null)
        }}
        candidate={feedbackDrawerCandidate}
        feedbackCount={feedbackDrawerCandidate ? (feedbackSubmissions?.[feedbackDrawerCandidate.id]?.length ?? 0) : 0}
        feedbackSubmissions={feedbackDrawerCandidate ? (feedbackSubmissions?.[feedbackDrawerCandidate.id] ?? []) : []}
        onOpenFullFeedback={(lead) => {
          setFeedbackDrawerOpen(false)
          setFeedbackDrawerCandidate(null)
          onProvideFeedbackClick?.(lead)
        }}
      />
      <RequestToScheduleDrawer
        open={requestToScheduleDrawerOpen}
        onOpenChange={setRequestToScheduleDrawerOpen}
        title="Request to schedule"
        subtitle={
          schedulingDrawerLeadIds.length > 1
            ? (() => {
                const names = schedulingDrawerLeadIds
                  .map((id) => leadsState.find((l) => l.id === id)?.name)
                  .filter((n): n is string => Boolean(n))
                const visibleNames = names.slice(0, 2).join(', ')
                const overflowCount = names.length - 2
                return (
                  <>
                    <span className="truncate min-w-0">{visibleNames}</span>
                    {overflowCount > 0 && (
                      <span className="flex-shrink-0 whitespace-nowrap">
                        {' '}
                        + {overflowCount} more
                      </span>
                    )}
                  </>
                )
              })()
            : schedulingDrawerCandidateName
              ? `With ${schedulingDrawerCandidateName}`
              : undefined
        }
        onSubmit={(data) => {
          console.log('Request to schedule:', data)
          const leadIds = [...schedulingDrawerLeadIds]
          if (leadIds.length > 0) {
            setLeadsState((prev) =>
              prev.map((l) =>
                leadIds.includes(l.id)
                  ? { ...l, status: 'RecruiterScreen' as const }
                  : l
              )
            )
            setSelectedLeads((prev) => {
              const next = new Set(prev)
              leadIds.forEach((id) => next.delete(id))
              return next
            })
          }
          setSchedulingDrawerLeadIds([])
        }}
      />
      </div>
    </>
  )
}

export default PositionPipelinePage
