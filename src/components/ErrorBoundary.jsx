import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorCount: 0 };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    if (this.props.onError) {
      this.props.onError(error, info);
    }
    // Automatic recovery retry for transient render issues
    if (this.props.autoRecoverMs) {
      this._recoverTimer = setTimeout(() => {
        this.setState((prev) => ({
          hasError: false,
          errorCount: prev.errorCount + 1,
        }));
      }, this.props.autoRecoverMs);
    }
  }

  componentDidUpdate(prevProps) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  componentWillUnmount() {
    if (this._recoverTimer) {
      clearTimeout(this._recoverTimer);
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}
