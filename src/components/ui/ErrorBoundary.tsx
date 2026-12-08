import { Component, ErrorInfo, ReactNode } from 'react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error?: Error
  componentStack?: string
}

/**
 * Error Boundary: catches rendering errors in child components and displays a
 * fallback UI instead of a blank (black) page. Prevents a single component
 * crash from taking down the whole application.
 */
export class ErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false, componentStack: '' }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({ componentStack: errorInfo.componentStack || '' })
    console.error('Portfolio ErrorBoundary caught an error:', error, errorInfo.componentStack)
  }

  public render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center text-text-primary bg-bg">
            <div className="max-w-md">
              <h2 className="text-h1 font-heading font-bold mb-4">Something went wrong</h2>
              <p className="text-text-secondary mb-6">
                We encountered an issue rendering the page. Please try refreshing.
              </p>
              {this.state.error && (
                <div className="mb-6 text-left w-full">
                  <h3 className="font-heading font-bold text-sm text-text-primary mb-1">
                    Error details
                  </h3>
                  <pre className="text-[0.65rem] font-mono text-text-secondary/70 bg-white/5 rounded p-3 overflow-x-auto break-all">
                    {this.state.error.name}: {String(this.state.error)}{this.state.componentStack && (
                      <>
                        <br />Component stack: {this.state.componentStack}
                      </>
                    )}
                  </pre>
                </div>
              )}
              <button
                onClick={() => {
                  this.setState({ hasError: false, error: undefined })
                  window.location.reload()
                }}
                className="px-6 py-3 bg-accent text-white rounded-button font-medium hover:bg-accent/90 transition-colors"
              >
                Refresh page
              </button>
            </div>
          </div>
        )
      )
    }

    return this.props.children
  }
}
