const pool = require('../config/db.config')

// שולף ward מלא עם כל הטבלאות המשניות
async function fetchWard(id) {
  const [[base]]   = await pool.query('SELECT * FROM wards_base WHERE id_ashla = ?', [id])
  if (!base) return null
  const [[living]] = await pool.query('SELECT * FROM wards_living WHERE id_ashla = ?', [id])
  const [[ordain]] = await pool.query('SELECT * FROM wards_ordain WHERE id_ashla = ?', [id])
  const [[bank]]   = await pool.query('SELECT * FROM wards_bank_account WHERE id_ashla = ?', [id])
  const [[ni]]     = await pool.query('SELECT * FROM wards_national_security WHERE id_ashla = ?', [id])
  const [[health]] = await pool.query('SELECT * FROM wards_health WHERE id_ashla = ?', [id])
  const [[carer]]  = await pool.query('SELECT * FROM wards_caregiver WHERE id_ashla = ?', [id])
  const [[contacts]]= await pool.query('SELECT * FROM wards_contacts WHERE id_ashla = ?', [id])
  const [[misc]]   = await pool.query('SELECT * FROM wards_misc WHERE id_ashla = ?', [id])
  const [[cw]]     = await pool.query(
    `SELECT u.name AS controller_name, u.id AS controller_id FROM controller_wards cw
     JOIN users u ON cw.controller_id = u.id WHERE cw.ward_id = ? LIMIT 1`, [id]
  )
  return {
    id: base.id_ashla,
    // wards_base
    firstName: base.first_name, lastName: base.last_name,
    idNumber: base.id_number, birthDate: base.birth_date,
    gender: base.gender, phone: base.phone, email: base.email,
    status: base.status, caseNumber: base.case_number,
    // wards_living
    typeResidence: living?.type_residence, nameInstitution: living?.name_institution,
    address: living?.address, city: living?.city, street: living?.street,
    houseNumber: living?.house_number, apartment: living?.apartment, zip: living?.zip,
    // wards_ordain
    ordainDate: ordain?.ordain_date, typeOrdain: ordain?.type_ordain,
    isTemporary: ordain?.is_temporary, inspector: ordain?.inspector,
    attorney: ordain?.attorney, courtCase: ordain?.court_case, courtName: ordain?.court_name,
    // wards_bank_account
    bankName: bank?.bank_name, branchNumber: bank?.branch,
    accountNumber: bank?.account_number, accountOwner: bank?.account_owner,
    iban: bank?.iban, balanceDayAppointment: bank?.balance_day_appointment, bankNotes: bank?.notes,
    // wards_national_security
    biNumber: ni?.bi_number, biStatus: ni?.bi_status,
    disabilityAllowance: ni?.disability_allowance, ageAllowance: ni?.age_allowance,
    dependentsAllowance: ni?.dependents_allowance, branchCare: ni?.branch_care,
    allowancesType: ni?.allowances_type, allowancesAmount: ni?.allowances_amount, biNotes: ni?.bi_notes,
    // wards_health
    hmo: health?.hmo, healthStatus: health?.health_status,
    diagnoses: health?.diagnoses, medications: health?.medications,
    allergies: health?.allergies, doctorName: health?.doctor_name, doctorPhone: health?.doctor_phone,
    // wards_caregiver
    caregiverName: carer?.caregiver_name, caregiverRole: carer?.caregiver_role,
    caregiverPhone: carer?.caregiver_phone, caregiverAgency: carer?.caregiver_agency,
    caregiverHours: carer?.caregiver_hours, caregiverNotes: carer?.caregiver_notes,
    // wards_contacts
    contact1Name: contacts?.contact1_name, contact1Phone: contacts?.contact1_phone,
    contact1Relation: contacts?.contact1_relation, contact2Name: contacts?.contact2_name,
    contact2Phone: contacts?.contact2_phone, contact2Relation: contacts?.contact2_relation,
    emergencyContact: contacts?.emergency_contact, emergencyPhone: contacts?.emergency_phone,
    // wards_misc
    religion: misc?.religion, nationality: misc?.nationality,
    languages: misc?.languages, hobbies: misc?.hobbies, generalNotes: misc?.general_notes,
    // controller
    controllerName: cw?.controller_name, controllerId: cw?.controller_id
  }
}

const getAll = async (req, res, next) => {
  try {
    const [rows] = await pool.query(`
      SELECT b.id_ashla AS id, b.first_name AS firstName, b.last_name AS lastName,
             b.id_number AS idNumber, b.status,
             l.city, u.name AS controllerName
      FROM wards_base b
      LEFT JOIN wards_living l ON b.id_ashla = l.id_ashla
      LEFT JOIN controller_wards cw ON b.id_ashla = cw.ward_id
      LEFT JOIN users u ON cw.controller_id = u.id
    `)
    res.json(rows)
  } catch (err) { next(err) }
}

const getOne = async (req, res, next) => {
  try {
    const ward = await fetchWard(req.params.id)
    if (!ward) return res.status(404).json({ message: 'אשל"ת לא נמצאת' })
    res.json(ward)
  } catch (err) { next(err) }
}

const create = async (req, res, next) => {
  const conn = await pool.getConnection()
  try {
    await conn.beginTransaction()
    const { firstName, lastName, idNumber } = req.body
    const [result] = await conn.query(
      'INSERT INTO wards_base (first_name, last_name, id_number) VALUES (?, ?, ?)',
      [firstName, lastName, idNumber || null]
    )
    const id = result.insertId
    await conn.query('INSERT INTO wards_living (id_ashla) VALUES (?)', [id])
    await conn.query('INSERT INTO wards_ordain (id_ashla, ordain_date, type_ordain, is_temporary, inspector, attorney, court_case) VALUES (?, NULL, NULL, FALSE, NULL, NULL, NULL)', [id])
    await conn.query('INSERT INTO wards_bank_account (id_ashla) VALUES (?)', [id])
    await conn.query('INSERT INTO wards_national_security (id_ashla) VALUES (?)', [id])
    await conn.query('INSERT INTO wards_health (id_ashla) VALUES (?)', [id])
    await conn.query('INSERT INTO wards_caregiver (id_ashla) VALUES (?)', [id])
    await conn.query('INSERT INTO wards_contacts (id_ashla) VALUES (?)', [id])
    await conn.query('INSERT INTO wards_misc (id_ashla) VALUES (?)', [id])
    await conn.commit()
    const ward = await fetchWard(id)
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

    await conn.query(`UPDATE wards_base SET first_name=?, last_name=?, id_number=?, birth_date=?, gender=?, phone=?, email=?, status=?, case_number=? WHERE id_ashla=?`,
      [d.firstName, d.lastName, d.idNumber, d.birthDate||null, d.gender, d.phone, d.email, d.status, d.caseNumber, id])

    await conn.query(`UPDATE wards_living SET type_residence=?, name_institution=?, address=?, city=?, street=?, house_number=?, apartment=?, zip=? WHERE id_ashla=?`,
      [d.typeResidence, d.nameInstitution, d.address, d.city, d.street, d.houseNumber, d.apartment, d.zip, id])

    await conn.query(`UPDATE wards_ordain SET ordain_date=?, type_ordain=?, is_temporary=?, inspector=?, attorney=?, court_case=?, court_name=? WHERE id_ashla=?`,
      [d.ordainDate||null, d.typeOrdain, d.isTemporary||false, d.inspector, d.attorney, d.courtCase, d.courtName, id])

    await conn.query(`UPDATE wards_bank_account SET bank_name=?, branch=?, account_number=?, account_owner=?, iban=?, balance_day_appointment=?, notes=? WHERE id_ashla=?`,
      [d.bankName, d.branchNumber||null, d.accountNumber, d.accountOwner, d.iban, d.balanceDayAppointment||null, d.bankNotes, id])

    await conn.query(`UPDATE wards_national_security SET bi_number=?, bi_status=?, disability_allowance=?, age_allowance=?, dependents_allowance=?, branch_care=?, allowances_type=?, allowances_amount=?, bi_notes=? WHERE id_ashla=?`,
      [d.biNumber, d.biStatus, d.disabilityAllowance||null, d.ageAllowance||null, d.dependentsAllowance||null, d.branchCare, d.allowancesType, d.allowancesAmount||null, d.biNotes, id])

    await conn.query(`UPDATE wards_health SET hmo=?, health_status=?, diagnoses=?, medications=?, allergies=?, doctor_name=?, doctor_phone=? WHERE id_ashla=?`,
      [d.hmo, d.healthStatus, d.diagnoses, d.medications, d.allergies, d.doctorName, d.doctorPhone, id])

    await conn.query(`UPDATE wards_caregiver SET caregiver_name=?, caregiver_role=?, caregiver_phone=?, caregiver_agency=?, caregiver_hours=?, caregiver_notes=? WHERE id_ashla=?`,
      [d.caregiverName, d.caregiverRole, d.caregiverPhone, d.caregiverAgency, d.caregiverHours, d.caregiverNotes, id])

    await conn.query(`UPDATE wards_contacts SET contact1_name=?, contact1_phone=?, contact1_relation=?, contact2_name=?, contact2_phone=?, contact2_relation=?, emergency_contact=?, emergency_phone=? WHERE id_ashla=?`,
      [d.contact1Name, d.contact1Phone, d.contact1Relation, d.contact2Name, d.contact2Phone, d.contact2Relation, d.emergencyContact, d.emergencyPhone, id])

    await conn.query(`UPDATE wards_misc SET religion=?, nationality=?, languages=?, hobbies=?, general_notes=? WHERE id_ashla=?`,
      [d.religion, d.nationality, d.languages, d.hobbies, d.generalNotes, id])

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
