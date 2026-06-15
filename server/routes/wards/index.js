const router = require('express').Router()
const auth = require('../../middleware/auth.middleware')
const admin = require('../../middleware/role.middleware')
const { documentUpload } = require('../../middleware/upload.middleware')
const { getAll, getOne, create, update, remove, uploadDocument, assignController, unassignController, getControllers } = require('../../controllers/wards')

// נתיבים ראשיים (Backward compatibility)
router.get('/',             auth, getAll)
router.post('/',            auth, admin, create)
router.post('/documents',   auth, documentUpload.single('document'), uploadDocument)
router.post('/:id/assign',  auth, admin, assignController)
router.post('/:id/unassign', auth, admin, unassignController)
router.get('/:id/controllers', auth, admin, getControllers)
router.delete('/:id',       auth, admin, remove)

// נתיבים מפוצלים לפי טבלאות
router.use('/base', require('./wardsBase.routes'))
router.use('/living', require('./wardsLiving.routes'))
router.use('/ordain', require('./wardsOrdain.routes'))
router.use('/bank', require('./wardsBank.routes'))
router.use('/national-security', require('./wardsNationalSecurity.routes'))
router.use('/controller-wards', require('./controllerWards.routes'))
router.use('/documents-upload', require('./documents.routes'))

module.exports = router
