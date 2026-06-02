const { verifyToken } = require('../config/jwt.config')

module.exports = (req, res, next) => {
  const token = req.cookies?.token
  if (!token) return res.status(401).json({ message: 'לא מחובר' })
  try {
    req.user = verifyToken(token)
    next()
  } catch {
    res.status(401).json({ message: 'טוקן לא תקין' })
  }
}
