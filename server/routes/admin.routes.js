const router = require('express').Router()
const auth = require('../middleware/auth.middleware')
const admin = require('../middleware/role.middleware')
const { getStats } = require('../controllers/admin.controller')

router.get('/stats', auth, admin, getStats)

module.exports = router
