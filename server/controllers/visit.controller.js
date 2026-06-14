const pool = require('../config/db.config')

const getByWard = async (req, res, next) => {
  try {
    const [visits] = await pool.query(
      'SELECT * FROM visits WHERE ward_id = ? ORDER BY date DESC',
      [req.query.wardId]
    )
    res.json(visits.map(v => ({
      id: v.id, wardId: v.ward_id, controllerId: v.controller_id,
      controllerName: v.controller_name, date: v.date,
      notes: v.notes, receiptUrl: v.receipt_url, createdAt: v.created_at
    })))
  } catch (err) { next(err) }
}

const create = async (req, res, next) => {
  try {
    const receiptUrl = req.file ? `/uploads/receipts/${req.file.filename}` : null
    const [result] = await pool.query(
      'INSERT INTO visits (ward_id, controller_id, controller_name, date, notes, receipt_url) VALUES (?, ?, ?, ?, ?, ?)',
      [req.body.wardId, req.user.id, req.user.name, req.body.date, req.body.notes, receiptUrl]
    )
    const [[visit]] = await pool.query('SELECT * FROM visits WHERE id = ?', [result.insertId])
    res.status(201).json({
      id: visit.id, wardId: visit.ward_id, controllerId: visit.controller_id,
      controllerName: visit.controller_name, date: visit.date,
      notes: visit.notes, receiptUrl: visit.receipt_url, createdAt: visit.created_at
    })
  } catch (err) { next(err) }
}

module.exports = { getByWard, create }
