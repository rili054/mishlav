// ============================================================
// admin.model.js - שאילתות SQL של סטטיסטיקות ניהול
// כל פונקציה מחזירה מספר אחד - COUNT של משהו
// ============================================================

const pool = require('../config/db.config')

const countWards = () =>
  pool.query('SELECT COUNT(*) AS wardsCount FROM wards_base') // כמה אשל"ות בסך הכל
    .then(([[row]]) => row.wardsCount)

const countControllers = () =>
  pool.query("SELECT COUNT(*) AS controllersCount FROM users WHERE role = 'controller'") // כמה בקרים (לא אדמינים)
    .then(([[row]]) => row.controllersCount)

const countVisitsThisMonth = () =>
  pool.query(
    'SELECT COUNT(*) AS visitsThisMonth FROM visits WHERE MONTH(createdAt) = MONTH(NOW()) AND YEAR(createdAt) = YEAR(NOW())'
  ).then(([[row]]) => row.visitsThisMonth) // כמה ביקורים החודש הנוכחי

const countReceipts = () =>
  pool.query('SELECT COUNT(*) AS receiptsCount FROM visits WHERE receiptUrl IS NOT NULL') // כמה ביקורים עם קבלה
    .then(([[row]]) => row.receiptsCount)

module.exports = { countWards, countControllers, countVisitsThisMonth, countReceipts }
