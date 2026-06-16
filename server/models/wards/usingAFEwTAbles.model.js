const db = require('../../dal/database')

/**
 * Ward Model - שאילתות מורכבות עם JOIN
 */

const findAllWithDetails = async (userId, userRole) => {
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

module.exports = { findAllWithDetails }
