const db = require('../dal/database')

const getAdminStats = async () => {
  const wardsResult = await db.queryOne('SELECT COUNT(*) AS wardsCount FROM wards_base')
  const controllersResult = await db.queryOne("SELECT COUNT(*) AS controllersCount FROM users WHERE role = 'controller'")
  const visitsResult = await db.queryOne(
    'SELECT COUNT(*) AS visitsThisMonth FROM visits WHERE MONTH(createdAt) = MONTH(NOW()) AND YEAR(createdAt) = YEAR(NOW())'
  )
  const receiptsResult = await db.queryOne('SELECT COUNT(*) AS receiptsCount FROM visits WHERE receiptUrl IS NOT NULL')
  
  return { 
    wardsCount: wardsResult.wardsCount, 
    controllersCount: controllersResult.controllersCount, 
    visitsThisMonth: visitsResult.visitsThisMonth, 
    receiptsCount: receiptsResult.receiptsCount 
  }
}

module.exports = { getAdminStats }
