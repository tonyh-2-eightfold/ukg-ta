import { TrendingUp, Clock, Users, Target } from 'lucide-react'

const MetricsDashboard = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Live Updates Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="data-small-mid">Live updates</p>
            <p className="heading-md text-gray-900 mt-1">124 hrs saved</p>
            <div className="flex items-center mt-2 data-small-high text-success">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span>+15%</span>
            </div>
          </div>
          <div className="w-12 h-12 bg-info-light rounded-lg flex items-center justify-center">
            <Clock className="w-6 h-6 text-info" />
          </div>
        </div>
      </div>

      {/* Tasks Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="data-small-mid">Tasks</p>
            <p className="heading-md text-gray-900 mt-1">85 tasks</p>
            <div className="flex items-center mt-2 data-small-high text-success">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span>+12%</span>
            </div>
          </div>
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
            <Target className="w-6 h-6 text-purple-600" />
          </div>
        </div>
      </div>

      {/* Review Needed Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="data-small-mid">Review needed</p>
            <p className="heading-md text-gray-900 mt-1">7 need review</p>
            <button className="mt-2 link-body-small">
              Ask AI agent
            </button>
          </div>
          <div className="w-12 h-12 bg-warning-light rounded-lg flex items-center justify-center">
            <Users className="w-6 h-6 text-warning" />
          </div>
        </div>
      </div>

      {/* Hiring Goals Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="data-small-mid">Monthly hiring goals</p>
            <p className="heading-md text-gray-900 mt-1">1,240</p>
            <div className="flex items-center mt-2">
              <span className="data-small-high text-success">115%</span>
              <span className="ml-2 data-xs-mid">Sep goal: 960</span>
            </div>
          </div>
          <div className="w-12 h-12 bg-success-light rounded-lg flex items-center justify-center">
            <Target className="w-6 h-6 text-success" />
          </div>
        </div>
      </div>

      {/* Hiring Metrics Row */}
      <div className="md:col-span-2 lg:col-span-4 grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="data-small-mid">Applicants</p>
          <p className="heading-sm text-gray-900 mt-1">37k / 30k</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="data-small-mid">Screening</p>
          <p className="heading-sm text-gray-900 mt-1">175/200</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="data-small-mid">Interviews</p>
          <p className="heading-sm text-gray-900 mt-1">18/20</p>
        </div>
      </div>
    </div>
  )
}

export default MetricsDashboard
