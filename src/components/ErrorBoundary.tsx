import { Component, type ReactNode } from "react";

type Props = { children: ReactNode };
type State = { hasError: boolean; error: Error | null };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error): void {
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.error(error);
    }
  }

  reset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-onyx px-6">
          <div className="max-w-md text-center">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-steel/60 mb-4">
              Error
            </p>
            <h1 className="font-display text-display-md text-velocity">Something broke.</h1>
            <p className="mt-4 text-sm text-steel/70 leading-relaxed">
              An unexpected error occurred while loading this part of the page. Please refresh, or
              head back home.
            </p>
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.reset}
                className="group inline-flex items-center gap-2 rounded-full bg-velocity text-onyx px-5 py-3 font-mono text-xs uppercase tracking-widest hover:bg-steel transition-colors"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-onyx" />
                Try again
              </button>
              <a
                href="/"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-steel/70 hover:text-steel border-b border-steel/20 hover:border-steel pb-1 transition-colors"
              >
                Go home →
              </a>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
