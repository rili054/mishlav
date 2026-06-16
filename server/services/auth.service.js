// ============================================================
// auth.service.js - לוגיקת התחברות
// כאן יושבת הלוגיקה: שליפת משתמש, השוואת סיסמה, יצירת טוקן
// ============================================================

const bcrypt = require('bcrypt')
const pool = require('../config/db.config')
const { signToken } = require('../config/jwt.config')

const authenticateUser = async (email, password) => {
  // שולף את המשתמש יחד עם הסיסמה המוצפנת מטבלת password_table (JOIN)
  const [[user]] = await pool.query(
    `SELECT u.*, pt.hash_password AS hash
     FROM users u
     LEFT JOIN password_table pt ON u.id = pt.user_id
     WHERE u.email = ?`,
    [email]
  )

  if (!user) throw new Error('משתמש לא נמצא')       // אימייל לא קיים
  if (!user.hash) throw new Error('סיסמה לא נמצאה') // קיים משתמש בלי סיסמה (בעיית נתונים)

  const valid = await bcrypt.compare(password, user.hash) // משווה סיסמה גולמית לhash המאוחסן
  if (!valid) throw new Error('סיסמה שגויה')

  // יוצר טוקן עם id, תפקיד ושם - אלו יהיו זמינים ב-req.user בכל בקשה מאומתת
  const token = signToken({ id: user.id, role: user.role, name: user.name })
  return {
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role }
  }
}

const getUserById = async (userId) => {
  const [[user]] = await pool.query('SELECT id, name, email, role FROM users WHERE id = ?', [userId])
  if (!user) throw new Error('משתמש לא נמצא')
  return user // מחזיר פרטים עדכניים (שימושי אחרי עדכון פרופיל)
}

module.exports = { authenticateUser, getUserById }
