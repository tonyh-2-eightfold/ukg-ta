import * as React from 'react'
import { ExternalLink, ChevronLeft, ChevronRight, ThumbsUp, Sparkles, Download, Pencil } from 'lucide-react'
import Drawer from './Drawer'
import { Button } from './ui/button'
import type { Lead } from '../data/leads'
import type { FeedbackSubmissionDetails } from './ProvideFeedbackPage'

const AVATAR_COLORS = [
  '#0D6D9E', '#8B4513', '#40B09A', '#9333EA', '#DC2626', '#F59E0B', '#059669',
  '#7C3AED', '#EA580C', '#0891B2', '#BE185D', '#0F766E', '#B91C1C', '#92400E',
]

function getAvatarColor(lead: { id: string; avatarColorIndex?: number }): string {
  if (lead.avatarColorIndex != null) {
    return AVATAR_COLORS[lead.avatarColorIndex % AVATAR_COLORS.length]
  }
  const idNum = parseInt(lead.id, 10) || lead.id.charCodeAt(0)
  return AVATAR_COLORS[idNum % AVATAR_COLORS.length]
}

export interface FeedbackDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Candidate to show feedback for. Title will be "Feedback for {candidate.name}". */
  candidate: Lead | null
  /** Number of feedback submissions for the green pill. Default 0. */
  feedbackCount?: number
  /** When provided with currentCandidateIndex, enables prev/next navigation (e.g. "1 of 2 candidates"). */
  candidates?: Lead[]
  currentCandidateIndex?: number
  onNavigate?: (index: number) => void
  /** List of feedback submissions for this candidate (for "Other Feedbacks" cards). */
  feedbackSubmissions?: FeedbackSubmissionDetails[]
  /** Optional: when provided, drawer shows a button to open the full feedback page. */
  onOpenFullFeedback?: (candidate: Lead) => void
  children?: React.ReactNode
  className?: string
}

const FeedbackDrawer = ({
  open,
  onOpenChange,
  candidate,
  candidates,
  currentCandidateIndex = 0,
  onNavigate,
  feedbackSubmissions = [],
  onOpenFullFeedback,
  children,
  className,
}: FeedbackDrawerProps) => {
  const title = `Feedback for ${candidate?.name ?? 'Candidate'}`
  const totalCandidates = candidates?.length ?? 1
  const canPrev = totalCandidates > 1 && currentCandidateIndex > 0
  const canNext = totalCandidates > 1 && currentCandidateIndex < totalCandidates - 1

  const candidateCard = candidate ? (
    <div className="rounded-lg bg-gray-100 border border-gray-200 overflow-hidden mb-6">
      {/* Top: avatar, name, link, role/company | nav */}
      <div className="p-4 flex items-start justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0 flex-1">
          <div
            className="h-12 w-12 shrink-0 rounded-full flex items-center justify-center text-white font-semibold text-base"
            style={{ backgroundColor: getAvatarColor(candidate) }}
          >
            {candidate.initial}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="text-base font-semibold text-gray-900 truncate">{candidate.name}</span>
              <button
                type="button"
                className="shrink-0 p-0.5 rounded text-gray-500 hover:text-[#0D6D9E] hover:bg-gray-200/50 transition-colors"
                aria-label="Open candidate profile"
              >
                <ExternalLink className="w-4 h-4" strokeWidth={2} />
              </button>
            </div>
            <p className="text-sm text-gray-600 mt-0.5 truncate">
              {[candidate.positionTitle, candidate.company].filter(Boolean).join(', ') || '—'}
            </p>
          </div>
        </div>
        {totalCandidates > 1 && (
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate?.(currentCandidateIndex - 1)}
              disabled={!canPrev}
              className="p-2 rounded-md text-gray-600 hover:bg-gray-200/70 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              aria-label="Previous candidate"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={2} />
            </button>
            <span className="text-sm text-gray-700 min-w-[4rem] text-center">
              {currentCandidateIndex + 1} of {totalCandidates} candidates
            </span>
            <button
              type="button"
              onClick={() => onNavigate?.(currentCandidateIndex + 1)}
              disabled={!canNext}
              className="p-2 rounded-md text-gray-600 hover:bg-gray-200/70 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              aria-label="Next candidate"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={2} />
            </button>
          </div>
        )}
      </div>
      {/* Divider */}
      <div className="h-px bg-gray-200" />
      {/* Feedback summary row */}
      <div className="px-4 py-3 flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-900">Feedback summary</span>
          <span className="inline-flex items-center justify-center rounded-full bg-green-500 text-white w-6 h-6">
            <ThumbsUp className="w-3.5 h-3.5" strokeWidth={2} fill="currentColor" />
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            size="default"
            className="gap-1.5"
          >
            <Sparkles className="w-4 h-4" strokeWidth={2} />
            Summarize
          </Button>
          <button
            type="button"
            className="h-9 w-9 rounded-full border-2 border-[#0D6D9E]/40 text-[#0D6D9E] flex items-center justify-center hover:bg-[#0D6D9E]/10 transition-colors"
            aria-label="Download feedback"
          >
            <Download className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  ) : null

  const otherFeedbacksSection = candidate ? (
    <div className="mt-8">
      <h3 className="text-base font-semibold text-gray-900 mb-3">Other Feedbacks</h3>
      <div className="space-y-3">
        {feedbackSubmissions.length > 0
          ? feedbackSubmissions.map((sub, i) => (
              <div
                key={i}
                className="rounded-lg border border-gray-200 bg-white p-4 flex items-center gap-4 shadow-sm"
              >
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <img
                    src="https://i.pravatar.cc/150?img=47"
                    alt="Sarah Chen"
                    className="h-9 w-9 rounded-full object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-900">Sarah Chen</p>
                    <p className="text-xs text-gray-600">Talent recruiter</p>
                  </div>
                </div>
                <div className="flex flex-col text-sm text-gray-900 min-w-0">
                  <span>Quick Feedback</span>
                  <span className="text-gray-600">{sub.date}</span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-green-100 px-2.5 py-1 text-xs font-medium text-green-800">
                    <ThumbsUp className="w-3.5 h-3.5 text-green-600" strokeWidth={2} fill="currentColor" />
                    Submitted
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenFullFeedback?.(candidate)}
                    className="p-2 rounded-md text-[#0D6D9E] hover:bg-[#0D6D9E]/10 transition-colors"
                    aria-label="Edit feedback"
                  >
                    <Pencil className="w-4 h-4" strokeWidth={2} />
                  </button>
                  <button
                    type="button"
                    className="p-1 rounded text-gray-400 hover:bg-gray-200/70 hover:text-gray-600 transition-colors"
                    aria-label="View feedback"
                  >
                    <ChevronRight className="w-5 h-5" strokeWidth={2} />
                  </button>
                </div>
              </div>
            ))
          : (
            <div className="rounded-lg border border-gray-200 bg-white p-4 flex items-center gap-4 shadow-sm">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <img
                  src="https://i.pravatar.cc/150?img=47"
                  alt="Sarah Chen"
                  className="h-9 w-9 rounded-full object-cover shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-900">Sarah Chen</p>
                  <p className="text-xs text-gray-600">Talent recruiter</p>
                </div>
              </div>
              <div className="flex flex-col text-sm text-gray-900 min-w-0">
                <span>Quick Feedback</span>
                <span className="text-gray-600">Jan 29, 2026</span>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-green-100 px-2.5 py-1 text-xs font-medium text-green-800">
                  <ThumbsUp className="w-3.5 h-3.5 text-green-600" strokeWidth={2} fill="currentColor" />
                  Submitted
                </span>
                <button
                  type="button"
                  onClick={() => onOpenFullFeedback?.(candidate)}
                  className="p-2 rounded-md text-[#0D6D9E] hover:bg-[#0D6D9E]/10 transition-colors"
                  aria-label="Edit feedback"
                >
                  <Pencil className="w-4 h-4" strokeWidth={2} />
                </button>
                <button
                  type="button"
                  className="p-1 rounded text-gray-400 hover:bg-gray-200/70 hover:text-gray-600 transition-colors"
                  aria-label="View feedback"
                >
                  <ChevronRight className="w-5 h-5" strokeWidth={2} />
                </button>
              </div>
            </div>
          )}
      </div>
    </div>
  ) : null

  const restContent = children ?? null

  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      maxWidth="half"
      className={className}
    >
      <div>
        {candidateCard}
        {restContent}
        {otherFeedbacksSection}
      </div>
    </Drawer>
  )
}

export default FeedbackDrawer
