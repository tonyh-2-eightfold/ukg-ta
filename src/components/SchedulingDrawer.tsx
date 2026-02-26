import * as React from 'react'
import Drawer from './Drawer'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Button } from './ui/button'
import { Snackbar } from './ui/snackbar'
import { cn } from '@/lib/utils'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select'

export interface SchedulingDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit?: (data: SchedulingFormData) => void
  title?: string
  /** Subtitle or custom header line (e.g. list of names with "+ x more"). */
  subtitle?: React.ReactNode
  className?: string
}

export interface SchedulingFormData {
  date: string
  time: string
  duration: string
  meetingType: string
  notes: string
}

const DURATION_OPTIONS = [
  { value: '30', label: '30 minutes' },
  { value: '45', label: '45 minutes' },
  { value: '60', label: '1 hour' },
  { value: '90', label: '1.5 hours' },
  { value: '120', label: '2 hours' },
]

const MEETING_TYPE_OPTIONS = [
  { value: 'phone', label: 'Phone' },
  { value: 'video', label: 'Video call' },
  { value: 'onsite', label: 'On-site' },
]

const SchedulingDrawer = ({
  open,
  onOpenChange,
  onSubmit,
  title = 'Schedule',
  subtitle,
  className,
}: SchedulingDrawerProps) => {
  const [date, setDate] = React.useState('')
  const [time, setTime] = React.useState('')
  const [duration, setDuration] = React.useState('60')
  const [meetingType, setMeetingType] = React.useState('video')
  const [notes, setNotes] = React.useState('')
  const [showToast, setShowToast] = React.useState(false)

  const handleClose = () => {
    onOpenChange(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit?.({
      date,
      time,
      duration,
      meetingType,
      notes,
    })
    handleClose()
    setDate('')
    setTime('')
    setNotes('')
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  return (
    <>
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      subtitle={subtitle}
      maxWidth="md"
      className={className}
      footer={
        <>
          <div className="w-full flex gap-2 justify-end">
            <Button type="button" variant="secondary" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" form="scheduling-drawer-form" variant="primary">
              Schedule
            </Button>
          </div>
        </>
      }
    >
      <form id="scheduling-drawer-form" onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto py-4">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="schedule-date">Date</Label>
                <Input
                  id="schedule-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="schedule-time">Time</Label>
                <Input
                  id="schedule-time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="schedule-duration">Duration</Label>
              <Select value={duration} onValueChange={setDuration}>
                <SelectTrigger id="schedule-duration">
                  <SelectValue placeholder="Select duration" />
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
            <div className="space-y-2">
              <Label htmlFor="schedule-type">Meeting type</Label>
              <Select value={meetingType} onValueChange={setMeetingType}>
                <SelectTrigger id="schedule-type">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {MEETING_TYPE_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="schedule-notes">Notes</Label>
              <textarea
                id="schedule-notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                className={cn(
                  'flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2',
                  'disabled:cursor-not-allowed disabled:opacity-50 resize-none'
                )}
                placeholder="Add notes or agenda..."
              />
            </div>
          </div>
        </div>
      </form>
    </Drawer>
    <Snackbar message="Meeting scheduled" open={showToast} onClose={() => setShowToast(false)} />
    </>
  )
}

export default SchedulingDrawer
