import PipelineActionCard from './PipelineActionCard'

interface PipelineActionsContainerProps {
  onReviewCandidates?: () => void
  onAdvanceCandidates?: () => void
  onSendReminder?: () => void
  onRolloutOffer?: () => void
}

const PipelineActionsContainer = ({
  onReviewCandidates,
  onAdvanceCandidates,
  onSendReminder,
  onRolloutOffer,
}: PipelineActionsContainerProps) => {
  const actions = [
    {
      count: 0,
      description: 'No candidates to review',
      actionLabel: 'Review',
      hasItems: false,
      onAction: onReviewCandidates,
    },
    {
      count: 0,
      description: 'No stuck candidates',
      actionLabel: 'Advance',
      hasItems: false,
      onAction: onAdvanceCandidates,
    },
    {
      count: 0,
      description: 'No interview feedback pending',
      actionLabel: 'Send reminder',
      hasItems: false,
      onAction: onSendReminder,
    },
    {
      count: 0,
      description: 'No pending offers to rollout',
      actionLabel: 'Rollout offer',
      hasItems: false,
      onAction: onRolloutOffer,
    },
  ]

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Improve position pipeline
        </h3>
        <p className="text-sm text-gray-600">
          Key updates and actions to fill position
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-fr">
        {actions.map((action, index) => (
          <PipelineActionCard
            key={index}
            count={action.count}
            description={action.description}
            actionLabel={action.actionLabel}
            hasItems={action.hasItems}
            onAction={action.onAction}
          />
        ))}
      </div>
    </div>
  )
}

export default PipelineActionsContainer
