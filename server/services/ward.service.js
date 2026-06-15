const pool = require('../config/db.config')

const fetchWardDetails = async (id) => {
  const [[base]] = await pool.query('SELECT * FROM wards_base WHERE id_ashla = ?', [id])
  if (!base) return null
  
  const [[living]] = await pool.query('SELECT * FROM wards_living WHERE id_ashla = ?', [id])
  const [[ordain]] = await pool.query('SELECT * FROM wardsֹֹֹֹֹ_ordain WHERE id_ashla = ?', [id])
  const [[bank]] = await pool.query('SELECT * FROM wards_bank_acount WHERE id_ashla = ?', [id])
  const [[ni]] = await pool.query('SELECT * FROM wards_national_security WHERE id_ashla = ?', [id])
  const [[cw]] = await pool.query(
    `SELECT u.name AS controller_name, u.id AS controller_id FROM controller_wards cw
     JOIN users u ON cw.controllerId = u.id WHERE cw.wardId = ? LIMIT 1`, [id]
  )
  
  return {
    id: base.id_ashla,
    firstName: base.first_name,
    lastName: base.last_name,
    caseNumber: base.case_number,
    birthDate: base.birth_date,
    status: base.status,
    typeResidence: living?.type_residence,
    nameInstitution: living?.name_institution,
    address: living?.address,
    city: living?.city,
    ordainDate: ordain?.ordain_date,
    typeOrdain: ordain?.type_ordain,
    isTemporary: ordain?.is_temporary,
    inspector: ordain?.Inspector,
    attorney: ordain?.attorney,
    courtCase: ordain?.court_case,
    bankName: bank?.bank_name,
    branchNumber: bank?.branch,
    accountNumber: bank?.account_number,
    balanceDayAppointment: bank?.Balance_day_appointment,
    branchCare: ni?.brunch_care,
    allowancesType: ni?.allowances_type,
    allowancesAmount: ni?.allowances_amount,
    controllerName: cw?.controller_name,
    controllerId: cw?.controller_id
  }
}

const getAllWards = async (userId, userRole) => {
  let query = `
    SELECT b.id_ashla AS id, b.first_name AS firstName, b.last_name AS lastName,
           b.case_number AS caseNumber, b.status,
           l.city, u.name AS controllerName
    FROM wards_base b
    LEFT JOIN wards_living l ON b.id_ashla = l.id_ashla
    LEFT JOIN controller_wards cw ON b.id_ashla = cw.wardId
    LEFT JOIN users u ON cw.controllerId = u.id`
  
  // אם המשתמש הוא בקר - רק אשל"ות שהוקצו לו
  if (userRole === 'controller') {
    query += ` WHERE cw.controllerId = ?`
    const [rows] = await pool.query(query, [userId])
    return rows
  }
  
  // מנהל רואה הכל
  const [rows] = await pool.query(query)
  return rows
}

const createWard = async (idAshla, firstName, lastName, caseNumber) => {
  if (!idAshla) throw new Error('מספר תעודת זהות של האשל"א חובה')
  
  const conn = await pool.getConnection()
  try {
    await conn.beginTransaction()
    
    await conn.query(
      'INSERT INTO wards_base (id_ashla, first_name, last_name, case_number) VALUES (?, ?, ?, ?)',
      [idAshla, firstName, lastName, caseNumber || 0]
    )
    await conn.query('INSERT INTO wards_living (id_ashla, type_residence, address, city) VALUES (?, ?, ?, ?)', 
      [idAshla, 'לא צוין', 'לא צוין', 'לא צוין'])
    await conn.query('INSERT INTO wardsֹֹֹֹֹ_ordain (id_ashla, ordain_date, type_ordain, is_temporary, Inspector, attorney, court_case) VALUES (?, NOW(), ?, FALSE, ?, ?, ?)', 
      [idAshla, 'לא צוין', 'לא צוין', 'לא צוין', 'לא צוין'])
    await conn.query('INSERT INTO wards_bank_acount (id_ashla, bank_name, branch, account_number, Balance_day_appointment) VALUES (?, ?, 0, ?, 0)', 
      [idAshla, 'לא צוין', 'לא צוין'])
    await conn.query('INSERT INTO wards_national_security (id_ashla, brunch_care, allowances_type, allowances_amount) VALUES (?, ?, ?, 0)', 
      [idAshla, 'לא צוין', 'לא צוין'])
    
    await conn.commit()
    const ward = await fetchWardDetails(idAshla)
    return ward
  } catch (err) {
    await conn.rollback()
    throw err
  } finally {
    conn.release()
  }
}

const updateWard = async (id, data) => {
  const conn = await pool.getConnection()
  try {
    await conn.beginTransaction()
    
    await conn.query(`UPDATE wards_base SET first_name=?, last_name=?, case_number=?, birth_date=?, status=? WHERE id_ashla=?`,
      [data.firstName, data.lastName, data.caseNumber, data.birthDate||null, data.status, id])
    
    await conn.query(`UPDATE wards_living SET type_residence=?, name_institution=?, address=?, city=? WHERE id_ashla=?`,
      [data.typeResidence, data.nameInstitution, data.address, data.city, id])
    
    await conn.query(`UPDATE wardsֹֹֹֹֹ_ordain SET ordain_date=?, type_ordain=?, is_temporary=?, Inspector=?, attorney=?, court_case=? WHERE id_ashla=?`,
      [data.ordainDate||null, data.typeOrdain, data.isTemporary||false, data.inspector, data.attorney, data.courtCase, id])
    
    await conn.query(`UPDATE wards_bank_acount SET bank_name=?, branch=?, account_number=?, Balance_day_appointment=? WHERE id_ashla=?`,
      [data.bankName, data.branchNumber||null, data.accountNumber, data.balanceDayAppointment||null, id])
    
    await conn.query(`UPDATE wards_national_security SET brunch_care=?, allowances_type=?, allowances_amount=? WHERE id_ashla=?`,
      [data.branchCare, data.allowancesType, data.allowancesAmount||null, id])
    
    await conn.commit()
    const ward = await fetchWardDetails(id)
    return ward
  } catch (err) {
    await conn.rollback()
    throw err
  } finally {
    conn.release()
  }
}

const deleteWard = async (id) => {
  await pool.query('DELETE FROM wards_base WHERE id_ashla = ?', [id])
}

const uploadDocument = async (wardId, filename) => {
  const [result] = await pool.query(
    'INSERT INTO documents (wardId, path, name, date) VALUES (?, ?, ?, NOW())',
    [wardId, filename, filename]
  )
  return { id: result.insertId, name: filename }
}

const assignWardToController = async (wardId, controllerId, assignedBy) => {
  // בדיקה אם ההקצאה כבר קיימת
  const [[existing]] = await pool.query(
    'SELECT controllerId FROM controller_wards WHERE controllerId = ? AND wardId = ?',
    [controllerId, wardId]
  )
  
  if (existing) throw new Error('אשל"א כבר מוקצה לבקר זה')
  
  await pool.query(
    'INSERT INTO controller_wards (controllerId, wardId, assignedAt) VALUES (?, ?, NOW())',
    [controllerId, wardId]
  )
}

const unassignWardFromController = async (wardId, controllerId) => {
  await pool.query(
    'DELETE FROM controller_wards WHERE controllerId = ? AND wardId = ?',
    [controllerId, wardId]
  )
}

const getControllersByWard = async (wardId) => {
  const [controllers] = await pool.query(
    `SELECT u.id, u.name, u.email, cw.assignedAt 
     FROM controller_wards cw
     JOIN users u ON cw.controllerId = u.id
     WHERE cw.wardId = ?`,
    [wardId]
  )
  return controllers
}

module.exports = { 
  fetchWardDetails, 
  getAllWards, 
  createWard, 
  updateWard, 
  deleteWard, 
  uploadDocument,
  assignWardToController,
  unassignWardFromController,
  getControllersByWard
}
