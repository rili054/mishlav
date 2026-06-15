import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

axios.defaults.withCredentials = true

const UserContext = createContext()

export function UserProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('/api/auth/me')
      .then(r => setUser(r.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const login = async (email, password) => {
    const { data } = await axios.post('/api/auth/login', { email, password })
    setUser(data.user)
    return data.user
  }

  const logout = async () => {
    await axios.post('/api/auth/logout')
    setUser(null)
  }

  const updateUser = (userData) => {
    setUser(userData)
  }

  const refreshUser = async () => {
    const { data } = await axios.get('/api/auth/me')
    setUser(data)
  }

  return (
    <UserContext.Provider value={{ user, loading, login, logout, updateUser, refreshUser }}>
      {children}
    </UserContext.Provider>
  )
}

export const useUser = () => useContext(UserContext)
