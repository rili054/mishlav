const wardService = require('../services/ward.service')

const getAll = async (req, res, next) => {
  try {
    const wards = await wardService.getAllWards(req.user.id, req.user.role)
    res.json(wards)
  } catch (err) { next(err) }
}

const getOne = async (req, res, next) => {
  try {
    const ward = await wardService.fetchWardDetails(req.params.id)
    if (!ward) return res.status(404).json({ message: 'אשל"א לא נמצאת' })
    res.json(ward)
  } catch (err) { next(err) }
}

const create = async (req, res, next) => {
  try {
    const { idAshla, firstName, lastName, caseNumber } = req.body
    const ward = await wardService.createWard(idAshla, firstName, lastName, caseNumber)
    res.status(201).json(ward)
  } catch (err) {
    if (err.message.includes('חובה')) {
      return res.status(400).json({ message: err.message })
    }
    next(err)
  }
}

const update = async (req, res, next) => {
  try {
    const ward = await wardService.updateWard(req.params.id, req.body)
    res.json(ward)
  } catch (err) { next(err) }
}

const remove = async (req, res, next) => {
  try {
    await wardService.deleteWard(req.params.id)
    res.json({ message: 'נמחק' })
  } catch (err) { next(err) }
}

const uploadDocument = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'לא הועלה קובץ' })
    const doc = await wardService.uploadDocument(req.body.wardId, req.file.originalname)
    res.status(201).json(doc)
  } catch (err) { next(err) }
}

const assignController = async (req, res, next) => {
  try {
    const { controllerId } = req.body
    await wardService.assignWardToController(req.params.id, controllerId, req.user.id)
    res.json({ message: 'אשל"א הוקצה לבקר בהצלחה' })
  } catch (err) {
    if (err.message.includes('כבר')) {
      return res.status(409).json({ message: err.message })
    }
    next(err)
  }
}

const unassignController = async (req, res, next) => {
  try {
    const { controllerId } = req.body
    await wardService.unassignWardFromController(req.params.id, controllerId)
    res.json({ message: 'הקצאה בוטלה' })
  } catch (err) { next(err) }
}

const getControllers = async (req, res, next) => {
  try {
    const controllers = await wardService.getControllersByWard(req.params.id)
    res.json(controllers)
  } catch (err) { next(err) }
}

module.exports = { getAll, getOne, create, update, remove, uploadDocument, assignController, unassignController, getControllers }
