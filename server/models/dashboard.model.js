const db = require('../dal/database')

const countWards = async () => {
  const result = await db.queryOne('SELECT COUNT(*) AS wardsCount FROM wards_base')
  return result.wardsCount
}

const countControllers = async () => {
  const result = await db.queryOne("SELECT COUNT(*) AS controllersCount FROM users WHERE role = 'controller'")
  return result.controllersCount
}

const countVisitsThisMonth = async () => {
  const result = await db.queryOne(
    'SELECT COUNT(*) AS visitsThisMonth FROM visits WHERE MONTH(createdAt) = MONTH(NOW()) AND YEAR(createdAt) = YEAR(NOW())'
  )
  return result.visitsThisMonth
}

const countReceipts = async () => {
  const result = await db.queryOne('SELECT COUNT(*) AS receiptsCount FROM visits WHERE receiptUrl IS NOT NULL')
  return result.receiptsCount
}

module.exports = { countWards, countControllers, countVisitsThisMonth, countReceipts }
