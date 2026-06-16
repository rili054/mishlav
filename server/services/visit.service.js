// ============================================================
// visit.service.js - לוגיקת ביקורים
// שליפה ויצירה של ביקורים, כולל טיפול בנתיב הקבלה
// ============================================================

const pool = require('../config/db.config')

const getVisitsByWard = async (wardId) => {
  const [visits] = await pool.query(
    'SELECT * FROM visits WHERE wardId = ? ORDER BY date DESC', // מסודר מהחדש לישן
    [wardId]
  )
  // מחזיר רק שדות רלוונטיים (לא חושף שדות פנימיים של DB)
  return visits.map(v => ({
    wardId: v.wardId,
    controllerId: v.controllerId,
    controllerName: v.controllerName,
    date: v.date,
    notes: v.notes,
    receiptUrl: v.receiptUrl,
    createdAt: v.createdAt
  }))
}

const createVisit = async (wardId, controllerId, controllerName, date, notes, receiptFilename) => {
  // אם הועלתה קבלה - בונה נתיב מלא לקובץ, אחרת null
  const receiptUrl = receiptFilename ? `/uploads/receipts/${receiptFilename}` : null

  await pool.query(
    'INSERT INTO visits (wardId, controllerId, controllerName, date, notes, receiptUrl) VALUES (?, ?, ?, ?, ?, ?)',
    [wardId, controllerId, controllerName, date, notes, receiptUrl]
  )

  // שולף את הביקור שזה עתה נוצר כדי להחזיר אותו לקליינט
  const [[visit]] = await pool.query(
    'SELECT * FROM visits WHERE wardId = ? AND controllerId = ? AND date = ?',
    [wardId, controllerId, date]
  )

  return {
    wardId: visit.wardId,
    controllerId: visit.controllerId,
    controllerName: visit.controllerName,
    date: visit.date,
    notes: visit.notes,
    receiptUrl: visit.receiptUrl,
    createdAt: visit.createdAt
  }
}

module.exports = { getVisitsByWard, createVisit }
