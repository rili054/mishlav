const wardService = require('../../services/wards')
const documentsService = require('../../services/wards/documents.service')
const controllerWardsService = require('../../services/wards/controllerWards.service')

const getAll = async (req, res, next) => {
  try {
    const wards = await wardService.getAllWards(req.user.id, req.user.role)
    res.json(wards)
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

const remove = async (req, res, next) => {
  try {
    await wardService.deleteWard(req.params.id)
    res.json({ message: 'נמחק' })
  } catch (err) { next(err) }
}

const uploadDocument = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'לא הועלה קובץ' })
    const doc = await documentsService.create(req.body.wardId, req.file.originalname)
    res.status(201).json(doc)
  } catch (err) { next(err) }
}

const assignController = async (req, res, next) => {
  try {
    const { controllerId } = req.body
    await controllerWardsService.assign(req.params.id, controllerId)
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
    await controllerWardsService.unassign(req.params.id, controllerId)
    res.json({ message: 'הקצאה בוטלה' })
  } catch (err) { next(err) }
}

const getControllers = async (req, res, next) => {
  try {
    const controllers = await controllerWardsService.getAllByWardId(req.params.id)
    res.json(controllers)
  } catch (err) { next(err) }
}

module.exports = { getAll, create, remove, uploadDocument, assignController, unassignController, getControllers }
