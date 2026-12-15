const db = require('../../dal/database')

const findById = async (idAshla) => {
  return await db.queryOne('SELECT * FROM wardsֹֹֹֹֹ_ordain WHERE id_ashla = ?', [idAshla])
}

const insert = async (idAshla, data = {}) => {
  await db.execute(
    'INSERT INTO wardsֹֹֹֹֹ_ordain (id_ashla, ordain_date, type_ordain, is_temporary, Inspector, attorney, court_case) VALUES (?, NOW(), ?, FALSE, ?, ?, ?)',
    [idAshla, data.typeOrdain || 'לא צוין', data.inspector || 'לא צוין', data.attorney || 'לא צוין', data.courtCase || 'לא צוין']
  )
}

const updateById = async (idAshla, data) => {
  await db.execute(
    'UPDATE wardsֹֹֹֹֹ_ordain SET ordain_date=?, type_ordain=?, is_temporary=?, Inspector=?, attorney=?, court_case=? WHERE id_ashla=?',
    [data.ordainDate || null, data.typeOrdain, data.isTemporary || false, data.inspector, data.attorney, data.courtCase, idAshla]
  )
}

const deleteById = async (idAshla) => {
  await db.execute('DELETE FROM wardsֹֹֹֹֹ_ordain WHERE id_ashla = ?', [idAshla])
}

module.exports = { findById, insert, updateById, deleteById }
