const db = require('../dal/database')

const getVisitsByWard = async (wardId) => {
  const visits = await db.query(
    'SELECT * FROM visits WHERE wardId = ? ORDER BY date DESC',
    [wardId]
  )
  return visits.map(v => ({
    wardId: v.wardId,
    controllerId: v.controllerId,
    controllerName: v.controllerName,
    date: v.date,
    notes: v.notes,
    receiptUrl: v.receiptUrl,
    createdAt: v.createdAt
  }))
}

const createVisit = async (wardId, controllerId, controllerName, date, notes, receiptFilename) => {
  const receiptUrl = receiptFilename ? `/uploads/receipts/${receiptFilename}` : null
  
  await db.execute(
    'INSERT INTO visits (wardId, controllerId, controllerName, date, notes, receiptUrl) VALUES (?, ?, ?, ?, ?, ?)',
    [wardId, controllerId, controllerName, date, notes, receiptUrl]
  )
  
  const visit = await db.queryOne(
    'SELECT * FROM visits WHERE wardId = ? AND controllerId = ? AND date = ?',
    [wardId, controllerId, date]
  )
  
  return {
    wardId: visit.wardId,
    controllerId: visit.controllerId,
    controllerName: visit.controllerName,
    date: visit.date,
    notes: visit.notes,
    receiptUrl: visit.receiptUrl,
    createdAt: visit.createdAt
  }
}

module.exports = { getVisitsByWard, createVisit }
