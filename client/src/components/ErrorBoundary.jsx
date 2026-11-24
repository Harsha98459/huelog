import { Component } from "react"

export class ErrorBoundary extends Component {
  state = { hasError: false, message: "" }
  static getDerivedStateFromError(error) {
    return { hasError: true, message: error.message }
  }
  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught:", error, info)
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="error-msg" style={{ margin: "2rem auto", maxWidth: "500px" }}>
          <h2>Something broke</h2>
          <p>{this.state.message}</p>
        </div>
      )
    }
    return this.props.children
  }
}
