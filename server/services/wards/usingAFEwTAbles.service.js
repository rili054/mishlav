const wardsModel = require('../../models/wards/usingAFEwTAbles.model')
const wardsBaseService = require('./wardsBase.service')
const wardsLivingService = require('./wardsLiving.service')
const wardsOrdainService = require('./wardsOrdain.service')
const wardsBankService = require('./wardsBank.service')
const wardsNationalSecurityService = require('./wardsNationalSecurity.service')
const db = require('../../dal/database')

/**
 * Services Layer - לוגיקה עסקית מרכזית לאשל"ות
 * כאן מתבצעים חישובים, טרנזקציות, בדיקות הרשאות
 */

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
  await wardsBaseService.remove(id)
}

module.exports = { 
  getAllWards, 
  createWard, 
  deleteWard
}
