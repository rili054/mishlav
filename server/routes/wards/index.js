const router = require('express').Router()
const auth = require('../../middleware/auth.middleware')
const admin = require('../../middleware/role.middleware')
const { getAll, create, remove } = require('../../controllers/wards')

// נתיבים ראשיים - מקבילים ל-service
router.get('/',      auth, getAll)        // getAllWards
router.post('/',     auth, admin, create) // createWard
router.delete('/:id', auth, admin, remove) // deleteWard

// נתיבים מפוצלים לפי טבלאות
router.use('/base', require('./wardsBase.routes'))
router.use('/living', require('./wardsLiving.routes'))
router.use('/ordain', require('./wardsOrdain.routes'))
router.use('/bank', require('./wardsBank.routes'))
router.use('/national-security', require('./wardsNationalSecurity.routes'))
router.use('/controller-wards', require('./controllerWards.routes'))
router.use('/documents-upload', require('./documents.routes'))

module.exports = router
