// ============================================================
// wardsNationalSecurity.service.js - שכבת גישה לטבלת wards_national_security
// מכילה פרטי ביטוח לאומי: סניף טיפול, סוג קצבה, סכום קצבה
// ============================================================

const pool = require('../../config/db.config')

const getById = async (idAshla) => {
  const [[row]] = await pool.query('SELECT * FROM wards_national_security WHERE id_ashla = ?', [idAshla])
  return row
}

const create = async (idAshla, data = {}) => {
  // נוצר עם ברירות מחדל - סכום=0, שאר השדות "לא צוין" אם לא סופקו
  await pool.query(
    'INSERT INTO wards_national_security (id_ashla, brunch_care, allowances_type, allowances_amount) VALUES (?, ?, ?, 0)',
    [idAshla, data.branchCare || 'לא צוין', data.allowancesType || 'לא צוין']
  )
}

const update = async (idAshla, data) => {
  await pool.query(
    'UPDATE wards_national_security SET brunch_care=?, allowances_type=?, allowances_amount=? WHERE id_ashla=?',
    [data.branchCare, data.allowancesType, data.allowancesAmount || null, idAshla]
  )
}

module.exports = { getById, create, update }
