import { createContext, useContext, useState, useEffect } from "react"
import * as api from "../api/client"

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = api.loadToken()
    const u = localStorage.getItem("huelog_username")
    const id = localStorage.getItem("huelog_id")
    if (t && u && id) setUser({ username: u, id })
    setLoading(false)
  }, [])

  const login = async (username, password) => {
    const data = await api.login(username, password)
    api.setToken(data.token)
    localStorage.setItem("huelog_username", data.username)
    localStorage.setItem("huelog_id", data.id)
    setUser({ username: data.username, id: data.id })
  }

  const register = async (username, password) => {
    await api.register(username, password)
    await login(username, password)
  }

  const logout = () => {
    api.setToken(null)
    localStorage.removeItem("huelog_username")
    localStorage.removeItem("huelog_id")
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
