const wardsNationalSecurityModel = require('../../models/wards/wardsNationalSecurity.model')

const getById = async (idAshla) => {
  return await wardsNationalSecurityModel.findById(idAshla)
}

const create = async (idAshla, data = {}) => {
  await wardsNationalSecurityModel.insert(idAshla, data)
}

const update = async (idAshla, data) => {
  const existing = await wardsNationalSecurityModel.findById(idAshla)
  if (!existing) throw new Error('פרטי ביטוח לאומי לא נמצאו')
  
  await wardsNationalSecurityModel.updateById(idAshla, data)
}

const remove = async (idAshla) => {
  await wardsNationalSecurityModel.deleteById(idAshla)
}

module.exports = { getById, create, update, remove }
