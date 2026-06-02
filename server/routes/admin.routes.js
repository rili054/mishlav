const router = require('express').Router()
const auth = require('../middleware/auth.middleware')
const admin = require('../middleware/role.middleware')
const { readDB } = require('../config/db.config')

router.get('/stats', auth, admin, (req, res, next) => {
  try {
    const db = readDB()
    const now = new Date()
    const visitsThisMonth = db.visits.filter(v => {
      const d = new Date(v.createdAt)
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
    }).length
    res.json({
      wardsCount: db.wards.length,
      controllersCount: db.users.filter(u => u.role === 'controller').length,
      visitsThisMonth,
      receiptsCount: db.visits.filter(v => v.receiptUrl).length
    })
  } catch (err) { next(err) }
})

module.exports = router
