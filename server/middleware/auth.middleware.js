// ============================================================
// auth.middleware.js - שומר הכניסה (אימות טוקן)
// עוצר כל בקשה שלא כוללת טוקן תקף - אם יש טוקן, מוסיף את המשתמש ל-req.user
// ============================================================

const { verifyToken } = require('../config/jwt.config')

module.exports = (req, res, next) => {
  const token = req.cookies?.token           // שולף את הטוקן מהעוגיות
  if (!token) return res.status(401).json({ message: 'לא מחובר' }) // אין טוקן - חסום
  try {
    req.user = verifyToken(token) // מפענח את הטוקן ושומר את פרטי המשתמש (id, role, name) ב-req.user
    next()                        // הכל תקין - עבור לשנייה הבאה
  } catch {
    res.status(401).json({ message: 'טוקן לא תקין' }) // הטוקן פקע או סויפון - חסום
  }
}
