const router = require('express').Router()
const auth = require('../middleware/auth.middleware')
const admin = require('../middleware/role.middleware')
const { getAll, create, update, remove, assignToUser, getMyRole } = require('../controllers/role.controller')

router.get('/',                    auth, admin, getAll)
router.post('/',                   auth, admin, create)
router.put('/:id',                 auth, admin, update)
router.delete('/:id',              auth, admin, remove)
router.put('/assign/:userId',      auth, admin, assignToUser)
router.get('/my',                  auth, getMyRole)

module.exports = router
