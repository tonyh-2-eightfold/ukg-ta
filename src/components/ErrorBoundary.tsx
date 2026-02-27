import * as React from 'react'

interface Props {
  children: React.ReactNode
  fallback?: React.ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
  componentStack: string | null
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null, componentStack: null }
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo)
    this.setState({ componentStack: errorInfo.componentStack ?? null })
  }

  render() {
    if (this.state.hasError && this.state.error) {
      if (this.props.fallback) return this.props.fallback
      return (
        <div className="p-6 bg-red-50 border border-red-200 rounded-lg max-w-2xl mx-auto mt-8">
          <h3 className="text-lg font-semibold text-red-800 mb-2">Something went wrong</h3>
          <pre className="text-sm text-red-700 overflow-auto whitespace-pre-wrap mb-2">
            {this.state.error.message}
          </pre>
          {this.state.componentStack && (
            <details className="mb-2">
              <summary className="text-sm font-medium text-red-700 cursor-pointer">Component stack</summary>
              <pre className="text-xs text-red-600 overflow-auto whitespace-pre-wrap mt-1">
                {this.state.componentStack}
              </pre>
            </details>
          )}
          <p className="text-xs text-red-600">Check the browser console for full stack trace.</p>
        </div>
      )
    }
    return this.props.children
  }
}
