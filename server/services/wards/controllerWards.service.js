const db = require('../../dal/database')

/**
 * שכבת גישה לטבלת controller_wards
 * מנהלת הקצאות בין בקרים לאשל"ות
 */

const getAllByWardId = async (wardId) => {
  return await db.query(
    `SELECT u.id, u.name, u.email, cw.assignedAt 
     FROM controller_wards cw
     JOIN users u ON cw.controllerId = u.id
     WHERE cw.wardId = ?`,
    [wardId]
  )
}

const assign = async (wardId, controllerId) => {
  const existing = await db.queryOne(
    'SELECT controllerId FROM controller_wards WHERE controllerId = ? AND wardId = ?',
    [controllerId, wardId]
  )
  
  if (existing) throw new Error('אשל"א כבר מוקצה לבקר זה')
  
  await db.execute(
    'INSERT INTO controller_wards (controllerId, wardId, assignedAt) VALUES (?, ?, NOW())',
    [controllerId, wardId]
  )
}

const unassign = async (wardId, controllerId) => {
  await db.execute(
    'DELETE FROM controller_wards WHERE controllerId = ? AND wardId = ?',
    [controllerId, wardId]
  )
}

module.exports = { getAllByWardId, assign, unassign }
