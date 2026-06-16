// ============================================================
// visit.routes.js - נתיבי ביקורים
// כתובות בבסיס: /api/visits
// ============================================================

const router = require('express').Router()
const auth = require('../middleware/auth.middleware')              // בודק אם מחובר
const { receiptUpload } = require('../middleware/upload.middleware') // מטפל בהעלאת קבלות
const { getByWard, create } = require('../controllers/visit.controller')

router.get('/',  auth, getByWard)                                  // GET  /api/visits?wardId=X - ביקורים של אשל"א מסוים
router.post('/', auth, receiptUpload.single('receipt'), create)    // POST /api/visits         - יצירת ביקור + אופציונלי קבלה

module.exports = router
