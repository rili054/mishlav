import { Link, useNavigate } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '../Hooks/useAuth'
import { useToast } from '../Context/ToastContext'
import { usersService } from '../services/users.service'
import styles from '../styles/common/Header.module.css'

function ChangePasswordModal({ onClose }) {
  const { showToast } = useToast()
  const [step, setStep] = useState(1)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const verifyCurrentPassword = async (e) => {
    e.preventDefault()
    try {
      await usersService.verifyPassword(currentPassword)
      setStep(2)
    } catch {
      showToast('סיסמה נוכחית שגויה', 'error')
    }
  }

  const handleChangePassword = async (e) => {
    e.preventDefault()
    if (newPassword !== confirmPassword) { showToast('הסיסמאות לא תואמות', 'error'); return }
    try {
      await axios.put('/api/users/change-password', { currentPassword, newPassword })
      showToast('הסיסמה שונתה בהצלחה')
      onClose()
    } catch (err) {
      showToast(err.response?.data?.message || 'שגיאה בשינוי סיסמה', 'error')
    }
  }

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>
        <button className={styles.closeBtn} onClick={onClose}>✕</button>
        {step === 1 ? (
          <form onSubmit={verifyCurrentPassword}>
            <h3>אימות סיסמה נוכחית</h3>
            <div className="form-group">
              <label>סיסמה נוכחית</label>
              <input type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} required autoFocus />
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%' }}>אמת סיסמה</button>
          </form>
        ) : (
          <form onSubmit={handleChangePassword}>
            <h3>הכנס סיסמה חדשה</h3>
            <div className="form-group">
              <label>סיסמה חדשה</label>
              <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} required autoFocus />
            </div>
            <div className="form-group">
              <label>אימות סיסמה חדשה</label>
              <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required />
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%' }}>שמור סיסמה חדשה</button>
          </form>
        )}
      </div>
    </div>
  )
}

function ProfileDropdown({ user, onClose, onLogout }) {
  const { updateUser } = useAuth()
  const { showToast } = useToast()
  const [showChangePassword, setShowChangePassword] = useState(false)
  const [editing, setEditing] = useState({ name: false, email: false })
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '' })
  const [original, setOriginal] = useState({ name: user?.name || '', email: user?.email || '' })

  const startEdit = (field) => setEditing(p => ({ ...p, [field]: true }))
  const cancelEdit = (field) => {
    setForm(p => ({ ...p, [field]: original[field] }))
    setEditing(p => ({ ...p, [field]: false }))
  }
  const saveField = async (field) => {
    try {
      const data = await usersService.updateProfile({ name: form.name, email: form.email })
      updateUser(data)
      setOriginal(p => ({ ...p, [field]: form[field] }))
      setEditing(p => ({ ...p, [field]: false }))
      showToast('הפרטים עודכנו בהצלחה')
    } catch (err) {
      showToast(err.response?.data?.message || 'שגיאה בעדכון פרטים', 'error')
    }
  }

  return (
    <div className={styles.profileDropdown}>
      <h3 className={styles.profileTitle}>הפרופיל שלי</h3>
      {[['name', 'שם מלא', 'text'], ['email', 'אימייל', 'email']].map(([field, label, type]) => (
        <div key={field} className={styles.profileFieldRow}>
          <div className={styles.profileFieldInfo}>
            <span className={styles.profileFieldLabel}>{label}</span>
            {editing[field] ? (
              <input type={type} value={form[field]} onChange={e => setForm(p => ({ ...p, [field]: e.target.value }))} autoFocus className={styles.profileFieldInput} />
            ) : (
              <span className={styles.profileFieldValue}>{form[field]}</span>
            )}
          </div>
          <div className={styles.profileFieldActions}>
            {editing[field] ? (
              <>
                <button className="btn-primary" onClick={() => saveField(field)}>שמור</button>
                <button className="btn-ghost" onClick={() => cancelEdit(field)}>ביטול</button>
              </>
            ) : (
              <button className={styles.editBtn} onClick={() => startEdit(field)}>✏️</button>
            )}
          </div>
        </div>
      ))}
      <hr className={styles.profileDivider} />
      <button type="button" className="btn-ghost" onClick={() => setShowChangePassword(true)}>🔒 שינוי סיסמה</button>
      <hr className={styles.profileDivider} />
      <button className={styles.logoutBtn} onClick={onLogout}>יציאה</button>
      {showChangePassword && <ChangePasswordModal onClose={() => setShowChangePassword(false)} />}
    </div>
  )
}

export default function Header() {
  const { user, logout, isAdmin } = useAuth()
  const navigate = useNavigate()
  const [showMenu, setShowMenu] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    const handler = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setShowMenu(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <Link to="/">
          <img src="/logo.jpg" alt="לוגו עמותה" className={styles.logo} />
        </Link>
      </div>
      <nav className={styles.nav}>
        {user ? (
          <>
            <Link to="/wards">אשל"ות</Link>
            <Link to="/visits">ביקורים</Link>
            {isAdmin && <Link to="/admin">ניהול</Link>}
            <div className={styles.userMenu} ref={menuRef}>
              <span className={styles.userName} onClick={() => setShowMenu(p => !p)}>👤 {user.name} ▾</span>
              {showMenu && (
                <ProfileDropdown user={user} onClose={() => setShowMenu(false)} onLogout={handleLogout} />
              )}
            </div>
          </>
        ) : (
          <Link to="/login"><button className={styles.loginBtn}>כניסה</button></Link>
        )}
      </nav>
    </header>
  )
}
