const bcrypt = require('bcrypt')
const pool = require('../config/db.config')

const getAll = async (req, res, next) => {
  try {
    const [users] = await pool.query('SELECT id, name, email, role, created_at FROM users')
    res.json(users)
  } catch (err) { next(err) }
}



const create = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body
    const [[exists]] = await pool.query('SELECT id FROM users WHERE email = ?', [email])
    if (exists) return res.status(409).json({ message: 'אימייל כבר קיים' })
    const [result] = await pool.query(
      `INSERT INTO users (name, email, role) VALUES (?, ?, ?)`,
      [name, email, role || 'controller']
    )
    const hashed = await bcrypt.hash(password, 10)
    await pool.query('INSERT INTO password_table (user_id, hash_password) VALUES (?, ?)', [result.insertId, hashed])
    const [[user]] = await pool.query('SELECT id, name, email, role FROM users WHERE id = ?', [result.insertId])
    res.status(201).json(user)
  } catch (err) { next(err) }
}

const remove = async (req, res, next) => {
  try {
    await pool.query('DELETE FROM users WHERE id = ?', [req.params.id])
    res.json({ message: 'משתמש נמחק' })
  } catch (err) { next(err) }
}

module.exports = { getAll, create, remove }
