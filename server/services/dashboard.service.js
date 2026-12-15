const dashboardModel = require('../models/dashboard.model')

const getDashboardStats = async () => {
  // איסוף סטטיסטיקות - לוגיקה עסקית
  const wardsCount = await dashboardModel.countWards()
  const controllersCount = await dashboardModel.countControllers()
  const visitsThisMonth = await dashboardModel.countVisitsThisMonth()
  const receiptsCount = await dashboardModel.countReceipts()
  
  return { 
    wardsCount, 
    controllersCount, 
    visitsThisMonth, 
    receiptsCount 
  }
}

module.exports = { getDashboardStats }
