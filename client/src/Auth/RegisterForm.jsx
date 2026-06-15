import { useState } from 'react'
import axios from 'axios'
import { useToast } from '../Context/ToastContext'
import styles from './LoginForm.module.css'

export default function RegisterForm({ onSuccess }) {
  const [form, setForm] = useState({ id: '', name: '', email: '', password: '', role: 'controller' })
  const { showToast } = useToast()

  const set = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('/api/users', form)
      showToast('משתמש נוצר בהצלחה')
      onSuccess?.()
    } catch (err) {
      showToast(err.response?.data?.message || 'שגיאה ביצירת משתמש', 'error')
    }
  }

  return (
    <form onSubmit={submit} className={styles.form}>
      <h2>הוספת משתמש</h2>
      {[['id','תעודת זהות','text'],['name','שם מלא','text'],['email','אימייל','email'],['password','סיסמה','password']].map(([name, label, type]) => (
        <div className="form-group" key={name}>
          <label>{label}</label>
          <input type={type} name={name} value={form[name]} onChange={set} required />
        </div>
      ))}
      <div className="form-group">
        <label>תפקיד</label>
        <select name="role" value={form.role} onChange={set}>
          <option value="controller">בקר</option>
          <option value="admin">מנהל</option>
        </select>
      </div>
      <button type="submit" className="btn-primary" style={{ width: '100%' }}>הוסף משתמש</button>
    </form>
  )
}
