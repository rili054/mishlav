const authService = require('../services/auth.service')
const { verifyToken } = require('../config/jwt.config')

const COOKIE_OPTS = { httpOnly: true, sameSite: 'strict', maxAge: 24 * 60 * 60 * 1000 }

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body
    const { token, user } = await authService.authenticateUser(email, password)
    res.cookie('token', token, COOKIE_OPTS)
    res.json({ user })
  } catch (err) {
    res.status(401).json({ message: err.message })
  }
}

const me = async (req, res) => {
  const token = req.cookies?.token
  if (!token) return res.status(401).json({ message: 'לא מחובר' })
  try {
    const payload = verifyToken(token)
    const user = await authService.getUserById(payload.id)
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
