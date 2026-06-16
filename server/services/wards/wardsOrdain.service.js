// ============================================================
// wardsOrdain.service.js - שכבת גישה לטבלת wards_ordain
// מכילה פרטי מינוי: תאריך מינוי, סוג, זמניות, פקח, עו"ד, תיק בית משפט
// ============================================================

const pool = require('../../config/db.config')

const getById = async (idAshla) => {
  const [[row]] = await pool.query('SELECT * FROM wardsֹֹֹֹֹ_ordain WHERE id_ashla = ?', [idAshla])
  return row
}

const create = async (idAshla, data = {}) => {
  // נוצר עם תאריך מינוי=היום, is_temporary=false, שאר השדות "לא צוין" אם לא סופקו
  await pool.query(
    'INSERT INTO wardsֹֹֹֹֹ_ordain (id_ashla, ordain_date, type_ordain, is_temporary, Inspector, attorney, court_case) VALUES (?, NOW(), ?, FALSE, ?, ?, ?)',
    [idAshla, data.typeOrdain || 'לא צוין', data.inspector || 'לא צוין', data.attorney || 'לא צוין', data.courtCase || 'לא צוין']
  )
}

const update = async (idAshla, data) => {
  await pool.query(
    'UPDATE wardsֹֹֹֹֹ_ordain SET ordain_date=?, type_ordain=?, is_temporary=?, Inspector=?, attorney=?, court_case=? WHERE id_ashla=?',
    [data.ordainDate || null, data.typeOrdain, data.isTemporary || false, data.inspector, data.attorney, data.courtCase, idAshla]
  )
}

module.exports = { getById, create, update }
