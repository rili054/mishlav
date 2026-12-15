const wardsLivingModel = require('../../models/wards/wardsLiving.model')

const getById = async (idAshla) => {
  return await wardsLivingModel.findById(idAshla)
}

const create = async (idAshla, data = {}) => {
  await wardsLivingModel.insert(idAshla, data)
}

const update = async (idAshla, data) => {
  const existing = await wardsLivingModel.findById(idAshla)
  if (!existing) throw new Error('מידע מגורים לא נמצא')
  
  await wardsLivingModel.updateById(idAshla, data)
}

const remove = async (idAshla) => {
  await wardsLivingModel.deleteById(idAshla)
}

module.exports = { getById, create, update, remove }
