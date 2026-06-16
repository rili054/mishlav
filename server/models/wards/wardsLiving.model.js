// ============================================================
// wardsLiving.model.js - שאילתות SQL של טבלת wards_living
// פרטי מגורים: סוג מגורים, שם מוסד, כתובת, עיר
// ============================================================

const pool = require('../../config/db.config')

const findById = (idAshla) =>
  pool.query('SELECT * FROM wards_living WHERE id_ashla = ?', [idAshla]) // שולף לפי ת.ז. אשל"א
    .then(([[row]]) => row)

const insert = (idAshla, data = {}) =>
  pool.query(
    'INSERT INTO wards_living (id_ashla, type_residence, name_institution, address, city) VALUES (?, ?, ?, ?, ?)',
    [idAshla, data.typeResidence ?? 'לא צוין', data.nameInstitution ?? null, data.address ?? 'לא צוין', data.city ?? 'לא צוין']
    // ?? מחזיר את הברירת מחדל רק אם הערך הוא null/undefined (לא false/0)
  )

const update = (idAshla, data) =>
  pool.query(
    'UPDATE wards_living SET type_residence=?, name_institution=?, address=?, city=? WHERE id_ashla=?',
    [data.typeResidence, data.nameInstitution, data.address, data.city, idAshla]
  )

module.exports = { findById, insert, update }
