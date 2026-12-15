const wardsModel = require('../../models/wards/usingAFewTables.model')
const wardsBaseService = require('./wardsBase.service')
const wardsLivingService = require('./wardsLiving.service')
const wardsOrdainService = require('./wardsOrdain.service')
const wardsBankService = require('./wardsBank.service')
const wardsNationalSecurityService = require('./wardsNationalSecurity.service')
const controllerWardsService = require('./controllerWards.service')  // ← הוסיפי את השורה הזו
const db = require('../../dal/database')
const getAllWards = async (userId, userRole) => {
  if (!userId || !userRole) throw new Error('משתמש לא מזוהה')
  return await wardsModel.findAllWithDetails(userId, userRole)
}

const createWard = async (idAshla, firstName, lastName, caseNumber) => {
  if (!idAshla) throw new Error('מספר תעודת זהות חובה')
  if (!firstName || !lastName) throw new Error('שם פרטי ושם משפחה חובה')
  
  const conn = await db.beginTransaction()
  
  try {
    const base = await wardsBaseService.create(idAshla, firstName, lastName, caseNumber)
    await wardsLivingService.create(idAshla)
    await wardsOrdainService.create(idAshla)
    await wardsBankService.create(idAshla)
    await wardsNationalSecurityService.create(idAshla)
    
    await db.commit(conn)
    
    return {
      id: base.id_ashla,
      firstName: base.first_name,
      lastName: base.last_name,
      caseNumber: base.case_number,
      birthDate: base.birth_date,
      status: base.status
    }
  } catch (err) {
    await db.rollback(conn)
    throw err
  }
}

const deleteWard = async (id) => {
  await wardsNationalSecurityService.remove(id)
  await wardsBankService.remove(id)
  await wardsOrdainService.remove(id)
  await wardsLivingService.remove(id)
  await controllerWardsService.removeByWardId(id)
  await wardsBaseService.remove(id)
}


module.exports = { 
  getAllWards, 
  createWard, 
  deleteWard
}
