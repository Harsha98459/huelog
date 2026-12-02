import axios from "axios"

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'
let token = null

export const setToken = (newToken) => {
  token = newToken
  if (newToken) localStorage.setItem("huelog_token", newToken)
  else localStorage.removeItem("huelog_token")
}

export const loadToken = () => {
  token = localStorage.getItem("huelog_token")
  return token
}

const authHeader = () => (token ? { Authorization: `Bearer ${token}` } : {})

export const register = async (username, password) => {
  const res = await axios.post(`${baseURL}/users`, { username, password })
  return res.data
}

export const login = async (username, password) => {
  const res = await axios.post(`${baseURL}/login`, { username, password })
  return res.data
}

export const fetchEntries = async () => {
  const res = await axios.get(`${baseURL}/entries`, { headers: authHeader() })
  return res.data
}

export const createEntry = async ({ date, colorHex, note }) => {
  const res = await axios.post(`${baseURL}/entries`,
    { date, colorHex, note }, { headers: authHeader() })
  return res.data
}

export const deleteEntry = async (id) => {
  await axios.delete(`${baseURL}/entries/${id}`, { headers: authHeader() })
}
