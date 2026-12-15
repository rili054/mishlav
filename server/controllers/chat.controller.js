const chatService = require('../services/chat.service')

const getConversations = async (req, res, next) => {
  try {
    const conversations = await chatService.getConversations(req.user.id)
    res.json(conversations)
  } catch (err) { next(err) }
}

const startConversation = async (req, res, next) => {
  try {
    const otherUserId = req.body.userId
    const conversationId = await chatService.getOrStartConversation(req.user.id, otherUserId)

    // Put both users' open sockets into the new conversation room
    const io = req.app.get('io')
    if (io) {
      io.in(`user_${req.user.id}`).socketsJoin(`conv_${conversationId}`)
      io.in(`user_${otherUserId}`).socketsJoin(`conv_${conversationId}`)
    }

    res.json({ conversationId })
  } catch (err) { next(err) }
}

const getMessages = async (req, res, next) => {
  try {
    const isMember = await chatService.isConversationMember(req.params.id, req.user.id)
    if (!isMember) return res.status(403).json({ message: 'אין הרשאה לשיחה זו' })
    const messages = await chatService.getMessages(req.params.id)
    await chatService.markAsRead(req.params.id, req.user.id)
    res.json(messages)
  } catch (err) { next(err) }
}

const toggleFollowup = async (req, res, next) => {
  try {
    const result = await chatService.toggleFollowup(req.params.messageId)
    res.json(result)
  } catch (err) { next(err) }
}

const getUsers = async (req, res, next) => {
  try {
    const users = await chatService.getUsers(req.user.id)
    res.json(users)
  } catch (err) { next(err) }
}

module.exports = { getConversations, startConversation, getMessages, toggleFollowup, getUsers }
