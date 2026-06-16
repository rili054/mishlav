import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../Hooks/useAuth'
import styles from '../styles/auth/LoginForm.module.css'

export default function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { handleLogin } = useAuth()
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const user = await handleLogin(email, password)
      navigate(user.role === 'admin' ? '/admin' : '/wards')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={submit} className={styles.form}>
      <h2>כניסה למערכת</h2>
      <div className="form-group">
        <label>אימייל</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
      </div>
      <div className="form-group">
        <label>סיסמה</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
      </div>
      <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%' }}>
        {loading ? 'מתחבר...' : 'כניסה'}
      </button>
    </form>
  )
}
