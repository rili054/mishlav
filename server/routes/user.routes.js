// ============================================================
// user.routes.js - נתיבי ניהול משתמשים
// כתובות בבסיס: /api/users
// קריאה/יצירה/מחיקה דורשות auth+admin, עדכון פרופיל דורש רק auth
// ============================================================

const router = require('express').Router()
const auth = require('../middleware/auth.middleware')   // בודק אם מחובר
const admin = require('../middleware/role.middleware')  // בודק אם אדמין
const { getAll, create, remove, updateProfile, verifyPassword, changePassword } = require('../controllers/user.controller')

router.get('/',    auth, admin, getAll)                  // GET    /api/users          - רשימת כל המשתמשים (אדמין בלבד)
router.post('/',   auth, admin, create)                  // POST   /api/users          - יצירת משתמש חדש (אדמין בלבד)
router.post('/verify-password', auth, verifyPassword)   // POST   /api/users/verify-password - אימות סיסמה נוכחית
router.put('/profile', auth, updateProfile)             // PUT    /api/users/profile  - עדכון שם/אימייל/סיסמה
router.put('/change-password', auth, changePassword)    // PUT    /api/users/change-password - שינוי סיסמה בלבד
router.delete('/:id', auth, admin, remove)              // DELETE /api/users/:id      - מחיקת משתמש (אדמין בלבד)

module.exports = router
