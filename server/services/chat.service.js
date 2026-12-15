const chatModel = require('../models/chat.model')

const getConversations = async (userId) => {
  return await chatModel.getConversationsByUser(userId)
}

const getOrStartConversation = async (userId1, userId2) => {
  return await chatModel.getOrCreateConversation(userId1, userId2)
}

const getMessages = async (conversationId) => {
  return await chatModel.getMessages(conversationId)
}

const sendMessage = async (conversationId, senderId, content) => {
  return await chatModel.insertMessage(conversationId, senderId, content)
}

const markAsRead = async (conversationId, userId) => {
  await chatModel.markAsRead(conversationId, userId)
}

const toggleFollowup = async (messageId) => {
  return await chatModel.toggleFollowup(messageId)
}

const getUsers = async (excludeUserId) => {
  return await chatModel.getAllUsers(excludeUserId)
}

const isConversationMember = async (conversationId, userId) => {
  return await chatModel.isConversationMember(conversationId, userId)
}

module.exports = { getConversations, getOrStartConversation, getMessages, sendMessage, markAsRead, toggleFollowup, getUsers, isConversationMember }
