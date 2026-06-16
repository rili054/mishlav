// ============================================================
// admin.controller.js - קונטרולר לוח ניהול
// מחזיר סטטיסטיקות כלליות למנהל המערכת
// ============================================================

const adminService = require('../services/admin.service')

const getStats = async (req, res, next) => {
  try {
    const stats = await adminService.getAdminStats() // שולח לservice לחישוב הנתונים
    res.json(stats) // מחזיר: מספר אשל"ות, בקרים, ביקורים החודש, קבלות
  } catch (err) { next(err) }
}

module.exports = { getStats }
