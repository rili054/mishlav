const db = require('../../dal/database')

const findAllByWardId = async (wardId) => {
  return await db.query(
    `SELECT u.id, u.name, u.email, cw.assignedAt 
     FROM controller_wards cw
     JOIN users u ON cw.controllerId = u.id
     WHERE cw.wardId = ?`,
    [wardId]
  )
}

const findExisting = async (controllerId, wardId) => {
  return await db.queryOne(
    'SELECT controllerId FROM controller_wards WHERE controllerId = ? AND wardId = ?',
    [controllerId, wardId]
  )
}

const insert = async (controllerId, wardId) => {
  await db.execute(
    'INSERT INTO controller_wards (controllerId, wardId, assignedAt) VALUES (?, ?, NOW())',
    [controllerId, wardId]
  )
}

const deleteByIds = async (controllerId, wardId) => {
  await db.execute(
    'DELETE FROM controller_wards WHERE controllerId = ? AND wardId = ?',
    [controllerId, wardId]
  )
}

const deleteByWardId = async (wardId) => {
  await db.execute('DELETE FROM controller_wards WHERE wardId = ?', [wardId])
}

module.exports = { findAllByWardId, findExisting, insert, deleteByIds, deleteByWardId }
