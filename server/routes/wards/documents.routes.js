const router = require('express').Router()
const auth = require('../../middleware/auth.middleware')
const { documentUpload } = require('../../middleware/upload.middleware')
const { upload } = require('../../controllers/wards/documents.controller')

router.post('/', auth, documentUpload.single('document'), upload)

module.exports = router
