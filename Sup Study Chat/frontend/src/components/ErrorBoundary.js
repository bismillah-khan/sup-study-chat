
import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      errorCount: 0,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    
    this.setState(prevState => ({
      error,
      errorInfo,
      errorCount: prevState.errorCount + 1,
    }));

    // Send error to logging service if needed
    if (process.env.REACT_APP_DEBUG === 'true') {
      console.error('Error Boundary caught:', {
        error: error.toString(),
        componentStack: errorInfo.componentStack,
        timestamp: new Date().toISOString(),
      });
    }
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary-container">
          <div style={styles.container}>
            <div style={styles.icon}>⚠️</div>
            <h2 style={styles.title}>Something went wrong</h2>
            <p style={styles.message}>
              We're sorry, but something unexpected happened. The app will help you recover.
            </p>

            {process.env.REACT_APP_DEBUG === 'true' && (
              <details style={styles.details}>
                <summary style={styles.summary}>
                  Error Details (Debug Mode)
                </summary>
                <pre style={styles.errorText}>
                  {this.state.error && this.state.error.toString()}
                  {'\n\n'}
                  {this.state.errorInfo && this.state.errorInfo.componentStack}
                </pre>
              </details>
            )}

            <button
              onClick={this.handleReset}
              style={styles.button}
              onMouseOver={(e) => e.target.style.opacity = '0.9'}
              onMouseOut={(e) => e.target.style.opacity = '1'}
            >
              Try Again
            </button>

            <p style={styles.errorCount}>
              Error count: {this.state.errorCount}
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    backgroundColor: '#f9fafb',
    padding: '2rem',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  icon: {
    fontSize: '3rem',
    marginBottom: '1rem',
  },
  title: {
    fontSize: '1.5rem',
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: '0.5rem',
  },
  message: {
    fontSize: '1rem',
    color: '#6b7280',
    marginBottom: '1.5rem',
    maxWidth: '500px',
    textAlign: 'center',
  },
  details: {
    marginBottom: '1.5rem',
    padding: '1rem',
    backgroundColor: '#fee2e2',
    borderRadius: '0.5rem',
    maxWidth: '600px',
    maxHeight: '300px',
    overflow: 'auto',
  },
  summary: {
    cursor: 'pointer',
    fontWeight: '600',
    color: '#991b1b',
    userSelect: 'none',
  },
  errorText: {
    marginTop: '0.5rem',
    padding: '0.75rem',
    backgroundColor: '#fecaca',
    borderRadius: '0.25rem',
    overflow: 'auto',
    fontSize: '0.85rem',
    fontFamily: 'monospace',
    color: '#7f1d1d',
  },
  button: {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '0.5rem',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'opacity 0.3s',
  },
  errorCount: {
    marginTop: '1rem',
    fontSize: '0.85rem',
    color: '#9ca3af',
  },
};

export default ErrorBoundary;
