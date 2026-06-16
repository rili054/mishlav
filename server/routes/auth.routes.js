// ============================================================
// auth.routes.js - נתיבי ההתחברות
// כתובות בבסיס: /api/auth
// אין כאן auth middleware - בקשות אלו פתוחות לכול (לוגין/לוגאוט)
// ============================================================

const router = require('express').Router()
const { login, me, logout } = require('../controllers/auth.controller')

router.post('/login', login)   // POST /api/auth/login  - התחברות
router.get('/me', me)          // GET  /api/auth/me     - מחזיר את פרטי המשתמש המחובר
router.post('/logout', logout) // POST /api/auth/logout - התנתקות

module.exports = router
