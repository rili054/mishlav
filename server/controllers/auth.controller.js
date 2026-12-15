const authService = require('../services/auth.service')
const { verifyToken } = require('../config/jwt.config')

const isProd = process.env.NODE_ENV === 'production'
const COOKIE_OPTS = { httpOnly: true, sameSite: isProd ? 'strict' : 'lax', secure: isProd, maxAge: 24 * 60 * 60 * 1000 }

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body
    const { token, user } = await authService.authenticateUser(email, password)
    res.cookie('token', token, COOKIE_OPTS)
    res.json({ user: { ...user, token } })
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
    res.json({ ...user, token })
  } catch {
    res.status(401).json({ message: 'טוקן לא תקין' })
  }
}

const logout = (req, res) => {
  res.clearCookie('token', COOKIE_OPTS)
  res.json({ message: 'התנתקת בהצלחה' })
}

module.exports = { login, me, logout }
