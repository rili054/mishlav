const wardsOrdainModel = require('../../models/wards/wardsOrdain.model')

const getById = async (idAshla) => {
  return await wardsOrdainModel.findById(idAshla)
}

const create = async (idAshla, data = {}) => {
  await wardsOrdainModel.insert(idAshla, data)
}

const update = async (idAshla, data) => {
  const existing = await wardsOrdainModel.findById(idAshla)
  if (!existing) throw new Error('פרטי אפוטרופסות לא נמצאו')
  
  await wardsOrdainModel.updateById(idAshla, data)
}

const remove = async (idAshla) => {
  await wardsOrdainModel.deleteById(idAshla)
}

module.exports = { getById, create, update, remove }
