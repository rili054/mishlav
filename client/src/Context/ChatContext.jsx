import { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react'
import { io } from 'socket.io-client'
import axios from 'axios'
import { useUser } from './UserContext'

const ChatContext = createContext()
const SOCKET_URL = 'http://localhost:5000'

export function ChatProvider({ children }) {
  const { user } = useUser()
  const [conversations, setConversations] = useState([])
  const [activeConversation, setActiveConversation] = useState(null)
  const [messages, setMessages] = useState([])
  const [isOpen, setIsOpen] = useState(false)
  const socketRef = useRef(null)
  const activeConvRef = useRef(null)
  const conversationsRef = useRef([])

  useEffect(() => {
    conversationsRef.current = conversations
  }, [conversations])

  useEffect(() => {
    if (!user?.token) return

    const token = user.token
    const socket = io(SOCKET_URL, { withCredentials: true, auth: { token } })
    socketRef.current = socket

    socket.on('connect_error', (err) => {
      console.log('socket error:', err.message)
    })

    const seenIds = new Set()
    socket.on('new_message', (msg) => {
      if (seenIds.has(msg.id)) return
      seenIds.add(msg.id)

      const isMine = msg.sender_id === user.id
      const isActive = activeConvRef.current?.conversation_id === msg.conversation_id

      if (isActive) {
        setMessages(prev => {
          const withoutTemp = msg.tempId ? prev.filter(m => m.id !== msg.tempId) : prev
          return withoutTemp.some(m => m.id === msg.id) ? withoutTemp : [...withoutTemp, msg]
        })
      }

      const known = conversationsRef.current.some(c => c.conversation_id === msg.conversation_id)
      if (!known) {
        axios.get('/api/chat/conversations').then(r => setConversations(r.data)).catch(() => {})
        return
      }

      setConversations(prev => prev.map(c =>
        c.conversation_id === msg.conversation_id
          ? {
              ...c,
              last_message: msg.content,
              last_message_at: msg.created_at,
              unread_count: isActive || isMine ? c.unread_count : c.unread_count + 1
            }
          : c
      ))
    })

    socket.on('messages_read', ({ conversationId }) => {
      setConversations(prev => prev.map(c =>
        c.conversation_id === conversationId ? { ...c, unread_count: 0 } : c
      ))
    })

    socket.on('followup_updated', ({ messageId, needs_followup }) => {
      setMessages(prev => prev.map(m =>
        m.id === messageId ? { ...m, needs_followup: !!needs_followup } : m
      ))
    })

    axios.get('/api/chat/conversations').then(r => setConversations(r.data)).catch(() => {})

    return () => {
      socket.disconnect()
      socketRef.current = null
    }
  }, [user?.id, user?.token])

  const openConversation = useCallback(async (conv) => {
    if (activeConvRef.current?.conversation_id === conv.conversation_id) return

    if (activeConvRef.current) {
      socketRef.current?.emit('leave_conversation', activeConvRef.current.conversation_id)
    }

    // Update the ref immediately, not after the next render
    activeConvRef.current = conv
    setActiveConversation(conv)

    const { data } = await axios.get(`/api/chat/conversations/${conv.conversation_id}/messages`)

    // The user may have switched conversations while this request was loading
    if (activeConvRef.current?.conversation_id !== conv.conversation_id) return

    setMessages(data)
    socketRef.current?.emit('mark_read', { conversationId: conv.conversation_id })
    setConversations(prev => prev.map(c =>
      c.conversation_id === conv.conversation_id ? { ...c, unread_count: 0 } : c
    ))
  }, [])

  const startConversation = async (userId) => {
    const { data } = await axios.post('/api/chat/conversations', { userId })
    const { data: updatedConvs } = await axios.get('/api/chat/conversations')
    setConversations(updatedConvs)
    const conv = updatedConvs.find(c => c.conversation_id === data.conversationId)
    if (conv) await openConversation(conv)
  }

  const sendMessage = (content) => {
    const conv = activeConvRef.current
    if (!conv || !content.trim()) return

    // Capture the conversation id now, so switching chats within 4 seconds
    // does not send the message to the wrong conversation
    const conversationId = conv.conversation_id
    const tempId = `temp_${Date.now()}`

    const timer = setTimeout(() => {
      socketRef.current?.emit('send_message', { conversationId, content, tempId })
    }, 4000)

    setMessages(prev => [...prev, {
      id: tempId,
      conversation_id: conversationId,
      sender_id: user.id,
      sender_name: user.name,
      content,
      is_read: false,
      needs_followup: false,
      created_at: new Date(),
      pending: true,
      timer
    }])

    return tempId
  }

  const cancelMessage = (tempId) => {
    setMessages(prev => {
      const msg = prev.find(m => m.id === tempId)
      if (msg?.timer) clearTimeout(msg.timer)
      return prev.filter(m => m.id !== tempId)
    })
  }

  const toggleFollowup = (messageId) => {
    if (!activeConvRef.current) return
    socketRef.current?.emit('toggle_followup', {
      messageId,
      conversationId: activeConvRef.current.conversation_id
    })
  }

  const closeConversation = () => {
    activeConvRef.current = null
    setActiveConversation(null)
    setMessages([])
  }

  const totalUnread = conversations.reduce((sum, c) => sum + (c.unread_count || 0), 0)

  return (
    <ChatContext.Provider value={{
      conversations, messages, activeConversation, isOpen, setIsOpen,
      setActiveConversation, openConversation, startConversation,
      sendMessage, cancelMessage, toggleFollowup, totalUnread, closeConversation
    }}>
      {children}
    </ChatContext.Provider>
  )
}

export const useChat = () => useContext(ChatContext)