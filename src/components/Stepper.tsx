import { Check } from 'lucide-react'

const steps = [
  { id: 1, label: 'Fill requisition form', completed: true },
  { id: 2, label: 'Request approval', completed: true },
  { id: 3, label: 'Calibration', completed: true },
  { id: 4, label: 'Interview plan', completed: true },
  { id: 5, label: 'Review and send', completed: true },
  { id: 6, label: 'Request approval', completed: false, active: true },
  { id: 7, label: 'Review', completed: false },
  { id: 8, label: 'Step Label', completed: false },
]

const Stepper = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
      <div className="flex items-center overflow-x-auto pb-2">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-shrink-0">
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                  step.completed
                    ? 'bg-ukg-blue border-ukg-blue text-white'
                    : step.active
                    ? 'border-ukg-blue bg-white text-ukg-blue'
                    : 'border-gray-300 bg-white text-gray-400'
                }`}
              >
                {step.completed ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <span className="data-xs-high">{step.id}</span>
                )}
              </div>
              <span
                className={`mt-2 data-xs-high whitespace-nowrap ${
                  step.active ? 'text-ukg-blue' : step.completed ? 'text-gray-900' : 'text-gray-500'
                }`}
              >
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`w-12 h-0.5 mx-2 ${
                  step.completed ? 'bg-ukg-blue' : 'bg-gray-300'
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Stepper
