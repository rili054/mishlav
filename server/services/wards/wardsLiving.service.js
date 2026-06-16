const db = require('../../dal/database')

/**
 * שכבת גישה לטבלת wards_living
 * מכילה מידע מגורים: כתובת, עיר, סוג מגורים
 */

const getById = async (idAshla) => {
  return await db.queryOne('SELECT * FROM wards_living WHERE id_ashla = ?', [idAshla])
}

const create = async (idAshla, data = {}) => {
  await db.execute(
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

const update = async (idAshla, data) => {
  await db.execute(
    'UPDATE wards_living SET type_residence=?, name_institution=?, address=?, city=? WHERE id_ashla=?',
    [data.typeResidence, data.nameInstitution, data.address, data.city, idAshla]
  )
}

module.exports = { getById, create, update }
