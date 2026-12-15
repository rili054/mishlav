import { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import { useChat } from '../../Context/ChatContext'
import { useUser } from '../../Context/UserContext'
import styles from '../../styles/components/Chat.module.css'

function ConversationList({ onSelectUser }) {
  const { conversations, activeConversation, openConversation } = useChat()

  return (
    <div className={styles.conversationList}>
      {conversations.length === 0 && (
        <p style={{ padding: '1rem', color: '#6b7280', fontSize: '0.875rem', textAlign: 'center' }}>
          אין שיחות עדיין
        </p>
      )}
      {conversations.map(conv => (
        <div
          key={conv.conversation_id}
          className={`${styles.convItem} ${activeConversation?.conversation_id === conv.conversation_id ? styles.convItemActive : ''}`}
          onClick={() => openConversation(conv)}
        >
          <div className={styles.convAvatar}>{conv.other_user_name?.[0]}</div>
          <div className={styles.convInfo}>
            <div className={styles.convName}>
              <span>{conv.other_user_name}</span>
              {conv.unread_count > 0 && <span className={styles.badge}>{conv.unread_count}</span>}
            </div>
            <div className={styles.convLastMsg}>{conv.last_message || 'אין הודעות עדיין'}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

function UserList({ onStart }) {
  const [users, setUsers] = useState([])

  useEffect(() => {
    axios.get('/api/chat/users').then(r => setUsers(r.data)).catch(() => {})
  }, [])

  const roleLabel = (role) => role === 'admin' ? 'מנהל' : 'בקר'

  return (
    <div className={styles.userList}>
      {users.map(u => (
        <div key={u.id} className={styles.userItem} onClick={() => onStart(u.id)}>
          <div className={styles.convAvatar}>{u.name?.[0]}</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#1e3a5f' }}>{u.name}</div>
            <div className={styles.userRole}>{roleLabel(u.role)}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

function ChatWindow({ onBack }) {
  const { messages, activeConversation, sendMessage, cancelMessage, toggleFollowup } = useChat()
  const { user } = useUser()
  const [text, setText] = useState('')
  const [countdown, setCountdown] = useState({})
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    const pending = messages.filter(m => m.pending)
    if (pending.length === 0) return
    const interval = setInterval(() => {
      setCountdown(prev => {
        const next = { ...prev }
        pending.forEach(m => {
          const elapsed = (Date.now() - new Date(m.created_at).getTime()) / 1000
          next[m.id] = Math.max(0, Math.ceil(4 - elapsed))
        })
        return next
      })
    }, 200)
    return () => clearInterval(interval)
  }, [messages])

  const handleSend = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    sendMessage(text)
    setText('')
  }

  const formatTime = (date) => new Date(date).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })

  return (
    <div className={styles.chatWindow}>
      <div className={styles.chatHeader}>
        <button className={styles.backBtn} onClick={onBack}>◀</button>
        <div className={styles.convAvatar}>{activeConversation?.other_user_name?.[0]}</div>
        <h4>{activeConversation?.other_user_name}</h4>
      </div>
      <div className={styles.messages}>
        {messages.map(msg => {
          const isMine = msg.sender_id === user?.id
          return (
            <div key={msg.id} className={`${styles.bubble} ${isMine ? styles.bubbleMine : styles.bubbleOther} ${msg.needs_followup ? styles.bubbleFollowup : ''} ${msg.pending ? styles.bubblePending : ''}`}>
              <span>{msg.content}</span>
              {msg.pending ? (
                <div className={styles.pendingRow}>
                  {(countdown[msg.id] ?? 4) > 0 && (
                    <span className={styles.pendingTimer}>נשלח בעוד {countdown[msg.id] ?? 4}ש׳</span>
                  )}
                  {(countdown[msg.id] ?? 4) > 0 && (
                    <button className={styles.cancelBtn} onClick={() => cancelMessage(msg.id)}>ביטול</button>
                  )}
                </div>
              ) : (
                <span className={styles.bubbleTime}>{formatTime(msg.created_at)}</span>
              )}
              {!isMine && !msg.pending && (
                <button
                  className={`${styles.followupBtn} ${msg.needs_followup ? styles.followupActive : ''}`}
                  onClick={() => toggleFollowup(msg.id)}
                >
                  {msg.needs_followup ? '✅ סיום טיפול' : '📌 סמן להמשך טיפול'}
                </button>
              )}
            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>
      <form className={styles.inputArea} onSubmit={handleSend}>
        <input
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="כתוב הודעה..."
        />
        <button type="submit" className={styles.sendBtn}>➤</button>
      </form>
    </div>
  )
}

export default function ChatPanel() {
  const { isOpen, setIsOpen, activeConversation, startConversation, closeConversation } = useChat()
  const [tab, setTab] = useState('conversations')

  if (!isOpen) return null

  const handleStartConversation = async (userId) => {
    await startConversation(userId)
    setTab('conversations')
  }

  return (
    <div className={styles.panel}>
      <div className={styles.panelHeader}>
        <h3>💬 הודעות</h3>
        <button className={styles.closeBtn} onClick={() => setIsOpen(false)}>✕</button>
      </div>

      {activeConversation ? (
        <ChatWindow onBack={closeConversation} />
      ) : (
        <>
          <div className={styles.tabs}>
            <button
              className={`${styles.tab} ${tab === 'conversations' ? styles.tabActive : ''}`}
              onClick={() => setTab('conversations')}
            >
              שיחות
            </button>
            <button
              className={`${styles.tab} ${tab === 'users' ? styles.tabActive : ''}`}
              onClick={() => setTab('users')}
            >
              + שיחה חדשה
            </button>
          </div>
          {tab === 'conversations'
            ? <ConversationList />
            : <UserList onStart={handleStartConversation} />
          }
        </>
      )}
    </div>
  )
}
