const router = require('express').Router()
const auth = require('../../middleware/auth.middleware')
const { getOne, update } = require('../../controllers/wards/wardsBase.controller')

router.get('/:id', auth, getOne)
router.put('/:id', auth, update)

module.exports = router
