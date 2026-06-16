// ============================================================
// controllers/wards/index.js - קונטרולר אשל"ות ראשי
// מטפל בפעולות הכלליות: קריאה, יצירה, מחיקה, הקצאות, מסמכים
// ============================================================

const wardService = require('../../services/wards')
const documentsService = require('../../services/wards/documents.service')
const controllerWardsService = require('../../services/wards/controllerWards.service')

const getAll = async (req, res, next) => {
  try {
    // מעביר id ותפקיד מהטוקן - service יחליט אם להחזיר הכל או רק של הבקר הזה
    const wards = await wardService.getAllWards(req.user.id, req.user.role)
    res.json(wards)
  } catch (err) { next(err) }
}

const create = async (req, res, next) => {
  try {
    const { idAshla, firstName, lastName, caseNumber } = req.body // שולף פרטי אשל"א מגוף הבקשה
    const ward = await wardService.createWard(idAshla, firstName, lastName, caseNumber) // יוצר ב-5 טבלאות בtransaction
    res.status(201).json(ward)
  } catch (err) {
    if (err.message.includes('חובה')) {
      return res.status(400).json({ message: err.message }) // חסר שדה חובה
    }
    next(err)
  }
}

const remove = async (req, res, next) => {
  try {
    await wardService.deleteWard(req.params.id) // מוחק לפי id שבנתיב
    res.json({ message: 'נמחק' })
  } catch (err) { next(err) }
}

const uploadDocument = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'לא הועלה קובץ' }) // multer לא קיבל קובץ
    const doc = await documentsService.create(req.body.wardId, req.file.originalname) // שומר רשומה ב-DB
    res.status(201).json(doc)
  } catch (err) { next(err) }
}

const assignController = async (req, res, next) => {
  try {
    const { controllerId } = req.body
    await controllerWardsService.assign(req.params.id, controllerId) // מקצה בקר לאשל"א
    res.json({ message: 'אשל"א הוקצה לבקר בהצלחה' })
  } catch (err) {
    if (err.message.includes('כבר')) {
      return res.status(409).json({ message: err.message }) // 409 = כבר מוקצה
    }
    next(err)
  }
}

const unassignController = async (req, res, next) => {
  try {
    const { controllerId } = req.body
    await controllerWardsService.unassign(req.params.id, controllerId) // מוחק הקצאה
    res.json({ message: 'הקצאה בוטלה' })
  } catch (err) { next(err) }
}

const getControllers = async (req, res, next) => {
  try {
    const controllers = await controllerWardsService.getAllByWardId(req.params.id) // כל הבקרים של אשל"א זה
    res.json(controllers)
  } catch (err) { next(err) }
}

module.exports = { getAll, create, remove, uploadDocument, assignController, unassignController, getControllers }
