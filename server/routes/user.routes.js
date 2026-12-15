const router = require('express').Router()
const auth = require('../middleware/auth.middleware')
const admin = require('../middleware/role.middleware')
const validate = require('../middleware/validate.middleware')
const { getAll, create, remove, updateProfile } = require('../controllers/user.controller')

const createRules = {
  name:     { required: true, maxLength: 100 },
  email:    { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, maxLength: 100 },
  password: { required: true, maxLength: 128 },
  role:     { required: true, pattern: /^(admin|controller)$/ }
}

const profileRules = {
  name:  { maxLength: 100 },
  email: { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, maxLength: 100 }
}

router.get('/',        auth, admin, getAll)
router.post('/',       auth, admin, validate(createRules), create)
router.put('/profile', auth, validate(profileRules), updateProfile)
router.delete('/:id',  auth, admin, remove)
module.exports = router
