const db = require('../../dal/database')

const findById = async (idAshla) => {
  return await db.queryOne('SELECT * FROM wards_national_security WHERE id_ashla = ?', [idAshla])
}

const insert = async (idAshla, data = {}) => {
  await db.execute(
    'INSERT INTO wards_national_security (id_ashla, brunch_care, allowances_type, allowances_amount) VALUES (?, ?, ?, 0)',
    [idAshla, data.branchCare || 'לא צוין', data.allowancesType || 'לא צוין']
  )
}

const updateById = async (idAshla, data) => {
  await db.execute(
    'UPDATE wards_national_security SET brunch_care=?, allowances_type=?, allowances_amount=? WHERE id_ashla=?',
    [data.branchCare, data.allowancesType, data.allowancesAmount || null, idAshla]
  )
}

const deleteById = async (idAshla) => {
  await db.execute('DELETE FROM wards_national_security WHERE id_ashla = ?', [idAshla])
}

module.exports = { findById, insert, updateById, deleteById }
