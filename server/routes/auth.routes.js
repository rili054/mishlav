const router = require('express').Router()
const { login, me, logout } = require('../controllers/auth.controller')
router.post('/login', login)
router.get('/me', me)
router.post('/logout', logout)
module.exports = router
