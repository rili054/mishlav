// ============================================================
// admin.routes.js - נתיבי לוח הניהול
// כתובות בבסיס: /api/admin
// ============================================================

const router = require('express').Router()
const auth = require('../middleware/auth.middleware')  // בודק אם מחובר
const admin = require('../middleware/role.middleware') // בודק אם אדמין
const { getStats } = require('../controllers/admin.controller')

router.get('/stats', auth, admin, getStats) // GET /api/admin/stats - סטטיסטיקות כלליות (אדמין בלבד)

module.exports = router
