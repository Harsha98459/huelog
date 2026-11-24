import { useState } from "react"
import { useAuth } from "../context/AuthContext"

export const LoginForm = () => {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [isRegistering, setIsRegistering] = useState(false)
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const { login, register } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(""); setSubmitting(true)
    try {
      if (isRegistering) await register(username, password)
      else await login(username, password)
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong")
    } finally { setSubmitting(false) }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>{isRegistering ? "Create account" : "Log in"}</h2>
      {error && <p className="error-msg">{error}</p>}
      <div>
        <label htmlFor="username">Username</label>
        <input id="username" type="text" value={username}
          onChange={(e) => setUsername(e.target.value)} required minLength={3} />
      </div>
      <div>
        <label htmlFor="password">Password</label>
        <input id="password" type="password" value={password}
          onChange={(e) => setPassword(e.target.value)} required minLength={6} />
      </div>
      <button type="submit" disabled={submitting}>
        {submitting ? "Please wait..." : isRegistering ? "Register" : "Log in"}
      </button>
      <button type="button"
        onClick={() => { setIsRegistering(!isRegistering); setError("") }}
        style={{ background: "none", border: "none", color: "#6366f1", cursor: "pointer", marginTop: "0.5rem" }}>
        {isRegistering ? "Already have an account? Log in" : "Need an account? Register"}
      </button>
    </form>
  )
}
