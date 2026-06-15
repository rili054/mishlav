import { useUser } from '../Context/UserContext'
import { useToast } from '../Context/ToastContext'

export function useAuth() {
  const { user, loading, login, logout, updateUser, refreshUser } = useUser()
  const { showToast } = useToast()

  const handleLogin = async (email, password) => {
    try {
      const u = await login(email, password)
      showToast(`ברוך הבא, ${u.name}!`)
      return u
    } catch (err) {
      showToast(err.response?.data?.message || 'שגיאה בכניסה', 'error')
      throw err
    }
  }

  return { user, loading, handleLogin, logout, updateUser, refreshUser, isAdmin: user?.role === 'admin' }
}
