const wardsBaseModel = require('../../models/wards/wardsBase.model')

/**
 * Services Layer - שכבת הלוגיקה העסקית
 * כאן קורים החישובים, בדיקות ותנאים
 * השירות קורא ל-Model לביצוע שאילתות
 */

const getById = async (id) => {
  return await wardsBaseModel.findById(id)
}

const create = async (idAshla, firstName, lastName, caseNumber = 0) => {
  // בדיקת תקינות - לוגיקה עסקית
  if (!idAshla) throw new Error('מספר תעודת זהות חובה')
  if (!firstName || !lastName) throw new Error('שם פרטי ושם משפחה חובה')
  
  // קריאה ל-Model לביצוע השאילתה
  return await wardsBaseModel.insert(idAshla, firstName, lastName, caseNumber)
}

const update = async (id, data) => {
  // בדיקת קיום - לוגיקה עסקית
  const existing = await wardsBaseModel.findById(id)
  if (!existing) throw new Error('אשל"א לא נמצא')
  
  // קריאה ל-Model לביצוע השאילתה
  return await wardsBaseModel.updateById(id, data)
}

const remove = async (id) => {
  // בדיקת קיום - לוגיקה עסקית
  const existing = await wardsBaseModel.findById(id)
  if (!existing) throw new Error('אשל"א לא נמצא')
  
  // קריאה ל-Model לביצוע השאילתה
  await wardsBaseModel.deleteById(id)
}

module.exports = { getById, create, update, remove }
