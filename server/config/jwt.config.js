// ============================================================
// jwt.config.js - פונקציות עזר ל-JWT (טוקן זיהוי)
// JWT = JSON Web Token - מחרוזת מקודדת שמאחסנת מי המשתמש שמחובר
// ============================================================

const jwt = require('jsonwebtoken')
const SECRET = process.env.JWT_SECRET // מפתח סודי מ-.env לחתימה/אימות הטוקן

// יוצר טוקן חדש עם פרטי המשתמש (id, role, name) - תקף ל-24 שעות
const signToken = (payload) => jwt.sign(payload, SECRET, { expiresIn: '24h' })

// מאמת טוקן קיים - אם פקע או שונה, זורק שגיאה
const verifyToken = (token) => jwt.verify(token, SECRET)

module.exports = { signToken, verifyToken }
