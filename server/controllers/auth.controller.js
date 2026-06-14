const bcrypt = require('bcrypt')
const pool = require('../config/db.config')
const { signToken, verifyToken } = require('../config/jwt.config')

const COOKIE_OPTS = { httpOnly: true, sameSite: 'strict', maxAge: 24 * 60 * 60 * 1000 }

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body
    const [[user]] = await pool.query('SELECT u.*, p.password AS hash FROM users u JOIN user_passwords p ON u.id = p.user_id WHERE u.email = ?', [email])
    if (!user) return res.status(401).json({ message: 'משתמש לא נמצא' })
    const valid = await bcrypt.compare(password, user.hash)
    if (!valid) return res.status(401).json({ message: 'סיסמה שגויה' })
    const token = signToken({ id: user.id, role: user.role, name: user.name })
    res.cookie('token', token, COOKIE_OPTS)
    res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } })
  } catch (err) { next(err) }
}

const me = async (req, res) => {
  const token = req.cookies?.token
  if (!token) return res.status(401).json({ message: 'לא מחובר' })
  try {
    const payload = verifyToken(token)
    const [[user]] = await pool.query('SELECT id, name, email, role FROM users WHERE id = ?', [payload.id])
    if (!user) return res.status(401).json({ message: 'משתמש לא נמצא' })
    res.json(user)
  } catch {
    res.status(401).json({ message: 'טוקן לא תקין' })
  }
}

const logout = (req, res) => {
  res.clearCookie('token')
  res.json({ message: 'התנתקת בהצלחה' })
}

module.exports = { login, me, logout }
