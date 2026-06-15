const bcrypt = require('bcrypt')
const pool = require('../config/db.config')
const { signToken } = require('../config/jwt.config')

const authenticateUser = async (email, password) => {
  const [[user]] = await pool.query(
    `SELECT u.*, pt.hash_password AS hash
     FROM users u
     LEFT JOIN password_table pt ON u.id = pt.user_id
     WHERE u.email = ?`,
    [email]
  )
  
  if (!user) throw new Error('משתמש לא נמצא')
  if (!user.hash) throw new Error('סיסמה לא נמצאה')
  
  const valid = await bcrypt.compare(password, user.hash)
  if (!valid) throw new Error('סיסמה שגויה')
  
  const token = signToken({ id: user.id, role: user.role, name: user.name })
  return {
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role }
  }
}

const getUserById = async (userId) => {
  const [[user]] = await pool.query('SELECT id, name, email, role FROM users WHERE id = ?', [userId])
  if (!user) throw new Error('משתמש לא נמצא')
  return user
}

module.exports = { authenticateUser, getUserById }
