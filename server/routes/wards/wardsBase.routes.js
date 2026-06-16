const router = require('express').Router()
const auth = require('../../middleware/auth.middleware')
const { getAll, getOne, update } = require('../../controllers/wards/wardsBase.controller')

router.get('/', auth, getAll)
router.get('/:id', auth, getOne)
router.put('/:id', auth, update)

module.exports = router
