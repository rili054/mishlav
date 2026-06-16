// ============================================================
// controllerWards.service.js - שכבת גישה לטבלת controller_wards
// מנהלת הקצאות בין בקרים לאשל"ות (טבלת קשר רבים-לרבים)
// ============================================================

const pool = require('../../config/db.config')

// מחזיר בקר אחד (הראשון) המוקצה לאשל"א - לתצוגת כרטיסייה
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

// מחזיר את כל הבקרים המוקצים לאשל"א - לניהול הקצאות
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

// מקצה בקר לאשל"א - בודק כפילות לפני הכנסה
const assign = async (wardId, controllerId) => {
  const [[existing]] = await pool.query(
    'SELECT controllerId FROM controller_wards WHERE controllerId = ? AND wardId = ?',
    [controllerId, wardId]
  )
  if (existing) throw new Error('אשל"א כבר מוקצה לבקר זה') // מונע כפילות

  // חישוב id ידני כי אין AUTO_INCREMENT בטבלה זו
  const [[maxRow]] = await pool.query('SELECT MAX(id) AS maxId FROM controller_wards')
  const newId = (maxRow.maxId || 0) + 1

  await pool.query(
    'INSERT INTO controller_wards (id, controllerId, wardId, assignedAt) VALUES (?, ?, ?, NOW())',
    [newId, controllerId, wardId]
  )
}

// מבטל הקצאת בקר מאשל"א
const unassign = async (wardId, controllerId) => {
  await pool.query(
    'DELETE FROM controller_wards WHERE controllerId = ? AND wardId = ?',
    [controllerId, wardId]
  )
}

module.exports = { getByWardId, getAllByWardId, assign, unassign }
