// ============================================================
// services/wards/index.js - לוגיקת אשל"ות ראשית
// getAllWards: מסנן לפי תפקיד המשתמש
// createWard: יוצר ב-5 טבלאות בבת אחת עם transaction
// deleteWard: מוחק (CASCADE מטפל בשאר הטבלאות)
// ============================================================

const pool = require('../../config/db.config')
const wardsBaseService = require('./wardsBase.service')
const wardsLivingService = require('./wardsLiving.service')
const wardsOrdainService = require('./wardsOrdain.service')
const wardsBankService = require('./wardsBank.service')
const wardsNationalSecurityService = require('./wardsNationalSecurity.service')

const getAllWards = async (userId, userRole) => {
  // שאילתת JOIN שמביאה פרטים מ-3 טבלאות: בסיס + מגורים + שם הבקר
  let query = `
    SELECT 
      b.id_ashla AS id,
      b.first_name AS firstName,
      b.last_name AS lastName,
      b.case_nmber AS caseNumber,
      b.status,
      l.city,
      u.name AS controllerName
    FROM wards_base b
    LEFT JOIN wards_living l ON b.id_ashla = l.id_ashla
    LEFT JOIN controller_wards cw ON b.id_ashla = cw.wardId
    LEFT JOIN users u ON cw.controllerId = u.id`

  if (userRole === 'controller') {
    // בקר רואה רק אשל"ות שמוקצות לו
    query += ` WHERE cw.controllerId = ?`
    const [rows] = await pool.query(query, [userId])
    return rows
  }

  // אדמין רואה הכל
  const [rows] = await pool.query(query)
  return rows
}

const createWard = async (idAshla, firstName, lastName, caseNumber) => {
  const conn = await pool.getConnection() // מוציא חיבור ייעודי לtransaction

  try {
    await conn.beginTransaction() // מתחיל transaction - כל הפעולות יצליחו ביחד או יבוטלו ביחד

    const base = await wardsBaseService.create(idAshla, firstName, lastName, caseNumber) // טבלה 1: פרטים בסיסיים
    await wardsLivingService.create(idAshla)            // טבלה 2: מגורים (ברירות מחדל)
    await wardsOrdainService.create(idAshla)            // טבלה 3: מינוי (ברירות מחדל)
    await wardsBankService.create(idAshla)              // טבלה 4: בנק (ברירות מחדל)
    await wardsNationalSecurityService.create(idAshla)  // טבלה 5: ביטוח לאומי (ברירות מחדל)

    await conn.commit() // הכל הצליח - שומר לDB

    return {
      id: base.id_ashla,
      firstName: base.first_name,
      lastName: base.last_name,
      caseNumber: base.case_nmber,
      birthDate: base.birth_date,
      status: base.status
    }
  } catch (err) {
    await conn.rollback() // משהו נכשל - מבטל הכל כדי לא להשאיר נתונים חלקיים
    throw err
  } finally {
    conn.release() // מחזיר את החיבור לpool בכל מקרה
  }
}

const deleteWard = async (id) => {
  await wardsBaseService.remove(id) // מחיקה מ-wards_base, CASCADE ימחק מכל הטבלאות הקשורות
}

module.exports = {
  getAllWards,
  createWard,
  deleteWard
}
