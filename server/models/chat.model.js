const db = require('../dal/database')

const getOrCreateConversation = async (userId1, userId2) => {
  const existing = await db.queryOne(`
    SELECT cp1.conversation_id AS id
    FROM chat_participants cp1
    JOIN chat_participants cp2 ON cp1.conversation_id = cp2.conversation_id
    WHERE cp1.user_id = ? AND cp2.user_id = ?
  `, [userId1, userId2])
  if (existing) return existing.id

  await db.execute('INSERT INTO chat_conversations () VALUES ()')
  const conv = await db.queryOne('SELECT LAST_INSERT_ID() AS id')
  const id = conv.id
  await db.execute('INSERT INTO chat_participants (conversation_id, user_id) VALUES (?, ?), (?, ?)', [id, userId1, id, userId2])
  return id
}

const getConversationsByUser = async (userId) => {
  return await db.query(`
    SELECT 
      c.id AS conversation_id,
      u.id AS other_user_id,
      u.name AS other_user_name,
      u.role AS other_user_role,
      (SELECT content FROM chat_messages WHERE conversation_id = c.id ORDER BY created_at DESC LIMIT 1) AS last_message,
      (SELECT created_at FROM chat_messages WHERE conversation_id = c.id ORDER BY created_at DESC LIMIT 1) AS last_message_at,
      (SELECT COUNT(*) FROM chat_messages WHERE conversation_id = c.id AND sender_id != ? AND is_read = FALSE) AS unread_count,
      (SELECT COUNT(*) FROM chat_messages WHERE conversation_id = c.id AND sender_id != ? AND needs_followup = TRUE) AS followup_count
    FROM chat_conversations c
    JOIN chat_participants cp ON c.id = cp.conversation_id AND cp.user_id = ?
    JOIN chat_participants cp2 ON c.id = cp2.conversation_id AND cp2.user_id != ?
    JOIN users u ON cp2.user_id = u.id
    ORDER BY last_message_at DESC
  `, [userId, userId, userId, userId])
}

const getMessages = async (conversationId) => {
  return await db.query(`
    SELECT m.*, u.name AS sender_name
    FROM chat_messages m
    JOIN users u ON m.sender_id = u.id
    WHERE m.conversation_id = ?
    ORDER BY m.created_at ASC
  `, [conversationId])
}

const insertMessage = async (conversationId, senderId, content) => {
  await db.execute(
    'INSERT INTO chat_messages (conversation_id, sender_id, content) VALUES (?, ?, ?)',
    [conversationId, senderId, content]
  )
  return await db.queryOne('SELECT LAST_INSERT_ID() AS id')
}

const markAsRead = async (conversationId, userId) => {
  await db.execute(
    'UPDATE chat_messages SET is_read = TRUE WHERE conversation_id = ? AND sender_id != ?',
    [conversationId, userId]
  )
}

const toggleFollowup = async (messageId) => {
  await db.execute(
    'UPDATE chat_messages SET needs_followup = !needs_followup WHERE id = ?',
    [messageId]
  )
  return await db.queryOne('SELECT needs_followup FROM chat_messages WHERE id = ?', [messageId])
}

const getAllUsers = async (excludeUserId) => {
  return await db.query('SELECT id, name, role FROM users WHERE id != ?', [excludeUserId])
}

const isConversationMember = async (conversationId, userId) => {
  const row = await db.queryOne(
    'SELECT 1 FROM chat_participants WHERE conversation_id = ? AND user_id = ?',
    [conversationId, userId]
  )
  return !!row
}

module.exports = { getOrCreateConversation, getConversationsByUser, getMessages, insertMessage, markAsRead, toggleFollowup, getAllUsers, isConversationMember }
