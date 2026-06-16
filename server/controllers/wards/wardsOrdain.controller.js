const wardsOrdainService = require('../../services/wards/wardsOrdain.service')

const getOne = async (req, res, next) => {
  try {
    const ordain = await wardsOrdainService.getById(req.params.id)
    if (!ordain) return res.status(404).json({ message: 'מידע מינוי לא נמצא' })
    res.json(ordain)
  } catch (err) { next(err) }
}

const update = async (req, res, next) => {
  try {
    await wardsOrdainService.update(req.params.id, req.body)
    res.json({ message: 'מידע מינוי עודכן' })
  } catch (err) { next(err) }
}

module.exports = { getOne, update }
