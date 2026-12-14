import { Component, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[GLORYA] UI error caught by boundary:', error.message, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#D8C3A5] text-[#171717] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#FFFFFF] border border-[#171717] p-8 space-y-4 text-center">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#064E3B]">
              GLORYA CANDLE STUDIO
            </p>
            <h1 className="font-serif text-3xl text-[#171717]">
              Something went wrong
            </h1>
            <p className="text-sm text-[#171717]">
              Please reload the page to continue browsing or complete your checkout. Your shopping bag is saved automatically.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full min-h-[46px] px-6 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.1em] uppercase cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
            >
              RELOAD STOREFRONT
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);
