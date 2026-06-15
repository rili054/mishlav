const router = require('express').Router()
const auth = require('../middleware/auth.middleware')
const admin = require('../middleware/role.middleware')
const { documentUpload } = require('../middleware/upload.middleware')
const { getAll, getOne, create, update, remove, uploadDocument, assignController, unassignController, getControllers } = require('../controllers/ward.controller')

router.get('/',             auth, getAll)
router.get('/:id',          auth, getOne)
router.post('/',            auth, admin, create)
router.put('/:id',          auth, update)
router.delete('/:id',       auth, admin, remove)
router.post('/documents',   auth, documentUpload.single('document'), uploadDocument)
router.post('/:id/assign',  auth, admin, assignController)
router.post('/:id/unassign', auth, admin, unassignController)
router.get('/:id/controllers', auth, admin, getControllers)

module.exports = router
