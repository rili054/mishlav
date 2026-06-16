const router = require('express').Router()
const auth = require('../../middleware/auth.middleware')
const admin = require('../../middleware/role.middleware')
const { getByWardId, assign, unassign } = require('../../controllers/wards/controllerWards.controller')

router.get('/ward/:wardId', auth, admin, getByWardId)  // getAllByWardId
router.post('/assign', auth, admin, assign)
router.post('/unassign', auth, admin, unassign)

module.exports = router
