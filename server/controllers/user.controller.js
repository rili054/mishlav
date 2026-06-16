// ============================================================
// user.controller.js - קונטרולר משתמשים
// אחראי על קריאה/יצירה/מחיקה/עדכון משתמשים
// מקבל בקשה מהראוטר, שולח לservice, ומחזיר תשובה
// ============================================================

const userService = require('../services/user.service')
const bcrypt = require('bcrypt')
const pool = require('../config/db.config')

const getAll = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers() // מביא את כל המשתמשים מה-service
    res.json(users)
  } catch (err) { next(err) } // מעביר שגיאה ל-error middleware
}

const create = async (req, res, next) => {
  try {
    const { id, name, email, password, role } = req.body           // שולף נתוני המשתמש החדש
    const user = await userService.createUser(id, name, email, password, role) // שולח לservice ליצירה
    res.status(201).json(user)                                      // 201 = נוצר בהצלחה
  } catch (err) {
    if (err.message.includes('כבר קיימ')) {
      return res.status(409).json({ message: err.message })         // 409 = התנגשות - משתמש קיים
    }
    if (err.message.includes('חובה')) {
      return res.status(400).json({ message: err.message })         // 400 = בקשה שגויה - חסר שדה
    }
    next(err)
  }
}

const remove = async (req, res, next) => {
  try {
    await userService.deleteUser(req.params.id) // מוחק לפי id שבנתיב (/api/users/:id)
    res.json({ message: 'משתמש נמחק' })
  } catch (err) { next(err) }
}

const updateProfile = async (req, res, next) => {
  try {
    const { name, email, currentPassword, newPassword } = req.body
    // req.user.id מגיע מה-auth middleware (הטוקן) - לא מהבקשה עצמה
    const user = await userService.updateUserProfile(req.user.id, name, email, currentPassword, newPassword)
    res.json(user) // מחזיר את הפרטים המעודכנים
  } catch (err) {
    if (err.message.includes('שגויה')) {
      return res.status(401).json({ message: err.message })         // סיסמה נוכחית שגויה
    }
    if (err.message.includes('לא נמצא')) {
      return res.status(404).json({ message: err.message })         // משתמש לא קיים
    }
    next(err)
  }
}

const verifyPassword = async (req, res, next) => {
  try {
    const [[row]] = await pool.query(
      'SELECT hash_password FROM password_table WHERE user_id = ?',
      [req.user.id] // id המשתמש המחובר מהטוקן
    )
    if (!row) return res.status(404).json({ message: 'משתמש לא נמצא' })
    const valid = await bcrypt.compare(req.body.password, row.hash_password) // משווה סיסמה גולמית לhash
    if (!valid) return res.status(401).json({ message: 'סיסמה שגויה' })
    res.json({ ok: true }) // הסיסמה נכונה
  } catch (err) { next(err) }
}

const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body
    await userService.updateUserProfile(req.user.id, undefined, undefined, currentPassword, newPassword)
    res.json({ message: 'הסיסמה שונתה בהצלחה' })
  } catch (err) {
    if (err.message.includes('שגויה')) {
      return res.status(401).json({ message: err.message })
    }
    next(err)
  }
}

module.exports = { getAll, create, remove, updateProfile, verifyPassword, changePassword }
