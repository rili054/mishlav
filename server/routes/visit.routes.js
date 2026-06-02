const router = require('express').Router()
const auth = require('../middleware/auth.middleware')
const { receiptUpload } = require('../middleware/upload.middleware')
const { getByWard, create } = require('../controllers/visit.controller')

router.get('/',    auth, getByWard)
router.post('/',   auth, receiptUpload.single('receipt'), create)
module.exports = router
