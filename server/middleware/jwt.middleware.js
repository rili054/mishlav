const jwt = require('jsonwebtoken')

const SECRET = process.env.JWT_SECRET

// יצירת טוקן
const signToken = (payload) =>
  jwt.sign(payload, SECRET, { expiresIn: '24h' })

// אימות טוקן — middleware לשימוש על routes
const verifyToken = (req, res, next) => {
  const token = req.cookies?.token
  if (!token) return res.status(401).json({ message: 'לא מחובר' })
  try {
    req.user = jwt.verify(token, SECRET)
    next()
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'פג תוקף הטוקן, יש להתחבר מחדש' })
    }
    res.status(401).json({ message: 'טוקן לא תקין' })
  }
}

// פענוח טוקן ישיר (לשימוש בcontrollers)
const decodeToken = (token) => jwt.verify(token, SECRET)

module.exports = { signToken, verifyToken, decodeToken }
