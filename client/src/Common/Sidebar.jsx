import { NavLink } from 'react-router-dom'
import { useAuth } from '../Hooks/useAuth'
import { useChat } from '../Context/ChatContext'
import ChatPanel from '../Components/Chat/ChatPanel'
import styles from '../styles/common/Sidebar.module.css'
import chatStyles from '../styles/components/Chat.module.css'

export default function Sidebar() {
  const { isAdmin } = useAuth()
  const { isOpen, setIsOpen, totalUnread, setActiveConversation } = useChat() || {}

  const handleChatClick = () => {
    setActiveConversation(null)
    setIsOpen(prev => !prev)
  }

  return (
    <>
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
        <button
          className={`${chatStyles.sidebarBtn} ${isOpen ? chatStyles.sidebarBtnActive : ''}`}
          onClick={handleChatClick}
        >
          💬 הודעות
          {totalUnread > 0 && <span className={chatStyles.sidebarBadge}>{totalUnread}</span>}
        </button>
        {isAdmin && (
          <>
            <NavLink to="/admin" className={({ isActive }) => isActive ? styles.active : ''}>
              📊 דשבורד
            </NavLink>
            <NavLink to="/admin/users" className={({ isActive }) => isActive ? styles.active : ''}>
              👥 ניהול משתמשים
            </NavLink>
            <NavLink to="/admin/roles" className={({ isActive }) => isActive ? styles.active : ''}>
              🎭 ניהול תפקידים
            </NavLink>
          </>
        )}
      </aside>
      {isOpen && <ChatPanel />}
    </>
  )
}
