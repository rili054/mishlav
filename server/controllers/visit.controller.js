const pool = require('../config/db.config')

const getByWard = async (req, res, next) => {
  try {
    const [visits] = await pool.query(
      'SELECT * FROM visits WHERE wardId = ? ORDER BY date DESC',
      [req.query.wardId]
    )
    res.json(visits.map(v => ({
      wardId: v.wardId, controllerId: v.controllerId,
      controllerName: v.controllerName, date: v.date,
      notes: v.notes, receiptUrl: v.receiptUrl, createdAt: v.createdAt
    })))
  } catch (err) { next(err) }
}

const create = async (req, res, next) => {
  try {
    const receiptUrl = req.file ? `/uploads/receipts/${req.file.filename}` : null
    await pool.query(
      'INSERT INTO visits (wardId, controllerId, controllerName, date, notes, receiptUrl) VALUES (?, ?, ?, ?, ?, ?)',
      [req.body.wardId, req.user.id, req.user.name, req.body.date, req.body.notes, receiptUrl]
    )
    const [[visit]] = await pool.query('SELECT * FROM visits WHERE wardId = ? AND controllerId = ? AND date = ?', 
      [req.body.wardId, req.user.id, req.body.date])
    res.status(201).json({
      wardId: visit.wardId, controllerId: visit.controllerId,
      controllerName: visit.controllerName, date: visit.date,
      notes: visit.notes, receiptUrl: visit.receiptUrl, createdAt: visit.createdAt
    })
  } catch (err) { next(err) }
}

module.exports = { getByWard, create }
