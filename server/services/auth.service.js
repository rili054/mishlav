const bcrypt = require('bcrypt')
const authModel = require('../models/auth.model')
const { signToken } = require('../config/jwt.config')

const authenticateUser = async (email, password) => {
  // בדיקת קיום משתמש - לוגיקה עסקית
  const user = await authModel.findUserByEmail(email)
  if (!user) throw new Error('משתמש לא נמצא')
  if (!user.hash) throw new Error('סיסמה לא נמצאה')
  
  // בדיקת סיסמה - לוגיקה עסקית
  const valid = await bcrypt.compare(password, user.hash)
  if (!valid) throw new Error('סיסמה שגויה')
  
  // יצירת טוקן - לוגיקה עסקית
  const token = signToken({ id: user.id, role: user.role, name: user.name })
  return {
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role }
  }
}

const getUserById = async (userId) => {
  const user = await authModel.findUserById(userId)
  if (!user) throw new Error('משתמש לא נמצא')
  return user
}

module.exports = { authenticateUser, getUserById }
