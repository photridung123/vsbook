import { Component, ReactNode } from 'react';
import { AlertCircle } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="h-full flex items-center justify-center bg-vscode-bg-primary">
          <div className="text-center max-w-lg px-8">
            <AlertCircle className="w-24 h-24 text-vscode-error mx-auto mb-8" />
            <h1 className="text-3xl font-bold text-vscode-text-bright mb-4">
              Something went wrong
            </h1>
            <p className="text-base text-vscode-text-secondary mb-8 leading-relaxed">
              {this.state.error?.message || 'An unexpected error occurred'}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-8 py-4 bg-vscode-accent hover:bg-vscode-accent-hover text-white text-base font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
