const db = require('../../dal/database')

const findById = async (idAshla) => {
  return await db.queryOne('SELECT * FROM wards_bank_acount WHERE id_ashla = ?', [idAshla])
}

const insert = async (idAshla, data = {}) => {
  await db.execute(
    'INSERT INTO wards_bank_acount (id_ashla, bank_name, branch, account_number, Balance_day_appointment) VALUES (?, ?, 0, ?, 0)',
    [idAshla, data.bankName || 'לא צוין', data.accountNumber || 'לא צוין']
  )
}

const updateById = async (idAshla, data) => {
  await db.execute(
    'UPDATE wards_bank_acount SET bank_name=?, branch=?, account_number=?, Balance_day_appointment=? WHERE id_ashla=?',
    [data.bankName, data.branchNumber || null, data.accountNumber, data.balanceDayAppointment || null, idAshla]
  )
}

const deleteById = async (idAshla) => {
  await db.execute('DELETE FROM wards_bank_acount WHERE id_ashla = ?', [idAshla])
}

module.exports = { findById, insert, updateById, deleteById }
