const adminModel = require('../models/admin.model')

const getAdminStats = async () => {
  // איסוף סטטיסטיקות - לוגיקה עסקית
  const wardsCount = await adminModel.countWards()
  const controllersCount = await adminModel.countControllers()
  const visitsThisMonth = await adminModel.countVisitsThisMonth()
  const receiptsCount = await adminModel.countReceipts()
  
  return { 
    wardsCount, 
    controllersCount, 
    visitsThisMonth, 
    receiptsCount 
  }
}

module.exports = { getAdminStats }
