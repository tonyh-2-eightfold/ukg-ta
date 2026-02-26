import { RefreshCw, CheckSquare2, AlertCircle, MessageSquare } from 'lucide-react'

const StatusBar = () => {
  return (
    <div className="bg-gray-50 border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center gap-6 flex-wrap">
        {/* Live updates button/tag */}
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 hover:from-purple-200 hover:to-blue-200 transition-colors">
          <div className="w-5 h-5 flex items-center justify-center">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
              <defs>
                <linearGradient id="liveGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#3B82F6" />
                </linearGradient>
              </defs>
              <path
                d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                fill="url(#liveGradient)"
              />
            </svg>
          </div>
          <span className="text-sm font-medium text-gray-900">Live updates</span>
        </button>

        {/* 124 hrs saved */}
        <div className="flex items-center gap-2">
          <RefreshCw className="w-5 h-5 text-gray-900" strokeWidth={1.5} />
          <span className="text-sm text-gray-900">124 hrs saved</span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-[#13A85A] text-white">
            +15%
          </span>
        </div>

        {/* 85 tasks */}
        <div className="flex items-center gap-2">
          <CheckSquare2 className="w-5 h-5 text-gray-900" strokeWidth={1.5} />
          <span className="text-sm text-gray-900">85 tasks</span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-[#13A85A] text-white">
            +12%
          </span>
        </div>

        {/* 7 need review */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <div className="w-5 h-5 rounded-full border-2 border-error"></div>
            <AlertCircle className="w-3 h-3 text-error absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" fill="currentColor" />
          </div>
          <span className="text-sm text-error font-medium">7 need review</span>
        </div>

        {/* Ask AI agent - right aligned */}
        <div className="flex-1 flex justify-end">
          <button className="flex items-center gap-2 text-sm text-gray-900 hover:text-gray-700 transition-colors">
            <MessageSquare className="w-5 h-5" strokeWidth={1.5} />
            <span>Ask AI agent</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default StatusBar
