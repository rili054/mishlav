const wardsBankModel = require('../../models/wards/wardsBank.model')

const getById = async (idAshla) => {
  return await wardsBankModel.findById(idAshla)
}

const create = async (idAshla, data = {}) => {
  await wardsBankModel.insert(idAshla, data)
}

const update = async (idAshla, data) => {
  const existing = await wardsBankModel.findById(idAshla)
  if (!existing) throw new Error('פרטי בנק לא נמצאו')
  
  await wardsBankModel.updateById(idAshla, data)
}

const remove = async (idAshla) => {
  await wardsBankModel.deleteById(idAshla)
}

module.exports = { getById, create, update, remove }
