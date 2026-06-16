const db = require('../../dal/database')
const wardsBaseService = require('./wardsBase.service')
const wardsLivingService = require('./wardsLiving.service')
const wardsOrdainService = require('./wardsOrdain.service')
const wardsBankService = require('./wardsBank.service')
const wardsNationalSecurityService = require('./wardsNationalSecurity.service')

/**
 * מחזיר רשימת אשל"ות לפי הרשאות המשתמש
 * @param {number} userId - מזהה המשתמש
 * @param {string} userRole - תפקיד (admin/controller)
 * @returns {array} רשימת אשל"ות
 */
const getAllWards = async (userId, userRole) => {
  let query = `
    SELECT 
      b.id_ashla AS id,
      b.first_name AS firstName,
      b.last_name AS lastName,
      b.case_number AS caseNumber,
      b.status,
      l.city,
      u.name AS controllerName
    FROM wards_base b
    LEFT JOIN wards_living l ON b.id_ashla = l.id_ashla
    LEFT JOIN controller_wards cw ON b.id_ashla = cw.wardId
    LEFT JOIN users u ON cw.controllerId = u.id`
  
  if (userRole === 'controller') {
    query += ` WHERE cw.controllerId = ?`
    return await db.query(query, [userId])
  }
  
  return await db.query(query)
}

/**
 * יוצר אשל"א חדש בכל 5 הטבלאות
 */
const createWard = async (idAshla, firstName, lastName, caseNumber) => {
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

/**
 * מוחק אשל"א (CASCADE)
 */
const deleteWard = async (id) => {
  await wardsBaseService.remove(id)
}

module.exports = { 
  getAllWards, 
  createWard, 
  deleteWard
}
