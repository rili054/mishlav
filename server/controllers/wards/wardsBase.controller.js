const wardsBaseService = require('../../services/wards/wardsBase.service')

const getAll = async (req, res, next) => {
  try {
    const wards = await wardsBaseService.getAll()
    res.json(wards)
  } catch (err) { next(err) }
}

const getOne = async (req, res, next) => {
  try {
    const ward = await wardsBaseService.getById(req.params.id)
    if (!ward) return res.status(404).json({ message: 'אשל"א לא נמצאת' })
    res.json(ward)
  } catch (err) { next(err) }
}

const update = async (req, res, next) => {
  try {
    const ward = await wardsBaseService.update(req.params.id, req.body)
    res.json(ward)
  } catch (err) { next(err) }
}

module.exports = { getAll, getOne, update }
