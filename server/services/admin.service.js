const pool = require('../config/db.config')

const getAdminStats = async () => {
  const [[{ wardsCount }]] = await pool.query('SELECT COUNT(*) AS wardsCount FROM wards_base')
  const [[{ controllersCount }]] = await pool.query("SELECT COUNT(*) AS controllersCount FROM users WHERE role = 'controller'")
  const [[{ visitsThisMonth }]] = await pool.query(
    'SELECT COUNT(*) AS visitsThisMonth FROM visits WHERE MONTH(createdAt) = MONTH(NOW()) AND YEAR(createdAt) = YEAR(NOW())'
  )
  const [[{ receiptsCount }]] = await pool.query('SELECT COUNT(*) AS receiptsCount FROM visits WHERE receiptUrl IS NOT NULL')
  
  return { wardsCount, controllersCount, visitsThisMonth, receiptsCount }
}

module.exports = { getAdminStats }
