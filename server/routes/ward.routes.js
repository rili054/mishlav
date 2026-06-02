const router = require('express').Router()
const auth = require('../middleware/auth.middleware')
const admin = require('../middleware/role.middleware')
const { documentUpload } = require('../middleware/upload.middleware')
const { getAll, getOne, create, update, remove, uploadDocument } = require('../controllers/ward.controller')

router.get('/',             auth, getAll)
router.get('/:id',          auth, getOne)
router.post('/',            auth, admin, create)
router.put('/:id',          auth, update)
router.delete('/:id',       auth, admin, remove)
router.post('/documents',   auth, documentUpload.single('document'), uploadDocument)

module.exports = router
