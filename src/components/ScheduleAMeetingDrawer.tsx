import * as React from 'react'
import { Plus, ChevronDown, ChevronUp, MapPin, Globe, Bell, Eye, Trash2, Calendar, Clock, ArrowRight } from 'lucide-react'
import AirLogo from '../assets/logos/AIR-logo.svg'
import { cn } from '@/lib/utils'
import Drawer from './Drawer'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Button } from './ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select'
import { Snackbar } from './ui/snackbar'
import { Card, CardContent } from './ui/card'
import { Switch } from './ui/switch'

export interface ScheduleAMeetingDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit?: (data: ScheduleAMeetingFormData) => void
  title?: string
  subtitle?: React.ReactNode
  className?: string
}

export interface InterviewCardData {
  id: string
  name: string
  duration: string
  interviewerId: string
  interviewerName: string
  conferencing: string
  showMore: boolean
  location: string
  feedbackForm: string
  /** 'select' = Select a time, 'candidate' = Let candidate select */
  schedulePreference?: 'select' | 'candidate'
  selectedDate?: string
  startTime?: string
  endTime?: string
  companionAgentEnabled?: boolean
}

export interface ScheduleAMeetingFormData {
  coordinator: string
  templateId: string
  schedulingNote: string
  interviews: InterviewCardData[]
  timezone: string
  reminders: string
  hidePositionDetails: boolean
  hideInterviewerNames: boolean
}

const DURATION_OPTIONS = [
  { value: '30', label: '30 min' },
  { value: '45', label: '45 min' },
  { value: '60', label: '1 hour' },
  { value: '90', label: '1.5 hours' },
  { value: '120', label: '2 hours' },
]

const TEMPLATE_OPTIONS = [
  { value: 'phone-screen', label: 'Phone screen' },
  { value: 'video-interview', label: 'Video interview' },
  { value: 'onsite-loop', label: 'On-site loop' },
  { value: 'technical', label: 'Technical interview' },
]

const CONFERENCING_OPTIONS = [
  { value: 'none', label: 'None' },
  { value: 'teams', label: 'Microsoft Teams' },
  { value: 'zoom', label: 'Zoom' },
  { value: 'meet', label: 'Google Meet' },
]

const INTERVIEWER_OPTIONS = [
  { id: '1', name: 'Sarah Chen', email: 'sarah.chen@company.com' },
  { id: '2', name: 'Mike Johnson', email: 'mike.johnson@company.com' },
  { id: '3', name: 'Emily Davis', email: 'emily.davis@company.com' },
  { id: '4', name: 'James Wilson', email: 'james.wilson@company.com' },
]

const TIMEZONE_OPTIONS = [
  { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
  { value: 'America/Denver', label: 'Mountain Time (MT)' },
  { value: 'America/Chicago', label: 'Central Time (CT)' },
  { value: 'America/New_York', label: 'Eastern Time (ET)' },
  { value: 'UTC', label: 'UTC' },
]

const REMINDER_OPTIONS = [
  { value: 'none', label: 'None' },
  { value: '15m', label: '15 minutes before' },
  { value: '1h', label: '1 hour before' },
  { value: '1d', label: '1 day before' },
]

function createEmptyInterview(id: string): InterviewCardData {
  return {
    id,
    name: '',
    duration: '60',
    interviewerId: '',
    interviewerName: '',
    conferencing: 'none',
    showMore: false,
    location: '',
    feedbackForm: '',
    schedulePreference: 'select',
    companionAgentEnabled: true,
  }
}

/** Format timezone for display: (GMT±HH:MM) Zone (ABBR), e.g. (GMT-05:00) America/New_York (EST) */
function getTimezoneDisplay(tz: string): string {
  try {
    const date = new Date()
    const offsetParts = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'longOffset' }).formatToParts(date)
    const shortParts = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'short' }).formatToParts(date)
    const offset = offsetParts.find((p) => p.type === 'timeZoneName')?.value ?? 'GMT'
    const abbr = shortParts.find((p) => p.type === 'timeZoneName')?.value ?? ''
    return abbr ? `(${offset}) ${tz} (${abbr})` : `(${offset}) ${tz}`
  } catch {
    return tz
  }
}

const ScheduleAMeetingDrawer = ({
  open,
  onOpenChange,
  onSubmit,
  title = 'Schedule a meeting',
  subtitle,
  className,
}: ScheduleAMeetingDrawerProps) => {
  const [templateId, setTemplateId] = React.useState('')
  const [schedulingNote, setSchedulingNote] = React.useState('')
  const [showSchedulingNote, setShowSchedulingNote] = React.useState(false)
  const [interviews, setInterviews] = React.useState<InterviewCardData[]>([
    createEmptyInterview('1'),
  ])
  const [timezone, setTimezone] = React.useState('America/Los_Angeles')
  const [reminders, setReminders] = React.useState('15m')
  const [hidePositionDetails, setHidePositionDetails] = React.useState(false)
  const [hideInterviewerNames, setHideInterviewerNames] = React.useState(false)
  const [optionsOpen, setOptionsOpen] = React.useState<'timezone' | 'reminders' | 'visibility' | null>(null)
  const [showToast, setShowToast] = React.useState(false)

  React.useEffect(() => {
    if (!open) setOptionsOpen(null)
  }, [open])

  const handleClose = () => {
    onOpenChange(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit?.({
      coordinator: '',
      templateId,
      schedulingNote,
      interviews,
      timezone,
      reminders,
      hidePositionDetails,
      hideInterviewerNames,
    })
    handleClose()
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  const updateInterview = (id: string, updates: Partial<InterviewCardData>) => {
    setInterviews((prev) =>
      prev.map((i) => (i.id === id ? { ...i, ...updates } : i))
    )
  }

  const addInterview = () => {
    setInterviews((prev) => [
      ...prev,
      createEmptyInterview(String(prev.length + 1)),
    ])
  }

  const removeInterview = (id: string) => {
    if (interviews.length <= 1) return
    setInterviews((prev) => prev.filter((i) => i.id !== id))
  }

  return (
    <>
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      subtitle={subtitle}
      maxWidth="half"
      className={className}
      footer={
        <div className="w-full flex gap-2 justify-end">
          <Button type="button" variant="secondary" onClick={handleClose}>
            Save as template
          </Button>
          <Button type="button" variant="secondary">
            Hold interviewer time
          </Button>
          <Button type="submit" form="schedule-meeting-drawer-form" variant="primary">
            Schedule meeting
          </Button>
        </div>
      }
    >
      <form id="schedule-meeting-drawer-form" onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto py-4 space-y-6">
            {/* Template select */}
            <div className="space-y-2">
              <Label htmlFor="schedule-template">Template</Label>
              <Select value={templateId} onValueChange={setTemplateId}>
                <SelectTrigger id="schedule-template">
                  <SelectValue placeholder="Select template" />
                </SelectTrigger>
                <SelectContent>
                  {TEMPLATE_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Scheduling note */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label>Scheduling note</Label>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setShowSchedulingNote(true)}
                  className="text-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Scheduling note
                </Button>
              </div>
              {(showSchedulingNote || schedulingNote) && (
                <textarea
                  value={schedulingNote}
                  onChange={(e) => setSchedulingNote(e.target.value)}
                  rows={3}
                  className="flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 resize-none"
                  placeholder="Add a note for the coordinator..."
                />
              )}
            </div>

            {/* Interviews section */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <Label className="text-base">Interviews</Label>
                  <p className="text-xs text-gray-500 mt-0.5">{getTimezoneDisplay(timezone)}</p>
                </div>
                <div className="flex items-center gap-1">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setOptionsOpen(optionsOpen === 'timezone' ? null : 'timezone')}
                      className={cn(
                        'p-2 rounded-md border transition-colors',
                        optionsOpen === 'timezone'
                          ? 'bg-gray-100 border-gray-300 text-gray-900'
                          : 'border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      )}
                      title="Timezone"
                      aria-label="Timezone"
                    >
                      <Globe className="w-4 h-4" />
                    </button>
                    {optionsOpen === 'timezone' && (
                      <div className="absolute right-0 top-full mt-1 z-20 w-48 p-2 bg-white border border-gray-200 rounded-md shadow-lg">
                        <Label className="text-xs text-gray-600 mb-1.5 block">Timezone</Label>
                        <Select value={timezone} onValueChange={(v) => { setTimezone(v); setOptionsOpen(null) }}>
                          <SelectTrigger className="h-8 text-sm">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {TIMEZONE_OPTIONS.map((opt) => (
                              <SelectItem key={opt.value} value={opt.value}>
                                {opt.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </div>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setOptionsOpen(optionsOpen === 'reminders' ? null : 'reminders')}
                      className={cn(
                        'p-2 rounded-md border transition-colors',
                        optionsOpen === 'reminders'
                          ? 'bg-gray-100 border-gray-300 text-gray-900'
                          : 'border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      )}
                      title="Reminders"
                      aria-label="Reminders"
                    >
                      <Bell className="w-4 h-4" />
                    </button>
                    {optionsOpen === 'reminders' && (
                      <div className="absolute right-0 top-full mt-1 z-20 w-48 p-2 bg-white border border-gray-200 rounded-md shadow-lg">
                        <Label className="text-xs text-gray-600 mb-1.5 block">Reminders</Label>
                        <Select value={reminders} onValueChange={(v) => { setReminders(v); setOptionsOpen(null) }}>
                          <SelectTrigger className="h-8 text-sm">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {REMINDER_OPTIONS.map((opt) => (
                              <SelectItem key={opt.value} value={opt.value}>
                                {opt.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </div>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setOptionsOpen(optionsOpen === 'visibility' ? null : 'visibility')}
                      className={cn(
                        'p-2 rounded-md border transition-colors',
                        optionsOpen === 'visibility'
                          ? 'bg-gray-100 border-gray-300 text-gray-900'
                          : 'border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      )}
                      title="Visibility"
                      aria-label="Visibility"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    {optionsOpen === 'visibility' && (
                      <div className="absolute right-0 top-full mt-1 z-20 w-72 p-3 bg-white border border-gray-200 rounded-md shadow-lg">
                        <Label className="text-xs font-medium text-gray-700 mb-3 block">Visibility</Label>
                        <div className="space-y-3">
                          <label className="flex items-start gap-3 cursor-pointer group">
                            <input
                              type="checkbox"
                              checked={hidePositionDetails}
                              onChange={(e) => setHidePositionDetails(e.target.checked)}
                              className="mt-0.5 h-4 w-4 rounded border-gray-300 text-[var(--primary)] focus:ring-[var(--primary)]"
                            />
                            <span className="text-sm text-gray-700 group-hover:text-gray-900">
                              Hide position details from all candidate communications
                            </span>
                          </label>
                          <label className="flex items-start gap-3 cursor-pointer group">
                            <input
                              type="checkbox"
                              checked={hideInterviewerNames}
                              onChange={(e) => setHideInterviewerNames(e.target.checked)}
                              className="mt-0.5 h-4 w-4 rounded border-gray-300 text-[var(--primary)] focus:ring-[var(--primary)]"
                            />
                            <span className="text-sm text-gray-700 group-hover:text-gray-900">
                              Hide interviewer names from all candidate communications
                            </span>
                          </label>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {interviews.map((interview) => (
                  <ScheduleMeetingInterviewCard
                    key={interview.id}
                    interview={interview}
                    onUpdate={(updates) => updateInterview(interview.id, updates)}
                    onRemove={() => removeInterview(interview.id)}
                    canRemove={interviews.length > 1}
                  />
                ))}
              </div>

              <Button
                type="button"
                variant="secondary"
                onClick={addInterview}
                className="w-full"
              >
                <Plus className="w-4 h-4" />
                Add another interview
              </Button>
            </div>
        </div>
      </form>
    </Drawer>
    <Snackbar message="Meeting scheduled" open={showToast} onClose={() => setShowToast(false)} />
    </>
  )
}

interface ScheduleMeetingInterviewCardProps {
  interview: InterviewCardData
  onUpdate: (updates: Partial<InterviewCardData>) => void
  onRemove: () => void
  canRemove: boolean
}

function ScheduleMeetingInterviewCard({ interview, onUpdate, onRemove, canRemove }: ScheduleMeetingInterviewCardProps) {
  const [interviewerSearch, setInterviewerSearch] = React.useState('')
  const [interviewerSelectOpen, setInterviewerSelectOpen] = React.useState(false)

  const filteredInterviewers = INTERVIEWER_OPTIONS.filter(
    (i) =>
      i.name.toLowerCase().includes(interviewerSearch.toLowerCase()) ||
      i.email.toLowerCase().includes(interviewerSearch.toLowerCase())
  )

  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50/50 space-y-3 relative">
      <div className="flex gap-3 items-end">
        <div className="grid grid-cols-[1fr_auto] gap-3 items-end flex-1 min-w-0">
          <div className="space-y-1.5 min-w-0">
            <Label className="text-xs">Name</Label>
            <Input
              value={interview.name}
              onChange={(e) => onUpdate({ name: e.target.value })}
              placeholder="Interview name"
              className="h-9 text-sm"
            />
          </div>
          <div className="space-y-1.5 w-24 shrink-0">
            <Label className="text-xs">Duration</Label>
            <Select value={interview.duration} onValueChange={(v) => onUpdate({ duration: v })}>
              <SelectTrigger className="h-9 text-sm w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DURATION_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        {canRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="p-2 rounded-md text-gray-500 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0"
            title="Delete interview"
            aria-label="Delete interview"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="space-y-1.5">
        <Label className="text-xs">Interviewer</Label>
        <div className="relative">
          <Input
            value={interviewerSearch || interview.interviewerName}
            onChange={(e) => {
              setInterviewerSearch(e.target.value)
              setInterviewerSelectOpen(true)
            }}
            onFocus={() => setInterviewerSelectOpen(true)}
            placeholder="Search interviewer..."
            className="h-9 text-sm pr-8"
          />
          <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          {interviewerSelectOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setInterviewerSelectOpen(false)}
                aria-hidden
              />
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-20 max-h-48 overflow-y-auto">
                {filteredInterviewers.map((inv) => (
                  <button
                    key={inv.id}
                    type="button"
                    onClick={() => {
                      onUpdate({ interviewerId: inv.id, interviewerName: inv.name })
                      setInterviewerSearch('')
                      setInterviewerSelectOpen(false)
                    }}
                    className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex flex-col"
                  >
                    <span className="font-medium text-gray-900">{inv.name}</span>
                    <span className="text-xs text-gray-500">{inv.email}</span>
                  </button>
                ))}
                {filteredInterviewers.length === 0 && (
                  <div className="px-3 py-2 text-sm text-gray-500">No matches</div>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Scheduling preference and time selection */}
      <div className="space-y-5 pt-6 mt-4 border-t border-gray-200">
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name={`schedule-pref-${interview.id}`}
              checked={(interview.schedulePreference ?? 'select') === 'select'}
              onChange={() => onUpdate({ schedulePreference: 'select' })}
              className="h-4 w-4 border-gray-300 text-[#0D6D9E] focus:ring-[#0D6D9E]"
            />
            <span className="text-sm font-medium text-gray-900">Select a time</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name={`schedule-pref-${interview.id}`}
              checked={(interview.schedulePreference ?? 'select') === 'candidate'}
              onChange={() => onUpdate({ schedulePreference: 'candidate' })}
              className="h-4 w-4 border-gray-300 text-[#0D6D9E] focus:ring-[#0D6D9E]"
            />
            <span className="text-sm font-medium text-gray-900">Let candidate select</span>
          </label>
        </div>
        <div className="flex flex-wrap items-end gap-3">
          <div className="relative flex-1 min-w-[120px]">
            <Label className="text-xs text-gray-600 block mb-1.5">Select Date</Label>
            <Input
              type="date"
              value={interview.selectedDate ?? ''}
              onChange={(e) => onUpdate({ selectedDate: e.target.value })}
              className="h-9 text-sm pr-9"
            />
            <Calendar className="absolute right-2.5 top-8 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
          <div className="w-px h-9 bg-gray-200 shrink-0" />
          <div className="flex items-end gap-2">
            <div className="space-y-1.5 min-w-[100px]">
              <Label className="text-xs text-gray-600 block mb-1.5">Select Time</Label>
              <Input
                type="time"
                value={interview.startTime ?? ''}
                onChange={(e) => onUpdate({ startTime: e.target.value })}
                className="h-9 text-sm"
              />
            </div>
            <ArrowRight className="w-4 h-4 text-gray-400 shrink-0 mb-2.5" />
            <div className="space-y-1.5 min-w-[100px]">
              <Label className="text-xs text-gray-600 block mb-1.5">Select Time</Label>
              <div className="relative">
                <Input
                  type="time"
                  value={interview.endTime ?? ''}
                  onChange={(e) => onUpdate({ endTime: e.target.value })}
                  className="h-9 text-sm pr-9"
                />
                <Clock className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-start gap-3">
          {[
            { date: '30 Jan, Fri', range: '8:00 AM - 8:30 AM' },
            { date: '30 Jan, Fri', range: '8:30 AM - 9:00 AM' },
            { date: '30 Jan, Fri', range: '9:00 AM - 9:30 AM' },
            { date: '30 Jan, Fri', range: '9:30 AM - 10:00 AM' },
            { date: '30 Jan, Fri', range: '10:00 AM - 10:30 AM' },
          ].map((slot, i) => (
            <button
              key={i}
              type="button"
              className="px-4 py-2.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 hover:border-[#0D6D9E] text-left transition-colors min-w-[140px]"
            >
              <span className="block text-xs text-gray-500">{slot.date}</span>
              <span className="block text-sm font-medium text-gray-900 mt-0.5">{slot.range}</span>
            </button>
          ))}
          <button
            type="button"
            className="text-xs text-[#0D6D9E] hover:underline font-medium self-center mt-1"
          >
            Show more suggestions
          </button>
        </div>
        <Card className="overflow-hidden border-0 bg-gradient-to-br from-blue-50/80 via-indigo-50/60 to-purple-50/80 shadow-sm">
          <CardContent className="p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-white/80 flex items-center justify-center shrink-0 overflow-hidden">
                <img src={AirLogo} alt="AIR" className="h-5 w-5 object-contain" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-900">Interview Companion Agent</p>
                <p className="text-xs text-gray-600 mt-1">
                  Joins to assist interviewers by capturing notes and auto-filling feedback
                </p>
              </div>
            </div>
            <Switch
              checked={interview.companionAgentEnabled ?? true}
              onCheckedChange={(checked) => onUpdate({ companionAgentEnabled: checked })}
              className="shrink-0"
            />
          </CardContent>
        </Card>
      </div>

      <div className="space-y-1.5">
        <Label className="text-xs">Add conferencing</Label>
        <Select value={interview.conferencing} onValueChange={(v) => onUpdate({ conferencing: v })}>
          <SelectTrigger className="h-9 text-sm">
            <SelectValue placeholder="Conferencing" />
          </SelectTrigger>
          <SelectContent>
            {CONFERENCING_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <button
          type="button"
          onClick={() => onUpdate({ showMore: !interview.showMore })}
          className="flex items-center gap-1.5 text-sm text-[#0D6D9E] hover:underline"
        >
          {interview.showMore ? (
            <ChevronUp className="w-4 h-4 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 shrink-0" />
          )}
          {interview.showMore ? 'Hide location and feedback' : 'Add location and feedback'}
        </button>
        {interview.showMore && (
          <div className="mt-3 pt-3 border-t border-gray-200 space-y-3">
            <div className="space-y-1.5">
              <Label className="text-xs flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                Location
              </Label>
              <Input
                value={interview.location}
                onChange={(e) => onUpdate({ location: e.target.value })}
                placeholder="Address or room"
                className="h-9 text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Feedback form</Label>
              <textarea
                value={interview.feedbackForm}
                onChange={(e) => onUpdate({ feedbackForm: e.target.value })}
                rows={2}
                className="flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 resize-none"
                placeholder="Link or description for feedback form..."
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ScheduleAMeetingDrawer
