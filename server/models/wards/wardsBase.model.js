// ============================================================
// wardsBase.model.js - שאילתות SQL של טבלת wards_base
// שכבה הכי נמוכה - רק CRUD גולמי על הטבלה
// ============================================================

const pool = require('../../config/db.config')

const findAll = () =>
  pool.query('SELECT * FROM wards_base').then(([rows]) => rows) // כל האשל"ות

const findById = (id) =>
  pool.query('SELECT * FROM wards_base WHERE id_ashla = ?', [id]) // אשל"א ספציפי לפי ת.ז.
    .then(([[row]]) => row)

const insert = (idAshla, firstName, lastName, caseNumber) =>
  pool.query(
    'INSERT INTO wards_base (id_ashla, first_name, last_name, case_number) VALUES (?, ?, ?, ?)',
    [idAshla, firstName, lastName, caseNumber]
  )

const update = (id, data) =>
  pool.query(
    'UPDATE wards_base SET first_name=?, last_name=?, case_number=?, birth_date=?, status=? WHERE id_ashla=?',
    [data.firstName, data.lastName, data.caseNumber, data.birthDate || null, data.status, id]
  )

const remove = (id) =>
  pool.query('DELETE FROM wards_base WHERE id_ashla = ?', [id]) // CASCADE ימחק מכל הטבלאות הקשורות

module.exports = { findAll, findById, insert, update, remove }
