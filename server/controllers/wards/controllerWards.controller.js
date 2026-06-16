const controllerWardsService = require('../../services/wards/controllerWards.service')

const getByWardId = async (req, res, next) => {
  try {
    const controllers = await controllerWardsService.getAllByWardId(req.params.wardId)
    res.json(controllers)
  } catch (err) { next(err) }
}

const assign = async (req, res, next) => {
  try {
    const { wardId, controllerId } = req.body
    await controllerWardsService.assign(wardId, controllerId)
    res.json({ message: 'הוקצה בהצלחה' })
  } catch (err) {
    if (err.message.includes('כבר')) {
      return res.status(409).json({ message: err.message })
    }
    next(err)
  }
}

const unassign = async (req, res, next) => {
  try {
    const { wardId, controllerId } = req.body
    await controllerWardsService.unassign(wardId, controllerId)
    res.json({ message: 'הקצאה בוטלה' })
  } catch (err) { next(err) }
}

module.exports = { getByWardId, assign, unassign }
