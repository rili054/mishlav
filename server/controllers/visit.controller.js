const visitService = require('../services/visit.service')

const getByWard = async (req, res, next) => {
  try {
    const visits = await visitService.getVisitsByWard(req.query.wardId)
    res.json(visits)
  } catch (err) { next(err) }
}

const create = async (req, res, next) => {
  try {
    const visit = await visitService.createVisit(
      req.body.wardId,
      req.user.id,
      req.user.name,
      req.body.date,
      req.body.notes,
      req.file?.filename
    )
    res.status(201).json(visit)
  } catch (err) { next(err) }
}

module.exports = { getByWard, create }
