import { useState } from 'react'
import { useAuth } from '../Hooks/useAuth'
import { useToast } from '../Context/ToastContext'
import axios from 'axios'

export default function ProfilePage() {
  const { user, updateUser } = useAuth()
  const { showToast } = useToast()
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (form.newPassword && form.newPassword !== form.confirmPassword) {
      showToast('הסיסמאות לא תואמות', 'error')
      return
    }

    try {
      const payload = {
        name: form.name,
        email: form.email
      }
      
      if (form.newPassword) {
        payload.currentPassword = form.currentPassword
        payload.newPassword = form.newPassword
      }

      const { data } = await axios.put('/api/users/profile', payload)
      updateUser(data)
      showToast('הפרטים עודכנו בהצלחה')
      setForm(prev => ({ ...prev, currentPassword: '', newPassword: '', confirmPassword: '' }))
    } catch (err) {
      showToast(err.response?.data?.message || 'שגיאה בעדכון פרטים', 'error')
    }
  }

  return (
    <div style={{ maxWidth: '500px', margin: '2rem auto', padding: '0 1rem' }}>
      <h1>הפרופיל שלי</h1>
      <form onSubmit={handleSubmit} style={{ background: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <div className="form-group">
          <label>שם מלא</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>אימייל</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <hr style={{ margin: '2rem 0', border: 'none', borderTop: '1px solid #e5e7eb' }} />
        
        <h3>שינוי סיסמה (אופציונלי)</h3>

        <div className="form-group">
          <label>סיסמה נוכחית</label>
          <input
            type="password"
            name="currentPassword"
            value={form.currentPassword}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>סיסמה חדשה</label>
          <input
            type="password"
            name="newPassword"
            value={form.newPassword}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>אימות סיסמה חדשה</label>
          <input
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn-primary" style={{ width: '100%' }}>
          שמור שינויים
        </button>
      </form>
    </div>
  )
}
