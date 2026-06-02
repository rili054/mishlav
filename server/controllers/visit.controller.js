const { readDB, writeDB } = require('../config/db.config')
const { v4: uuid } = require('uuid')

const getByWard = (req, res, next) => {
  try {
    const visits = readDB().visits.filter(v => v.wardId === req.query.wardId)
    res.json(visits)
  } catch (err) { next(err) }
}

const create = (req, res, next) => {
  try {
    const db = readDB()
    const visit = {
      id: uuid(),
      wardId: req.body.wardId,
      date: req.body.date,
      notes: req.body.notes,
      controllerName: req.user?.name || '',
      controllerId: req.user?.id,
      receiptUrl: req.file ? `/uploads/receipts/${req.file.filename}` : null,
      createdAt: new Date().toISOString()
    }
    db.visits.push(visit)
    writeDB(db)
    res.status(201).json(visit)
  } catch (err) { next(err) }
}

module.exports = { getByWard, create }
