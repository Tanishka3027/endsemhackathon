import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, info: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // You could send this to a logging endpoint here
    console.error("ErrorBoundary caught:", error, info);
    this.setState({ info });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={styles.container}>
          <h3 style={styles.title}>Something went wrong</h3>
          <p style={styles.message}>An unexpected error occurred while rendering this view.</p>
          <details style={styles.details}>
            <summary>Technical details (for debugging)</summary>
            <pre style={styles.pre}>{String(this.state.error)}</pre>
            <pre style={styles.pre}>{JSON.stringify(this.state.info, null, 2)}</pre>
          </details>
          <button style={styles.button} onClick={() => window.location.reload()}>Reload page</button>
        </div>
      );
    }

    return this.props.children;
  }
}

const styles = {
  container: {
    minHeight: "60vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    background: "#fff",
    borderRadius: 12,
    boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
  },
  title: { color: "#dc3545", marginBottom: 6 },
  message: { color: "#495057", marginBottom: 12 },
  details: { width: "100%", maxWidth: 800, textAlign: "left", marginBottom: 12 },
  pre: { whiteSpace: "pre-wrap", wordBreak: "break-word", background: "#f8f9fa", padding: 8, borderRadius: 6 },
  button: { background: "#0d6efd", color: "#fff", border: "none", padding: "8px 14px", borderRadius: 6, cursor: "pointer" },
};
