// ============================================================
// auth.controller.js - קונטרולר התחברות
// מקבל בקשות מהראוטר, קורא לservice ומחזיר תשובה לקליינט
// ============================================================

const authService = require('../services/auth.service')
const { verifyToken } = require('../config/jwt.config')

const COOKIE_OPTS = { httpOnly: true, sameSite: 'strict', maxAge: 24 * 60 * 60 * 1000 } // הגדרות עוגייה: לא נגיש ל-JS, תקף 24 שעות

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body                      // שולף אימייל וסיסמה מגוף הבקשה
    const { token, user } = await authService.authenticateUser(email, password) // שולח לservice לאימות
    res.cookie('token', token, COOKIE_OPTS)                   // שומר את הטוקן בעוגייה (לא נגיש ל-JS - בטוח יותר)
    res.json({ user })                                        // מחזיר את פרטי המשתמש לקליינט
  } catch (err) {
    res.status(401).json({ message: err.message })            // אימות נכשל - מחזיר 401
  }
}

const me = async (req, res) => {
  const token = req.cookies?.token                            // שולף טוקן מהעוגייה
  if (!token) return res.status(401).json({ message: 'לא מחובר' }) // אין טוקן - לא מחובר
  try {
    const payload = verifyToken(token)                        // מפענח את הטוקן לקבלת ה-id
    const user = await authService.getUserById(payload.id)   // שולף פרטי משתמש עדכניים מה-DB
    res.json(user)                                            // מחזיר את פרטי המשתמש
  } catch {
    res.status(401).json({ message: 'טוקן לא תקין' })        // הטוקן פקע או שונה
  }
}

const logout = (req, res) => {
  res.clearCookie('token')                                    // מוחק את העוגייה מהדפדפן
  res.json({ message: 'התנתקת בהצלחה' })
}

module.exports = { login, me, logout }
