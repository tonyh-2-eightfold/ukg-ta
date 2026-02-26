import { useState, useEffect } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import type React from 'react'
import { Plus, Trash2 } from 'lucide-react'
import TopNavigation from './components/TopNavigation'
import Header from './components/Header'
import Tabs from './components/Tabs'
import StatusBar from './components/StatusBar'
import PositionList from './components/PositionList'
import MyPositionsPage from './components/MyPositionsPage'
import CreatePositionPage from './components/CreatePositionPage'
import CreateOfferPage from './components/CreateOfferPage'
import OfferFormPage from './components/OfferFormPage'
import CreateFromScratchPage from './components/CreateFromScratchPage'
import RequisitionFormPage from './components/RequisitionFormPage'
import RequestApprovalPage from './components/RequestApprovalPage'
import ReviewAndSendPage from './components/ReviewAndSendPage'
import OfferReviewAndSendPage from './components/OfferReviewAndSendPage'
import PositionPipelinePage from './components/PositionPipelinePage'
import PipelineTabs from './components/PipelineTabs'
import CalibrationPage from './components/CalibrationPage'
import ProvideFeedbackPage, { type FeedbackSubmissionDetails } from './components/ProvideFeedbackPage'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Button } from './components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './components/ui/dialog'
import { Button as ShadcnButton } from './components/ui/button'
import { Snackbar } from './components/ui/snackbar'
import { positions as initialPositions, type Position } from './data/positions'
import type { Lead } from './data/leads'

function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const params = useParams()
  const [positions, setPositions] = useState<Position[]>(initialPositions)
  const [activeTab, setActiveTab] = useState('overview')
  const [showCreatePosition, setShowCreatePosition] = useState(false)
  const [createMethod, setCreateMethod] = useState<string | null>(null)
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null)
  const [selectedTemplateTitle, setSelectedTemplateTitle] = useState<string | null>(null)
  const [headerStepper, setHeaderStepper] = useState<React.ReactNode>(null)
  const [showRequestApproval, setShowRequestApproval] = useState<boolean>(false)
  const [showReviewAndSend, setShowReviewAndSend] = useState<boolean>(false)
  const [showPositionPipeline, setShowPositionPipeline] = useState<boolean>(false)
  const [selectedPositionId, setSelectedPositionId] = useState<string | null>(null)
  const [pipelineActiveTab, setPipelineActiveTab] = useState<string>('overview')

  // Pipeline from URL: useParams when route is /positions/:positionId, else fallback to pathname
  const pathname = location.pathname
  const pipelinePositionIdFromUrl = params.positionId ?? (pathname.startsWith('/positions/') ? pathname.slice('/positions/'.length).split('/')[0] : null) ?? null
  const positionFromUrl = pipelinePositionIdFromUrl
    ? positions.find((p) => String(p.id) === String(pipelinePositionIdFromUrl))
    : null
  const showPipelineFromUrl = !!positionFromUrl

  // Redirect invalid /positions/:id to home
  useEffect(() => {
    if (pipelinePositionIdFromUrl && !positionFromUrl) {
      navigate('/', { replace: true })
    }
  }, [pipelinePositionIdFromUrl, positionFromUrl, navigate])

  const [pipelineCounts, setPipelineCounts] = useState<{
    leads: number
    contacted: number
    employees: number
    applicants: number
    recruiterScreen: number
    hmScreen: number
    onsiteInterviewOffer: number
    hired: number
  } | null>(null)
  const [requisitionFormData, setRequisitionFormData] = useState<{
    title: string
    location: string
    jobCode?: string
    requisitionType?: string
    employmentType?: string
    numberOfOpenings?: string
    [key: string]: any
  }>({
    title: '',
    location: '',
  })
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false)
  const [showCalibrationPage, setShowCalibrationPage] = useState(false)
  const [showProvideFeedbackPage, setShowProvideFeedbackPage] = useState(false)
  const [selectedFeedbackCandidate, setSelectedFeedbackCandidate] = useState<Lead | null>(null)
  const [feedbackSubmissions, setFeedbackSubmissions] = useState<Record<string, FeedbackSubmissionDetails[]>>({})
  const [showCalibrationToast, setShowCalibrationToast] = useState(false)
  const [showCreateOffer, setShowCreateOffer] = useState(false)

  // Auto-dismiss calibration toast after 3 seconds
  useEffect(() => {
    if (!showCalibrationToast) return
    const t = setTimeout(() => setShowCalibrationToast(false), 3000)
    return () => clearTimeout(t)
  }, [showCalibrationToast])
  const [selectedOfferTemplateId, setSelectedOfferTemplateId] = useState<string | null>(null)
  const [selectedOfferTemplateTitle, setSelectedOfferTemplateTitle] = useState<string | null>(null)
  const [createOfferCandidateName, setCreateOfferCandidateName] = useState<string | null>(null)
  const [offerStepper, setOfferStepper] = useState<React.ReactNode>(null)
  const [showOfferApproval, setShowOfferApproval] = useState(false)
  const [showOfferReviewAndSend, setShowOfferReviewAndSend] = useState(false)
  const [offerRequestRaised, setOfferRequestRaised] = useState(false)

  const handleCreatePosition = () => {
    // Reset all create position flow state
    setShowCreatePosition(true)
    setCreateMethod(null)
    setSelectedTemplateId(null)
    setSelectedTemplateTitle(null)
    setShowRequestApproval(false)
    setShowReviewAndSend(false)
    setHeaderStepper(null)
    setRequisitionFormData({ title: '', location: '' })
    setShowDeleteConfirmation(false)
  }

  const handleBackFromCreate = () => {
    setShowCreatePosition(false)
    setCreateMethod(null)
    setSelectedTemplateId(null)
    setSelectedTemplateTitle(null)
    // Reset form data when backing out
    setRequisitionFormData({ title: '', location: '' })
  }

  const handleSelectMethod = (method: string) => {
    setCreateMethod(method)
  }

  const handleSelectTemplate = (templateId: string, templateTitle: string) => {
    setSelectedTemplateId(templateId)
    setSelectedTemplateTitle(templateTitle)
  }

  const handleCreateOffer = (candidateName?: string) => {
    setShowCreateOffer(true)
    setSelectedOfferTemplateId(null)
    setCreateOfferCandidateName(candidateName ?? null)
  }

  const handleBackFromCreateOffer = () => {
    setShowCreateOffer(false)
    setSelectedOfferTemplateId(null)
    setSelectedOfferTemplateTitle(null)
    setCreateOfferCandidateName(null)
    setOfferStepper(null)
    setShowOfferApproval(false)
    setShowOfferReviewAndSend(false)
    setOfferRequestRaised(false)
  }

  const handleSelectOfferTemplate = (templateId: string, templateTitle: string) => {
    setSelectedOfferTemplateId(templateId)
    setSelectedOfferTemplateTitle(templateTitle)
  }

  const handleChangeOfferTemplate = () => {
    setSelectedOfferTemplateId(null)
    setSelectedOfferTemplateTitle(null)
    setOfferStepper(null)
  }

  const handleChangeTemplate = () => {
    setSelectedTemplateId(null)
    setSelectedTemplateTitle(null)
    // Ensure we're in the from-scratch flow to show template selection
    if (!createMethod) {
      setCreateMethod('from-scratch')
    }
  }

  const handleDeletePosition = () => {
    setShowDeleteConfirmation(true)
  }

  const handleConfirmDelete = () => {
    // Reset all create position flow state
    setShowCreatePosition(false)
    setCreateMethod(null)
    setSelectedTemplateId(null)
    setSelectedTemplateTitle(null)
    setShowRequestApproval(false)
    setShowReviewAndSend(false)
    setHeaderStepper(null)
    setRequisitionFormData({ title: '', location: '' })
    setShowDeleteConfirmation(false)
    // Navigate back to positions page (overview tab)
    setActiveTab('overview')
  }

  const handleNavigateToOverview = () => {
    navigate('/')
    setShowCreatePosition(false)
    setCreateMethod(null)
    setSelectedTemplateId(null)
    setSelectedTemplateTitle(null)
    setShowPositionPipeline(false)
    setSelectedPositionId(null)
    setPipelineActiveTab('overview')
    setActiveTab('overview')
  }

  const handleAddPosition = (positionData: Partial<Position>) => {
    const newId = String(Math.max(...positions.map(p => parseInt(p.id)), 0) + 1)
    const newPosition: Position = {
      id: newId,
      title: positionData.title || 'Software Engineer',
      positionId: positionData.positionId || `2521${String(Date.now()).slice(-4)}`,
      location: positionData.location || 'San Francisco, CA',
      status: 'Open',
      daysOpen: 0,
      health: 0,
      matchScore: 0,
      recruitmentFunnel: { stage1: 0, stage2: 0, stage3: 0, additional: 0 },
      needsCalibration: true,
      ...positionData,
    }
    setPositions(prev => [newPosition, ...prev])
    return newPosition
  }

  // Single source of truth: which position (if any) we're showing the pipeline for
  const pipelinePosition = positionFromUrl ?? (selectedPositionId ? positions.find((p) => String(p.id) === String(selectedPositionId)) : null)
  // Show pipeline whenever we have a position (from URL or from click) and we're not in create/create-offer flow
  const showPipelineView = !showCreatePosition && !showCreateOffer && !!pipelinePosition

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNavigation onLogoClick={handleNavigateToOverview} />
      {showCalibrationPage && (showPipelineFromUrl || showPositionPipeline) && !showCreatePosition ? (() => {
        const selectedPosition = positionFromUrl ?? (selectedPositionId ? positions.find(p => p.id === selectedPositionId) : null)
        return (
          <CalibrationPage
            positionTitle={selectedPosition?.title || 'Position'}
            onBack={() => {
              setShowCalibrationPage(false)
            }}
            onConfirmCalibration={() => {
              // Handle calibration confirmation - mark position as calibrated and navigate to pipeline
              if (selectedPositionId) {
                setPositions(prev => prev.map(p => 
                  p.id === selectedPositionId 
                    ? { ...p, needsCalibration: false }
                    : p
                ))
              }
              setPipelineActiveTab('leads')
              setShowCalibrationPage(false)
              setShowCalibrationToast(true)
            }}
            onShareWithHiringManager={() => {
              // Handle share with hiring manager
            }}
          />
        )
      })() : showProvideFeedbackPage && (showPipelineFromUrl || showPositionPipeline) && !showCreatePosition ? (() => {
        const selectedPosition = positionFromUrl ?? (selectedPositionId ? positions.find(p => p.id === selectedPositionId) : null)
        return (
          <ProvideFeedbackPage
            positionTitle={selectedPosition?.title || 'Position'}
            positionId={selectedPosition?.positionId}
            pipelineHref={selectedPosition ? `/positions/${selectedPosition.id}` : undefined}
            candidate={selectedFeedbackCandidate}
            onBack={() => {
              setShowProvideFeedbackPage(false)
              setSelectedFeedbackCandidate(null)
            }}
            onFeedbackSubmitted={(candidate, details) => {
              setFeedbackSubmissions((prev) => ({
                ...prev,
                [candidate.id]: [...(prev[candidate.id] ?? []), details],
              }))
            }}
          />
        )
      })() : (showPipelineFromUrl || showPositionPipeline) && showCreateOffer ? (() => {
        const selectedPosition = positionFromUrl ?? (selectedPositionId ? positions.find(p => p.id === selectedPositionId) : null)
        return (
          <>
            <Header
              title={createOfferCandidateName || 'Create offer'}
              breadcrumbs={[
                { label: selectedPosition?.title || 'Position Pipeline', onClick: handleBackFromCreateOffer },
                { label: 'Create offer' },
              ]}
              badge={{
                label: offerRequestRaised ? 'Pending Approval' : 'DRAFT',
                color: offerRequestRaised ? 'blue' : 'charcoal'
              }}
              stepper={selectedOfferTemplateId || showOfferApproval || showOfferReviewAndSend ? offerStepper : undefined}
              secondaryActions={
                <Button variant="secondary" size="default" onClick={handleBackFromCreateOffer} className="gap-1.5">
                  <Trash2 className="w-5 h-5" />
                  Delete offer
                </Button>
              }
            />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6">
              {showOfferReviewAndSend ? (
                <OfferReviewAndSendPage
                  candidateName={createOfferCandidateName}
                  requestRaised={offerRequestRaised}
                  onBack={() => setShowOfferReviewAndSend(false)}
                  onRaiseRequest={() => setOfferRequestRaised(true)}
                  onCancelRequest={() => setOfferRequestRaised(false)}
                  onStepperReady={setOfferStepper}
                />
              ) : showOfferApproval ? (
                <RequestApprovalPage
                  onBack={() => setShowOfferApproval(false)}
                  onNext={() => {
                    setShowOfferApproval(false)
                    setShowOfferReviewAndSend(true)
                  }}
                  onStepperReady={setOfferStepper}
                  stepLabels={{
                    step1: 'Fill offer form',
                    step2: 'Approval',
                    step3: 'Review and send',
                  }}
                  cannotRemoveFirstApprover={true}
                />
              ) : selectedOfferTemplateId && selectedOfferTemplateTitle ? (
                <OfferFormPage
                  onBack={handleBackFromCreateOffer}
                  onChangeTemplate={handleChangeOfferTemplate}
                  onStepperReady={setOfferStepper}
                  onEditApprovers={() => setShowOfferApproval(true)}
                  templateName={selectedOfferTemplateTitle}
                  candidateName={createOfferCandidateName}
                />
              ) : (
                <CreateOfferPage
                  onBack={handleBackFromCreateOffer}
                  onSelectTemplate={handleSelectOfferTemplate}
                />
              )}
            </div>
          </>
        )
      })() : showPipelineView && pipelinePosition ? (
        <>
            <Snackbar
              message="Calibration confirmed"
              open={showCalibrationToast}
              onClose={() => setShowCalibrationToast(false)}
            />
            <Header
              title={pipelinePosition.title || "Position Pipeline"}
              subtitle={`${pipelinePosition.positionId} • ${pipelinePosition.location}${pipelinePosition.needsCalibration ? ' • Needs calibration' : ''}`}
              badge={{
                label: 'Sourcing Pipeline',
                color: 'green'
              }}
              titleIcons={true}
              onCalibrateClick={() => {
                setShowCalibrationPage(true)
              }}
              tabs={
                <PipelineTabs 
                  activeTab={pipelineActiveTab}
                  onTabChange={setPipelineActiveTab}
                  counts={pipelineCounts || undefined}
                />
              }
            />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6">
              <ErrorBoundary>
                <PositionPipelinePage 
                  positionId={pipelinePosition.positionId}
                  activeTab={pipelineActiveTab}
                  onTabChange={setPipelineActiveTab}
                  onBack={() => {
                    navigate('/')
                    setShowPositionPipeline(false)
                    setSelectedPositionId(null)
                  }}
                  onCalibrateClick={() => {
                    setShowCalibrationPage(true)
                  }}
                  onProvideFeedbackClick={(lead) => {
                    setSelectedFeedbackCandidate(lead)
                    setShowProvideFeedbackPage(true)
                  }}
                  feedbackSubmissions={feedbackSubmissions}
                  onCountsChange={setPipelineCounts}
                  onCreateOfferClick={handleCreateOffer}
                />
              </ErrorBoundary>
            </div>
          </>
        ) : !showCreatePosition ? (
        <>
          <Header
            title="Positions"
            primaryAction={{
              label: 'Create position',
              icon: Plus,
              onClick: handleCreatePosition,
            }}
            tabs={
              <Tabs activeTab={activeTab} onTabChange={setActiveTab} />
            }
          />
          <div className="max-w-7xl mx-auto">
            <StatusBar />
            
            <div className="px-4 sm:px-6 lg:px-8 py-6">
            {activeTab === 'overview' && (
              <div className="mt-6">
                <PositionList 
                  positions={positions}
                  onPositionClick={(positionId) => {
                    setSelectedPositionId(positionId)
                    setShowPositionPipeline(true)
                    navigate(`/positions/${positionId}`)
                  }}
                />
              </div>
            )}
            
            {activeTab === 'my-positions' && (
              <div className="mt-6">
                <MyPositionsPage 
                  positions={positions}
                  onPositionClick={(positionId) => {
                    setSelectedPositionId(positionId)
                    setShowPositionPipeline(true)
                    navigate(`/positions/${positionId}`)
                  }}
                />
              </div>
            )}
            
            {activeTab === 'all-positions' && (
              <div className="mt-6">
                <PositionList 
                  positions={positions}
                  filter="all"
                  onPositionClick={(positionId) => {
                    setSelectedPositionId(positionId)
                    setShowPositionPipeline(true)
                    navigate(`/positions/${positionId}`)
                  }}
                />
              </div>
            )}
            </div>
          </div>
        </>
      ) : (
        <>
          <Header
            title={showPositionPipeline && showCreatePosition
              ? (() => {
                  const selectedPosition = selectedPositionId ? positions.find(p => p.id === selectedPositionId) : null
                  return selectedPosition?.title || "Position Pipeline"
                })()
              : (selectedTemplateId && !showRequestApproval && !showReviewAndSend)
                ? "Untitled (3881414)"  // Keep default title on RequisitionFormPage
                : requisitionFormData.title 
                  ? `${requisitionFormData.title} (3881414)`  // Use saved title with number after Edit approvers
                  : "Untitled (3881414)"  // Fallback
            }
            subtitle={showPositionPipeline && showCreatePosition && selectedPositionId
              ? (() => {
                  const selectedPosition = positions.find(p => p.id === selectedPositionId)
                  if (!selectedPosition) return undefined
                  const subtitleParts = [`${selectedPosition.positionId} • ${selectedPosition.location}`]
                  if (selectedPosition.needsCalibration) {
                    subtitleParts.push('Needs calibration')
                  }
                  return subtitleParts.join(' • ')
                })()
              : undefined
            }
            badge={showPositionPipeline && showCreatePosition 
              ? {
                  label: 'Sourcing Pipeline',
                  color: 'green'
                }
              : {
                  label: 'DRAFT',
                  color: 'charcoal'
                }
            }
            titleIcons={showPositionPipeline && showCreatePosition}
            tabs={
              showPositionPipeline ? (
                <PipelineTabs 
                  activeTab={pipelineActiveTab}
                  onTabChange={setPipelineActiveTab}
                  counts={pipelineCounts || undefined}
                />
              ) : undefined
            }
            secondaryActions={showPositionPipeline && showCreatePosition ? undefined : (
              <Button variant="secondary" size="default" onClick={handleDeletePosition} className="gap-1.5">
                <Trash2 className="w-5 h-5" />
                Delete position
              </Button>
            )}
            stepper={showPositionPipeline && showCreatePosition ? undefined : headerStepper}
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6">
            {showPositionPipeline && showCreatePosition ? (() => {
              const selectedPosition = selectedPositionId ? positions.find(p => p.id === selectedPositionId) : null
              return (
                <PositionPipelinePage 
                    positionId={selectedPosition?.positionId || null}
                    activeTab={pipelineActiveTab}
                    onTabChange={setPipelineActiveTab}
                    onBack={() => {
                      setShowPositionPipeline(false)
                      setSelectedPositionId(null)
                    }}
                    onProvideFeedbackClick={(lead) => {
                      setSelectedFeedbackCandidate(lead)
                      setShowProvideFeedbackPage(true)
                    }}
                    feedbackSubmissions={feedbackSubmissions}
                    onCountsChange={setPipelineCounts}
                    onCreateOfferClick={handleCreateOffer}
                />
              )
            })() : showReviewAndSend ? (
              <ReviewAndSendPage 
                onBack={() => setShowReviewAndSend(false)}
                formData={requisitionFormData}
                onSend={() => {
                  // Create new position when requisition is sent
                  // Use saved form data from RequisitionFormPage
                  const newPosition = handleAddPosition({
                    title: requisitionFormData.title || 'Software Engineer',
                    positionId: requisitionFormData.jobCode || `ENG-${String(Date.now()).slice(-6)}`,
                    location: requisitionFormData.location || 'San Francisco, CA',
                  })
                  // Set the newly created position as selected
                  setSelectedPositionId(newPosition.id)
                  // Don't reset form data here - keep title in header until navigation
                }}
                onStepperReady={setHeaderStepper}
                onNavigateToPipeline={() => {
                  // Navigate to position pipeline for the newly created position
                  setShowCreatePosition(false)
                  setShowReviewAndSend(false)
                  setShowPositionPipeline(true)
                }}
              />
            ) : showRequestApproval ? (
              <RequestApprovalPage 
                onBack={() => setShowRequestApproval(false)}
                onNext={() => setShowReviewAndSend(true)}
                onStepperReady={setHeaderStepper}
              />
            ) : selectedTemplateId ? (
              <RequisitionFormPage 
                onBack={() => {
                  setSelectedTemplateId(null)
                  setSelectedTemplateTitle(null)
                }} 
                onChangeTemplate={handleChangeTemplate}
                onStepperReady={setHeaderStepper}
                onEditApprovers={() => setShowRequestApproval(true)}
                onFormDataChange={setRequisitionFormData}
                initialFormData={requisitionFormData}
                templateName={selectedTemplateTitle ?? undefined}
              />
            ) : !createMethod ? (
              <CreatePositionPage onBack={handleBackFromCreate} onSelectMethod={handleSelectMethod} />
            ) : createMethod === 'from-scratch' ? (
              <CreateFromScratchPage onBack={handleBackFromCreate} onSelectTemplate={handleSelectTemplate} />
            ) : (
              <CreatePositionPage onBack={handleBackFromCreate} onSelectMethod={handleSelectMethod} />
            )}
          </div>
        </>
      )}

      {/* Delete Position Confirmation Dialog */}
      <Dialog open={showDeleteConfirmation} onOpenChange={setShowDeleteConfirmation}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Position</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this position? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <ShadcnButton
              variant="outline"
              onClick={() => setShowDeleteConfirmation(false)}
            >
              Cancel
            </ShadcnButton>
            <ShadcnButton
              variant="destructive"
              onClick={handleConfirmDelete}
            >
              Delete
            </ShadcnButton>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default App
