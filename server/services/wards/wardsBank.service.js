// ============================================================
// wardsBank.service.js - שכבת גישה לטבלת wards_bank_acount
// מכילה פרטי בנק: שם בנק, סניף, מספר חשבון, יתרה ביום מינוי
// ============================================================

const pool = require('../../config/db.config')

const getById = async (idAshla) => {
  const [[row]] = await pool.query('SELECT * FROM wards_bank_acount WHERE id_ashla = ?', [idAshla])
  return row
}

const create = async (idAshla, data = {}) => {
  // נוצר עם ברירות מחדל - סניף=0, יתרה=0, שם בנק וחשבון "לא צוין" אם לא סופקו
  await pool.query(
    'INSERT INTO wards_bank_acount (id_ashla, bank_name, branch, account_number, Balance_day_appointment) VALUES (?, ?, 0, ?, 0)',
    [idAshla, data.bankName || 'לא צוין', data.accountNumber || 'לא צוין']
  )
}

const update = async (idAshla, data) => {
  await pool.query(
    'UPDATE wards_bank_acount SET bank_name=?, branch=?, account_number=?, Balance_day_appointment=? WHERE id_ashla=?',
    [data.bankName, data.branchNumber || null, data.accountNumber, data.balanceDayAppointment || null, idAshla]
  )
}

module.exports = { getById, create, update }
