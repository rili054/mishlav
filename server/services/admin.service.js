// ============================================================
// admin.service.js - לוגיקת סטטיסטיקות לניהול
// מריץ 4 שאילתות מקביליות ומחזיר נתוני סיכום
// ============================================================

const pool = require('../config/db.config')

const getAdminStats = async () => {
  // סופר כמה אשל"ות קיימות בטבלה הבסיסית
  const [[{ wardsCount }]] = await pool.query('SELECT COUNT(*) AS wardsCount FROM wards_base')

  // סופר רק משתמשים עם תפקיד בקר (לא אדמינים)
  const [[{ controllersCount }]] = await pool.query("SELECT COUNT(*) AS controllersCount FROM users WHERE role = 'controller'")

  // סופר ביקורים שנוצרו בחודש ובשנה הנוכחיים
  const [[{ visitsThisMonth }]] = await pool.query(
    'SELECT COUNT(*) AS visitsThisMonth FROM visits WHERE MONTH(createdAt) = MONTH(NOW()) AND YEAR(createdAt) = YEAR(NOW())'
  )

  // סופר ביקורים שהועלתה להם קבלה (receiptUrl לא ריק)
  const [[{ receiptsCount }]] = await pool.query('SELECT COUNT(*) AS receiptsCount FROM visits WHERE receiptUrl IS NOT NULL')

  return { wardsCount, controllersCount, visitsThisMonth, receiptsCount }
}

module.exports = { getAdminStats }
