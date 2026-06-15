const adminService = require('../services/admin.service')

const getStats = async (req, res, next) => {
  try {
    const stats = await adminService.getAdminStats()
    res.json(stats)
  } catch (err) { next(err) }
}

module.exports = { getStats }
