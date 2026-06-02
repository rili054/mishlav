const bcrypt = require('bcrypt')
const { readDB } = require('../config/db.config')
const { signToken, verifyToken } = require('../config/jwt.config')

const COOKIE_OPTS = {
  httpOnly: true,
  sameSite: 'strict',
  maxAge: 24 * 60 * 60 * 1000
}

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body
    const db = readDB()
    const user = db.users.find(u => u.email === email)
    if (!user) return res.status(401).json({ message: 'משתמש לא נמצא' })
    const valid = await bcrypt.compare(password, user.password)
    if (!valid) return res.status(401).json({ message: 'סיסמה שגויה' })
    const { password: _, ...safe } = user
    const token = signToken({ id: user.id, role: user.role, name: user.name })
    res.cookie('token', token, COOKIE_OPTS)
    res.json({ user: safe })
  } catch (err) { next(err) }
}

const me = (req, res) => {
  const token = req.cookies?.token
  if (!token) return res.status(401).json({ message: 'לא מחובר' })
  try {
    const payload = verifyToken(token)
    const db = readDB()
    const user = db.users.find(u => u.id === payload.id)
    if (!user) return res.status(401).json({ message: 'משתמש לא נמצא' })
    const { password: _, ...safe } = user
    res.json(safe)
  } catch {
    res.status(401).json({ message: 'טוקן לא תקין' })
  }
}

const logout = (req, res) => {
  res.clearCookie('token')
  res.json({ message: 'התנתקת בהצלחה' })
}

module.exports = { login, me, logout }
