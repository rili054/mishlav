const bcrypt = require('bcrypt')
const pool = require('../config/db.config')

const getAllUsers = async () => {
  const [users] = await pool.query('SELECT id, name, email, role, created_at FROM users')
  return users
}

const createUser = async (id, name, email, password, role) => {
  if (!id) throw new Error('תעודת זהות חובה')
  
  const [[exists]] = await pool.query('SELECT id FROM users WHERE email = ? OR id = ?', [email, id])
  if (exists) throw new Error('אימייל או תעודת זהות כבר קיימים')
  
  await pool.query(
    `INSERT INTO users (id, name, email, role) VALUES (?, ?, ?, ?)`,
    [id, name, email, role || 'controller']
  )
  const hashed = await bcrypt.hash(password, 10)
  await pool.query('INSERT INTO password_table (user_id, hash_password) VALUES (?, ?)', [id, hashed])
  
  const [[user]] = await pool.query('SELECT id, name, email, role FROM users WHERE id = ?', [id])
  return user
}

const deleteUser = async (userId) => {
  await pool.query('DELETE FROM users WHERE id = ?', [userId])
}

const updateUserProfile = async (userId, name, email, currentPassword, newPassword) => {
  if (newPassword) {
    const [[user]] = await pool.query(
      'SELECT pt.hash_password FROM users u JOIN password_table pt ON u.id = pt.user_id WHERE u.id = ?',
      [userId]
    )
    if (!user) throw new Error('משתמש לא נמצא')
    
    const validPassword = await bcrypt.compare(currentPassword, user.hash_password)
    if (!validPassword) throw new Error('סיסמה נוכחית שגויה')
    
    const hashed = await bcrypt.hash(newPassword, 10)
    await pool.query('UPDATE password_table SET hash_password = ? WHERE user_id = ?', [hashed, userId])
  }
  
  await pool.query('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, userId])
  
  const [[updated]] = await pool.query('SELECT id, name, email, role FROM users WHERE id = ?', [userId])
  return updated
}

module.exports = { getAllUsers, createUser, deleteUser, updateUserProfile }
