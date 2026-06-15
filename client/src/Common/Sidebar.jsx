import { NavLink } from 'react-router-dom'
import { useAuth } from '../Hooks/useAuth'
import styles from '../styles/common/Sidebar.module.css'

export default function Sidebar() {
  const { isAdmin } = useAuth()

  return (
    <aside className={styles.sidebar}>
      <NavLink to="/wards" className={({ isActive }) => isActive ? styles.active : ''}>
        📋 רשימת אשל"ות
      </NavLink>
      <NavLink to="/visits" className={({ isActive }) => isActive ? styles.active : ''}>
        🏠 ביקורים
      </NavLink>
      <NavLink to="/profile" className={({ isActive }) => isActive ? styles.active : ''}>
        👤 הפרופיל שלי
      </NavLink>
      {isAdmin && (
        <>
          <NavLink to="/admin" className={({ isActive }) => isActive ? styles.active : ''}>
            📊 לוח ניהול
          </NavLink>
          <NavLink to="/admin/users" className={({ isActive }) => isActive ? styles.active : ''}>
            👥 ניהול משתמשים
          </NavLink>
        </>
      )}
    </aside>
  )
}
