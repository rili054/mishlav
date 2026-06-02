const router = require('express').Router()
const auth = require('../middleware/auth.middleware')
const admin = require('../middleware/role.middleware')
const { getAll, create, remove } = require('../controllers/user.controller')

router.get('/',    auth, admin, getAll)
router.post('/',   auth, admin, create)
router.delete('/:id', auth, admin, remove)
module.exports = router
