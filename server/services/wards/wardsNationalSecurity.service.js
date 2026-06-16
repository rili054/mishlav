const db = require('../../dal/database')

const getById = async (idAshla) => {
  return await db.queryOne('SELECT * FROM wards_national_security WHERE id_ashla = ?', [idAshla])
}

const create = async (idAshla, data = {}) => {
  await db.execute(
    'INSERT INTO wards_national_security (id_ashla, brunch_care, allowances_type, allowances_amount) VALUES (?, ?, ?, 0)',
    [idAshla, data.branchCare || 'לא צוין', data.allowancesType || 'לא צוין']
  )
}

const update = async (idAshla, data) => {
  await db.execute(
    'UPDATE wards_national_security SET brunch_care=?, allowances_type=?, allowances_amount=? WHERE id_ashla=?',
    [data.branchCare, data.allowancesType, data.allowancesAmount || null, idAshla]
  )
}

module.exports = { getById, create, update }
