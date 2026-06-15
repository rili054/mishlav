const pool = require('../../config/db.config')

const create = async (wardId, filename) => {
  const [result] = await pool.query(
    'INSERT INTO documents (wardId, path, name, date) VALUES (?, ?, ?, NOW())',
    [wardId, filename, filename]
  )
  return { id: result.insertId, name: filename }
}

module.exports = { create }
