// ============================================================
// documents.service.js - שכבת גישה לטבלת documents
// מטפל בשמירת רשומות מסמכים שהועלו לאשל"א
// ============================================================

const pool = require('../../config/db.config')

const create = async (wardId, filename) => {
  const [result] = await pool.query(
    'INSERT INTO documents (wardId, path, name, date) VALUES (?, ?, ?, NOW())',
    [wardId, filename, filename] // path ו-name זהים - שם הקובץ
  )
  return { id: result.insertId, name: filename } // מחזיר id שנוצר ושם הקובץ
}

module.exports = { create }
