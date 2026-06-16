const db = require('../../dal/database')

/**
 * Models Layer - שכבת הנתונים
 * כאן מתבצעות רק שאילתות SQL טהורות
 * אין כאן לוגיקה עסקית - רק גישה לבסיס הנתונים
 */

const findAll = async () => {
  return await db.query('SELECT * FROM wards_base')
}

const findById = async (id) => {
  return await db.queryOne('SELECT * FROM wards_base WHERE id_ashla = ?', [id])
}

const insert = async (idAshla, firstName, lastName, caseNumber = 0) => {
  await db.execute(
    'INSERT INTO wards_base (id_ashla, first_name, last_name, case_number) VALUES (?, ?, ?, ?)',
    [idAshla, firstName, lastName, caseNumber]
  )
  return await findById(idAshla)
}

const updateById = async (id, data) => {
  await db.execute(
    'UPDATE wards_base SET first_name=?, last_name=?, case_number=?, birth_date=?, status=? WHERE id_ashla=?',
    [data.firstName, data.lastName, data.caseNumber, data.birthDate || null, data.status, id]
  )
  return await findById(id)
}

const deleteById = async (id) => {
  await db.execute('DELETE FROM wards_base WHERE id_ashla = ?', [id])
}

module.exports = { findAll, findById, insert, updateById, deleteById }
