const router = require('express').Router()
const auth = require('../middleware/auth.middleware')
const { receiptUpload } = require('../middleware/upload.middleware')
const validate = require('../middleware/validate.middleware')
const { getByWard, create } = require('../controllers/visit.controller')

const visitRules = {
  wardId:  { required: true, type: 'number' },
  date:    { required: true, pattern: /^\d{4}-\d{2}-\d{2}$/ },
  tasks:   { maxLength: 1000 }
}

router.get('/',  auth, getByWard)
router.post('/', auth, receiptUpload.array('receipts', 5), validate(visitRules), create)
module.exports = router
