// ============================================================
// visit.model.js - שאילתות SQL של ביקורים
// שכבה הכי נמוכה - רק שאילתות גולמיות
// ============================================================

const pool = require('../config/db.config')

const findByWardId = (wardId) =>
  pool.query('SELECT * FROM visits WHERE wardId = ? ORDER BY date DESC', [wardId]) // ממוין מהחדש לישן
    .then(([rows]) => rows)

const insert = (wardId, controllerId, controllerName, date, notes, receiptUrl) =>
  pool.query(
    'INSERT INTO visits (wardId, controllerId, controllerName, date, notes, receiptUrl) VALUES (?, ?, ?, ?, ?, ?)',
    [wardId, controllerId, controllerName, date, notes, receiptUrl]
  )

const findOne = (wardId, controllerId, date) =>
  pool.query(
    'SELECT * FROM visits WHERE wardId = ? AND controllerId = ? AND date = ?',
    [wardId, controllerId, date]
  ).then(([[row]]) => row) // שולף ביקור ספציפי אחרי יצירה כדי להחזיר אותו

module.exports = { findByWardId, insert, findOne }
