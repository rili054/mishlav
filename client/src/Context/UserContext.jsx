import { createContext, useContext, useState, useEffect } from 'react'
import { authService } from '../services/auth.service'

const UserContext = createContext()

export function UserProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    authService.getMe()
      .then(setUser)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const login = async (email, password) => {
    const data = await authService.login(email, password)
    setUser(data.user)
    return data.user
  }

  const logout = async () => {
    await authService.logout()
    setUser(null)
  }

  const updateUser = (userData) => {
    setUser(userData)
  }

  const refreshUser = async () => {
    const data = await authService.getMe()
    setUser(data)
  }

  return (
    <UserContext.Provider value={{ user, loading, login, logout, updateUser, refreshUser }}>
      {children}
    </UserContext.Provider>
  )
}

export const useUser = () => useContext(UserContext)
