const pool = require('../../config/db.config')

/**
 * שכבת גישה לטבלת controller_wards
 * מנהלת הקצאות בין בקרים לאשל"ות
 */

// מחזיר בקר אחד המוקצה לאשל"א
const getByWardId = async (wardId) => {
  const [[row]] = await pool.query(
    `SELECT u.name AS controller_name, u.id AS controller_id 
     FROM controller_wards cw
     JOIN users u ON cw.controllerId = u.id 
     WHERE cw.wardId = ? LIMIT 1`,
    [wardId]
  )
  return row
}

// מחזיר את כל הבקרים המוקצים לאשל"א
const getAllByWardId = async (wardId) => {
  const [rows] = await pool.query(
    `SELECT u.id, u.name, u.email, cw.assignedAt 
     FROM controller_wards cw
     JOIN users u ON cw.controllerId = u.id
     WHERE cw.wardId = ?`,
    [wardId]
  )
  return rows
}

// מקצה בקר לאשל"א
const assign = async (wardId, controllerId) => {
  // בדיקה אם כבר מוקצה
  const [[existing]] = await pool.query(
    'SELECT controllerId FROM controller_wards WHERE controllerId = ? AND wardId = ?',
    [controllerId, wardId]
  )
  
  if (existing) throw new Error('אשל"א כבר מוקצה לבקר זה')
  
  await pool.query(
    'INSERT INTO controller_wards (controllerId, wardId, assignedAt) VALUES (?, ?, NOW())',
    [controllerId, wardId]
  )
}

// מבטל הקצאה
const unassign = async (wardId, controllerId) => {
  await pool.query(
    'DELETE FROM controller_wards WHERE controllerId = ? AND wardId = ?',
    [controllerId, wardId]
  )
}

module.exports = { getByWardId, getAllByWardId, assign, unassign }
