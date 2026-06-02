import { Navigate } from 'react-router-dom'
import { useAuth } from '../Hooks/useAuth'

export default function AdminRoute({ children }) {
  const { user, loading, isAdmin } = useAuth()
  if (loading) return null
  if (!user) return <Navigate to="/login" replace />
  return isAdmin ? children : <Navigate to="/forbidden" replace />
}
