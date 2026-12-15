const router = require('express').Router()
const validate = require('../middleware/validate.middleware')
const { login, me, logout } = require('../controllers/auth.controller')

const loginRules = {
  email:    { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, maxLength: 100 },
  password: { required: true, maxLength: 128 }
}

router.post('/login', validate(loginRules), login)
router.get('/me', me)
router.post('/logout', logout)
module.exports = router
