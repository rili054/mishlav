const wardService = require('../../services/wards/usingAFewTables.service')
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

module.exports = { 
  getAll, 
  create, 
  remove 
}
