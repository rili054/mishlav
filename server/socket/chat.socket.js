const chatService = require('../services/chat.service')
const { verifyToken } = require('../config/jwt.config')

module.exports = (io) => {
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token
      if (!token) return next(new Error('לא מחובר'))
      socket.user = verifyToken(token)
      next()
    } catch {
      next(new Error('טוקן לא תקין'))
    }
  })

  io.on('connection', async (socket) => {
    const user = socket.user

    socket.join(`user_${user.id}`)

    // Join every conversation this user belongs to, so new messages
    // arrive in real time even when the chat panel is closed
    try {
      const conversations = await chatService.getConversations(user.id)
      conversations.forEach(c => socket.join(`conv_${c.conversation_id}`))
    } catch (err) {
      console.error('Failed to auto-join conversations:', err)
    }

    socket.on('join_conversation', async (conversationId) => {
      const isMember = await chatService.isConversationMember(conversationId, user.id)
      if (!isMember) return socket.emit('error', { message: 'אין הרשאה לשיחה זו' })
      socket.join(`conv_${conversationId}`)
    })

    socket.on('leave_conversation', (conversationId) => {
      // Still a member, so keep receiving messages. Only the active view changes.
      // Leaving the room here would stop real-time updates for other conversations.
    })

    socket.on('send_message', async ({ conversationId, content, tempId }) => {
      try {
        const isMember = await chatService.isConversationMember(conversationId, user.id)
        if (!isMember) return socket.emit('error', { message: 'אין הרשאה לשיחה זו' })

        const { id } = await chatService.sendMessage(conversationId, user.id, content)

        const message = {
          id,
          conversation_id: conversationId,
          sender_id: user.id,
          sender_name: user.name,
          content,
          is_read: false,
          needs_followup: false,
          created_at: new Date(),
          tempId
        }

        io.to(`conv_${conversationId}`).emit('new_message', message)
      } catch (err) {
        socket.emit('error', { message: 'שגיאה בשליחת הודעה' })
      }
    })

    socket.on('mark_read', async ({ conversationId }) => {
      const isMember = await chatService.isConversationMember(conversationId, user.id)
      if (!isMember) return socket.emit('error', { message: 'אין הרשאה לשיחה זו' })
      await chatService.markAsRead(conversationId, user.id)
      socket.to(`conv_${conversationId}`).emit('messages_read', { conversationId, userId: user.id })
    })

    socket.on('toggle_followup', async ({ messageId, conversationId }) => {
      const isMember = await chatService.isConversationMember(conversationId, user.id)
      if (!isMember) return socket.emit('error', { message: 'אין הרשאה לשיחה זו' })
      const result = await chatService.toggleFollowup(messageId)
      io.to(`conv_${conversationId}`).emit('followup_updated', {
        messageId,
        needs_followup: result.needs_followup
      })
    })
  })
}