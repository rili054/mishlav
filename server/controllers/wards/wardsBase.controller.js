// ============================================================
// wardsBase.controller.js - קונטרולר פרטים בסיסיים של אשל"א
// מטפל בקריאה ועדכון של שם, ת.ז., מספר תיק, תאריך לידה, סטטוס
// ============================================================

const wardsBaseService = require('../../services/wards/wardsBase.service')

const getAll = async (req, res, next) => {
  try {
    const wards = await wardsBaseService.getAll() // שולף את כל האשל"ות מטבלת wards_base
    res.json(wards)
  } catch (err) { next(err) }
}

const getOne = async (req, res, next) => {
  try {
    const ward = await wardsBaseService.getById(req.params.id) // שולף אשל"א ספציפי לפי id שבנתיב
    if (!ward) return res.status(404).json({ message: 'אשל"א לא נמצאת' })
    res.json(ward)
  } catch (err) { next(err) }
}

const update = async (req, res, next) => {
  try {
    const ward = await wardsBaseService.update(req.params.id, req.body) // מעדכן לפי id + נתונים מגוף הבקשה
    res.json(ward)
  } catch (err) { next(err) }
}

module.exports = { getAll, getOne, update }
