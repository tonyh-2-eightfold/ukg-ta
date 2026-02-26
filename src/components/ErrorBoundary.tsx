import * as React from 'react'

interface Props {
  children: React.ReactNode
  fallback?: React.ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo)
  }

  render() {
    if (this.state.hasError && this.state.error) {
      if (this.props.fallback) return this.props.fallback
      return (
        <div className="p-6 bg-red-50 border border-red-200 rounded-lg max-w-2xl">
          <h3 className="text-lg font-semibold text-red-800 mb-2">Something went wrong</h3>
          <pre className="text-sm text-red-700 overflow-auto whitespace-pre-wrap">
            {this.state.error.message}
          </pre>
          <p className="text-xs text-red-600 mt-2">Check the browser console for details.</p>
        </div>
      )
    }
    return this.props.children
  }
}
