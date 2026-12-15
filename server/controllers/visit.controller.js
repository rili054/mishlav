const visitService = require('../services/visit.service')

const getByWard = async (req, res, next) => {
  try {
    const { wardId } = req.query
    if (!wardId || isNaN(Number(wardId))) return res.status(400).json({ message: 'wardId לא תקין' })
    const visits = await visitService.getVisitsByWard(wardId)
    res.json(visits)
  } catch (err) { next(err) }
}

const create = async (req, res, next) => {
  try {
    const receiptUrls = (req.files || []).map(f => f.filename).join(',')
    const visit = await visitService.createVisit(
      req.body.wardId,
      req.user.id,
      req.user.name,
      req.body.date,
      receiptUrls || null,
      req.body
    )
    res.status(201).json(visit)
  } catch (err) { next(err) }
}

module.exports = { getByWard, create }
