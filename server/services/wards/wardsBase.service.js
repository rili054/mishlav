// ============================================================
// wardsBase.service.js - שכבת גישה לטבלת wards_base
// מכילה מידע בסיסי על האשל"א: שם, ת.ז., מס' תיק, תאריך לידה, סטטוס
// ============================================================

const pool = require('../../config/db.config')

const getAll = async () => {
  const [rows] = await pool.query('SELECT * FROM wards_base') // שולף את כל האשל"ות
  return rows
}

const getById = async (id) => {
  const [[row]] = await pool.query('SELECT * FROM wards_base WHERE id_ashla = ?', [id]) // שולף אחד לפי ת.ז.
  return row
}

const create = async (idAshla, firstName, lastName, caseNumber = 0) => {
  if (!idAshla) throw new Error('מספר תעודת זהות חובה') // ולידציה לפני כניסה לDB

  await pool.query(
    'INSERT INTO wards_base (id_ashla, first_name, last_name, case_nmber) VALUES (?, ?, ?, ?)',
    [idAshla, firstName, lastName, caseNumber]
  )

  return await getById(idAshla) // מחזיר את הרשומה שנוצרה
}

const update = async (id, data) => {
  await pool.query(
    'UPDATE wards_base SET first_name=?, last_name=?, case_nmber=?, birth_date=?, status=? WHERE id_ashla=?',
    [data.firstName, data.lastName, data.caseNumber, data.birthDate || null, data.status, id]
  )

  return await getById(id) // מחזיר את הרשומה המעודכנת
}

const remove = async (id) => {
  await pool.query('DELETE FROM wards_base WHERE id_ashla = ?', [id]) // CASCADE ימחק גם מהטבלאות הקשורות
}

module.exports = { getAll, getById, create, update, remove }
