import { useEffect } from "react"
import { useSelector, useDispatch } from "react-redux"
import { useAuth } from "./context/AuthContext"
import { LoginForm } from "./components/LoginForm"
import { EntryForm } from "./components/EntryForm"
import { ColorGrid } from "./components/ColorGrid"
import { fetchEntries, addEntry, removeEntry, clearEntries } from "./store/entriesSlice"

export default function App() {
  const { user, loading, logout } = useAuth()
  const dispatch = useDispatch()
  const { items: entries, status } = useSelector((state) => state.entries)

  useEffect(() => {
    if (user) dispatch(fetchEntries())
    else dispatch(clearEntries())
  }, [user, dispatch])

  // NEW: compute today's entry (if any)
  const today = new Date().toISOString().slice(0, 10)
  const todayEntry = entries.find((e) => e.date === today)

  if (loading) {
    return <p style={{ textAlign: "center", padding: "2rem" }}>Loading...</p>
  }

  return (
    <>
      <header className="site-header">
        <h1>HueLog</h1>
        <p className="tagline">One color. One note. Every day.</p>
      </header>

      {!user ? (
        <LoginForm />
      ) : (
        <>
          <div className="user-bar">
            <span>Logged in as <strong>{user.username}</strong></span>
            <button onClick={logout}>Log out</button>
          </div>
          <main>
            {/* CHANGED: pass existingTodayEntry so form hides after today's entry */}
            <EntryForm
              onSubmit={(p) => dispatch(addEntry(p))}
              existingTodayEntry={todayEntry}
            />
            <section aria-labelledby="entries-heading">
              <h2 id="entries-heading">Your days</h2>
              {status === "loading"
                ? <p>Loading entries...</p>
                : <ColorGrid entries={entries} onDelete={(id) => dispatch(removeEntry(id))} />}
            </section>
          </main>
        </>
      )}

      <footer className="site-footer">
        <p>Built for learning full stack. 2026</p>
      </footer>
    </>
  )
}