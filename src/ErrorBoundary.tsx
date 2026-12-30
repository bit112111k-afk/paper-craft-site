import { Component, type ErrorInfo, type ReactNode } from 'react';

// Runtime error display, render half. The script in index.html covers errors
// thrown while modules load; this boundary covers errors thrown during React
// render and lifecycle. Both paint a visible block marked
// data-kuse-runtime-error and report the error to the Kuse workspace.
export class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, _info: ErrorInfo) {
    try {
      window.parent.postMessage(
        { type: 'kuse-site:runtime-error', message: error.message, stack: error.stack ?? '' },
        '*'
      );
    } catch {
      // Not embedded, or the parent is unreachable: the on-page block is enough.
    }
  }

  render() {
    if (this.state.error) {
      return (
        <pre
          data-kuse-runtime-error="1"
          style={{
            margin: 24,
            padding: 16,
            border: '1px solid #fca5a5',
            background: '#fef2f2',
            borderRadius: 8,
            color: '#7f1d1d',
            font: '13px/1.5 ui-monospace, monospace',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
          }}
        >
          {'⚠️ App crashed during render.\n\n'}
          {this.state.error.message}
          {'\n\n'}
          {this.state.error.stack}
        </pre>
      );
    }
    return this.props.children;
  }
}
