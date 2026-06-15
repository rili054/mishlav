const pool = require('../../config/db.config')

/**
 * שכבת גישה לטבלת wards_base
 * מכילה מידע בסיסי על האשל"א: שם, ת.ז., מס' תיק
 */

const getAll = async () => {
  const [rows] = await pool.query('SELECT * FROM wards_base')
  return rows
}

const getById = async (id) => {
  const [[row]] = await pool.query('SELECT * FROM wards_base WHERE id_ashla = ?', [id])
  return row
}

const create = async (idAshla, firstName, lastName, caseNumber = 0) => {
  if (!idAshla) throw new Error('מספר תעודת זהות חובה')
  
  await pool.query(
    'INSERT INTO wards_base (id_ashla, first_name, last_name, case_number) VALUES (?, ?, ?, ?)',
    [idAshla, firstName, lastName, caseNumber]
  )
  
  return await getById(idAshla)
}

const update = async (id, data) => {
  await pool.query(
    'UPDATE wards_base SET first_name=?, last_name=?, case_number=?, birth_date=?, status=? WHERE id_ashla=?',
    [data.firstName, data.lastName, data.caseNumber, data.birthDate || null, data.status, id]
  )
  
  return await getById(id)
}

const remove = async (id) => {
  await pool.query('DELETE FROM wards_base WHERE id_ashla = ?', [id])
}

module.exports = { getAll, getById, create, update, remove }
