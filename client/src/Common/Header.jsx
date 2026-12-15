import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../Hooks/useAuth'
import styles from '../styles/common/Header.module.css'

export default function Header() {
  const { user, logout, isAdmin } = useAuth()
  const navigate = useNavigate()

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
            {isAdmin && <Link to="/admin">דשבורד</Link>}
            <span className={styles.userName}>👤 {user.name}</span>
            <button className={styles.logoutBtn} onClick={handleLogout}>יציאה</button>
          </>
        ) : (
          <Link to="/login"><button className={styles.loginBtn}>כניסה</button></Link>
        )}
      </nav>
    </header>
  )
}
