const visitModel = require('../models/visit.model')

const getVisitsByWard = async (wardId) => {
  const visits = await visitModel.findByWardId(wardId)
  
  // עיבוד ועיצוב הנתונים - לוגיקה עסקית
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
  // בניית URL לקבלה - לוגיקה עסקית
  const receiptUrl = receiptFilename ? `/uploads/receipts/${receiptFilename}` : null
  
  await visitModel.insert(wardId, controllerId, controllerName, date, notes, receiptUrl)
  
  const visit = await visitModel.findByDetails(wardId, controllerId, date)
  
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
