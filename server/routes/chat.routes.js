const router = require('express').Router()
const auth = require('../middleware/auth.middleware')
const { getConversations, startConversation, getMessages, toggleFollowup, getUsers } = require('../controllers/chat.controller')

router.get('/conversations', auth, getConversations)
router.post('/conversations', auth, startConversation)
router.get('/conversations/:id/messages', auth, getMessages)
router.patch('/messages/:messageId/followup', auth, toggleFollowup)
router.get('/users', auth, getUsers)

module.exports = router
