const db = require('../../dal/database')

const findById = async (idAshla) => {
  return await db.queryOne('SELECT * FROM wards_living WHERE id_ashla = ?', [idAshla])
}

const insert = async (idAshla, data = {}) => {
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

const updateById = async (idAshla, data) => {
  await db.execute(
    'UPDATE wards_living SET type_residence=?, name_institution=?, address=?, city=? WHERE id_ashla=?',
    [data.typeResidence, data.nameInstitution, data.address, data.city, idAshla]
  )
}

const deleteById = async (idAshla) => {
  await db.execute('DELETE FROM wards_living WHERE id_ashla = ?', [idAshla])
}

module.exports = { findById, insert, updateById, deleteById }
