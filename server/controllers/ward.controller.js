const pool = require('../config/db.config')

// שולף ward מלא עם כל הטבלאות המשניות
async function fetchWard(id) {
  const [[base]]   = await pool.query('SELECT * FROM wards_base WHERE id_ashla = ?', [id])
  if (!base) return null
  const [[living]] = await pool.query('SELECT * FROM wards_living WHERE id_ashla = ?', [id])
  const [[ordain]] = await pool.query('SELECT * FROM wardsֹֹֹֹֹ_ordain WHERE id_ashla = ?', [id])
  const [[bank]]   = await pool.query('SELECT * FROM wards_bank_acount WHERE id_ashla = ?', [id])
  const [[ni]]     = await pool.query('SELECT * FROM wards_national_security WHERE id_ashla = ?', [id])
  const [[cw]]     = await pool.query(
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

const getAll = async (req, res, next) => {
  try {
    const [rows] = await pool.query(`
      SELECT b.id_ashla AS id, b.first_name AS firstName, b.last_name AS lastName,
             b.case_number AS caseNumber, b.status,
             l.city, u.name AS controllerName
      FROM wards_base b
      LEFT JOIN wards_living l ON b.id_ashla = l.id_ashla
      LEFT JOIN controller_wards cw ON b.id_ashla = cw.wardId
      LEFT JOIN users u ON cw.controllerId = u.id
    `)
    res.json(rows)
  } catch (err) { next(err) }
}

const getOne = async (req, res, next) => {
  try {
    const ward = await fetchWard(req.params.id)
    if (!ward) return res.status(404).json({ message: 'אשל"א לא נמצאת' })
    res.json(ward)
  } catch (err) { next(err) }
}

const create = async (req, res, next) => {
  const conn = await pool.getConnection()
  try {
    await conn.beginTransaction()
    const { idAshla, firstName, lastName, caseNumber } = req.body
    
    if (!idAshla) {
      return res.status(400).json({ message: 'מספר תעודת זהות של האשל"א חובה' })
    }
    
    const [result] = await conn.query(
      'INSERT INTO wards_base (id_ashla, first_name, last_name, case_number) VALUES (?, ?, ?, ?)',
      [idAshla, firstName, lastName, caseNumber || 0]
    )
    await conn.query('INSERT INTO wards_living (id_ashla, type_residence, address, city) VALUES (?, ?, ?, ?)', [idAshla, 'לא צוין', 'לא צוין', 'לא צוין'])
    await conn.query('INSERT INTO wardsֹֹֹֹֹ_ordain (id_ashla, ordain_date, type_ordain, is_temporary, Inspector, attorney, court_case) VALUES (?, NOW(), ?, FALSE, ?, ?, ?)', [idAshla, 'לא צוין', 'לא צוין', 'לא צוין', 'לא צוין'])
    await conn.query('INSERT INTO wards_bank_acount (id_ashla, bank_name, branch, account_number, Balance_day_appointment) VALUES (?, ?, 0, ?, 0)', [idAshla, 'לא צוין', 'לא צוין'])
    await conn.query('INSERT INTO wards_national_security (id_ashla, brunch_care, allowances_type, allowances_amount) VALUES (?, ?, ?, 0)', [idAshla, 'לא צוין', 'לא צוין'])
    await conn.commit()
    const ward = await fetchWard(idAshla)
    res.status(201).json(ward)
  } catch (err) {
    await conn.rollback()
    next(err)
  } finally { conn.release() }
}

const update = async (req, res, next) => {
  const conn = await pool.getConnection()
  try {
    await conn.beginTransaction()
    const id = req.params.id
    const d = req.body

    await conn.query(`UPDATE wards_base SET first_name=?, last_name=?, case_number=?, birth_date=?, status=? WHERE id_ashla=?`,
      [d.firstName, d.lastName, d.caseNumber, d.birthDate||null, d.status, id])

    await conn.query(`UPDATE wards_living SET type_residence=?, name_institution=?, address=?, city=? WHERE id_ashla=?`,
      [d.typeResidence, d.nameInstitution, d.address, d.city, id])

    await conn.query(`UPDATE wardsֹֹֹֹֹ_ordain SET ordain_date=?, type_ordain=?, is_temporary=?, Inspector=?, attorney=?, court_case=? WHERE id_ashla=?`,
      [d.ordainDate||null, d.typeOrdain, d.isTemporary||false, d.inspector, d.attorney, d.courtCase, id])

    await conn.query(`UPDATE wards_bank_acount SET bank_name=?, branch=?, account_number=?, Balance_day_appointment=? WHERE id_ashla=?`,
      [d.bankName, d.branchNumber||null, d.accountNumber, d.balanceDayAppointment||null, id])

    await conn.query(`UPDATE wards_national_security SET brunch_care=?, allowances_type=?, allowances_amount=? WHERE id_ashla=?`,
      [d.branchCare, d.allowancesType, d.allowancesAmount||null, id])

    await conn.commit()
    const ward = await fetchWard(id)
    res.json(ward)
  } catch (err) {
    await conn.rollback()
    next(err)
  } finally { conn.release() }
}

const remove = async (req, res, next) => {
  try {
    await pool.query('DELETE FROM wards_base WHERE id_ashla = ?', [req.params.id])
    res.json({ message: 'נמחק' })
  } catch (err) { next(err) }
}

const uploadDocument = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'לא הועלה קובץ' })
    const [result] = await pool.query(
      'INSERT INTO documents (ward_id, path, name, date) VALUES (?, ?, ?, NOW())',
      [req.body.wardId, req.file.path, req.file.originalname]
    )
    res.status(201).json({ id: result.insertId, name: req.file.originalname })
  } catch (err) { next(err) }
}

module.exports = { getAll, getOne, create, update, remove, uploadDocument }
