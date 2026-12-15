const wardsBaseModel = require('../../models/wards/wardsBase.model')


const getById = async (id) => {
  return await wardsBaseModel.findById(id)
}

const create = async (idAshla, firstName, lastName, caseNumber = 0) => {
  // בדיקת תקינות - לוגיקה עסקית
  if (!idAshla) throw new Error('מספר תעודת זהות חובה')
  if (!firstName || !lastName) throw new Error('שם פרטי ושם משפחה חובה')
  
  return await wardsBaseModel.insert(idAshla, firstName, lastName, caseNumber)
}

const update = async (id, data) => {
  const existing = await wardsBaseModel.findById(id)
  if (!existing) throw new Error('אשל"א לא נמצא')
  
  return await wardsBaseModel.updateById(id, data)
}

const remove = async (id) => {
  const existing = await wardsBaseModel.findById(id)
  if (!existing) throw new Error('אשל"א לא נמצא')
    await wardsBaseModel.deleteById(id)
}

module.exports = { getById, create, update, remove }
