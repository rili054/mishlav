import { useState, useEffect } from 'react'
import axios from 'axios'
import { useToast } from '../Context/ToastContext'
import { useIdValidation } from '../Hooks/useIdValidation'
import styles from '../styles/auth/LoginForm.module.css'
export default function RegisterForm({ onSuccess }) {
  const [form, setForm] = useState({ id: '', name: '', email: '', password: '', role: 'controller', custom_role_id: '' })
  const [customRoles, setCustomRoles] = useState([])  

  useEffect(() => {
    axios.get('/api/roles').then(r => setCustomRoles(r.data)).catch(() => {})
  }, [])
  const { showToast } = useToast()
  const { validateIsraeliId } = useIdValidation()
  const [idError, setIdError] = useState('')

  const set = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleIdChange = (e) => {
    const value = e.target.value
    set(e)
    if (value && !validateIsraeliId(value)) {
      setIdError('תעודת זהות לא תקינה')
    } else {
      setIdError('')
    }
  }

  const submit = async (e) => {
    e.preventDefault()
    if (!validateIsraeliId(form.id)) {
      setIdError('תעודת זהות לא תקינה')
      return
    }
    try {
      const isCustom = form.role.startsWith('custom_')
      const payload = {
        ...form,
        role: isCustom ? 'controller' : form.role,
        custom_role_id: isCustom ? form.role.replace('custom_', '') : null
      }
      await axios.post('/api/users', payload)
      showToast('משתמש נוצר בהצלחה')
      onSuccess?.()
    } catch (err) {
      showToast(err.response?.data?.message || 'שגיאה ביצירת משתמש', 'error')
    }
  }

  return (
    <form onSubmit={submit} className={styles.form}>
      <h2>הוספת משתמש</h2>
      {[['name','שם מלא','text'],['email','אימייל','email'],['password','סיסמה','password']].map(([name, label, type]) => (
        <div className="form-group" key={name}>
          <label>{label}</label>
          <input type={type} name={name} value={form[name]} onChange={set} required />
        </div>
      ))}
      <div className="form-group">
        <label>תעודת זהות</label>
        <input 
          type="text" 
          name="id" 
          value={form.id} 
          onChange={handleIdChange} 
          required 
          maxLength="9"
          pattern="[0-9]*"
        />
        {idError && <span style={{ color: 'red', fontSize: '0.875rem', display: 'block', marginTop: '0.25rem' }}>{idError}</span>}
      </div>
      <div className="form-group">
        <label>תפקיד</label>
        <select name="role" value={form.role} onChange={e => { set(e); if (e.target.value !== 'controller') setForm(p => ({ ...p, custom_role_id: '' })) }}>
          <option value="controller">בקר</option>
          <option value="admin">מנהל</option>
          {customRoles.map(r => (
            <option key={r.id} value={`custom_${r.id}`}>{r.name}</option>
          ))}
        </select>
      </div>
      <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={!!idError}>הוסף משתמש</button>
    </form>
  )
}
