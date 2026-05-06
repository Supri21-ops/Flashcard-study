import React, { Component } from 'react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <main className="error-page">
          <section className="auth-panel">
            <h1>Something failed to load</h1>
            <p>{this.state.error.message}</p>
            <button
              className="primary-button wide"
              onClick={() => {
                localStorage.clear();
                window.location.reload();
              }}
              type="button"
            >
              Reset app data
            </button>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}
