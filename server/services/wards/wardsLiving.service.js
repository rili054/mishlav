const pool = require('../../config/db.config')

/**
 * שכבת גישה לטבלת wards_living
 * מכילה מידע מגורים: כתובת, עיר, סוג מגורים
 */

// קריאה לפי ת.ז. אשל"א
const getById = async (idAshla) => {
  const [[row]] = await pool.query('SELECT * FROM wards_living WHERE id_ashla = ?', [idAshla])
  return row
}

// יצירת רשומת מגורים חדשה
const create = async (idAshla, data = {}) => {
  await pool.query(
    'INSERT INTO wards_living (id_ashla, type_residence, name_institution, address, city) VALUES (?, ?, ?, ?, ?)',
    [
      idAshla,
      data.typeResidence || 'לא צוין',
      data.nameInstitution,
      data.address || 'לא צוין',
      data.city || 'לא צוין'
    ]
  )
}

// עדכון מידע מגורים
const update = async (idAshla, data) => {
  await pool.query(
    'UPDATE wards_living SET type_residence=?, name_institution=?, address=?, city=? WHERE id_ashla=?',
    [data.typeResidence, data.nameInstitution, data.address, data.city, idAshla]
  )
}

module.exports = { getById, create, update }
