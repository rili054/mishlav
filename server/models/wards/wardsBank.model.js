// ============================================================
// wardsBank.model.js - שאילתות SQL של טבלת wards_bank_acount
// פרטי בנק: שם בנק, סניף, מספר חשבון, יתרה ביום מינוי
// ============================================================

const pool = require('../../config/db.config')

const findById = (idAshla) =>
  pool.query('SELECT * FROM wards_bank_acount WHERE id_ashla = ?', [idAshla]) // שולף לפי ת.ז. אשל"א
    .then(([[row]]) => row)

const insert = (idAshla, data = {}) =>
  pool.query(
    'INSERT INTO wards_bank_acount (id_ashla, bank_name, branch, account_number, Balance_day_appointment) VALUES (?, ?, 0, ?, 0)',
    [idAshla, data.bankName || 'לא צוין', data.accountNumber || 'לא צוין']
    // branch=0 ו-Balance=0 כברירת מחדל
  )

const update = (idAshla, data) =>
  pool.query(
    'UPDATE wards_bank_acount SET bank_name=?, branch=?, account_number=?, Balance_day_appointment=? WHERE id_ashla=?',
    [data.bankName, data.branchNumber || null, data.accountNumber, data.balanceDayAppointment || null, idAshla]
  )

module.exports = { findById, insert, update }
