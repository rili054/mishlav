const db = require('../../dal/database')

/**
 * שכבת גישה לטבלת wards_base
 * מכילה מידע בסיסי על האשל"א: שם, ת.ז., מס' תיק
 */

const getById = async (id) => {
  return await db.queryOne('SELECT * FROM wards_base WHERE id_ashla = ?', [id])
}

const create = async (idAshla, firstName, lastName, caseNumber = 0) => {
  if (!idAshla) throw new Error('מספר תעודת זהות חובה')
  
  await db.execute(
    'INSERT INTO wards_base (id_ashla, first_name, last_name, case_number) VALUES (?, ?, ?, ?)',
    [idAshla, firstName, lastName, caseNumber]
  )
  
  return await getById(idAshla)
}

const update = async (id, data) => {
  await db.execute(
    'UPDATE wards_base SET first_name=?, last_name=?, case_number=?, birth_date=?, status=? WHERE id_ashla=?',
    [data.firstName, data.lastName, data.caseNumber, data.birthDate || null, data.status, id]
  )
  
  return await getById(id)
}

const remove = async (id) => {
  await db.execute('DELETE FROM wards_base WHERE id_ashla = ?', [id])
}

module.exports = { getById, create, update, remove }
