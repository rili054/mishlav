const router = require('express').Router()
const auth = require('../middleware/auth.middleware')
const admin = require('../middleware/role.middleware')
const { documentUpload } = require('../middleware/upload.middleware')
const { getAll, getOne, create, update, remove, uploadDocument, assignController, unassignController, getControllers } = require('../controllers/ward.controller')

router.get('/',             auth, getAll)
router.post('/',            auth, admin, create)
router.post('/documents',   auth, documentUpload.single('document'), uploadDocument)
router.post('/:id/assign',  auth, admin, assignController)
router.post('/:id/unassign', auth, admin, unassignController)
router.get('/:id/controllers', auth, admin, getControllers)
router.get('/:id',          auth, getOne)
router.put('/:id',          auth, update)
router.delete('/:id',       auth, admin, remove)

module.exports = router
