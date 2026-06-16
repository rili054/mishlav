const db = require('../dal/database')

const findByWardId = async (wardId) => {
  return await db.query(
    'SELECT * FROM visits WHERE wardId = ? ORDER BY date DESC',
    [wardId]
  )
}

const insert = async (wardId, controllerId, controllerName, date, notes, receiptUrl) => {
  await db.execute(
    'INSERT INTO visits (wardId, controllerId, controllerName, date, notes, receiptUrl) VALUES (?, ?, ?, ?, ?, ?)',
    [wardId, controllerId, controllerName, date, notes, receiptUrl]
  )
}

const findByDetails = async (wardId, controllerId, date) => {
  return await db.queryOne(
    'SELECT * FROM visits WHERE wardId = ? AND controllerId = ? AND date = ?',
    [wardId, controllerId, date]
  )
}

module.exports = { findByWardId, insert, findByDetails }
