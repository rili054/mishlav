const router = require('express').Router()
const auth = require('../middleware/auth.middleware')
const admin = require('../middleware/role.middleware')
const pool = require('../config/db.config')

router.get('/stats', auth, admin, async (req, res, next) => {
  try {
    const [[{ wardsCount }]]       = await pool.query('SELECT COUNT(*) AS wardsCount FROM wards_base')
    const [[{ controllersCount }]] = await pool.query("SELECT COUNT(*) AS controllersCount FROM users WHERE role = 'controller'")
    const [[{ visitsThisMonth }]]  = await pool.query(
      'SELECT COUNT(*) AS visitsThisMonth FROM visits WHERE MONTH(created_at) = MONTH(NOW()) AND YEAR(created_at) = YEAR(NOW())'
    )
    const [[{ receiptsCount }]]    = await pool.query('SELECT COUNT(*) AS receiptsCount FROM visits WHERE receipt_url IS NOT NULL')
    res.json({ wardsCount, controllersCount, visitsThisMonth, receiptsCount })
  } catch (err) { next(err) }
})

module.exports = router
