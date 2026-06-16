// ============================================================
// wardsLiving.controller.js - קונטרולר פרטי מגורים של אשל"א
// מטפל בקריאה ועדכון: סוג מגורים, מוסד, כתובת, עיר
// ============================================================

const wardsLivingService = require('../../services/wards/wardsLiving.service')

const getOne = async (req, res, next) => {
  try {
    const living = await wardsLivingService.getById(req.params.id) // שולף פרטי מגורים לפי id אשל"א
    if (!living) return res.status(404).json({ message: 'מידע מגורים לא נמצא' })
    res.json(living)
  } catch (err) { next(err) }
}

const update = async (req, res, next) => {
  try {
    await wardsLivingService.update(req.params.id, req.body) // מעדכן פרטי מגורים
    res.json({ message: 'מידע מגורים עודכן' })
  } catch (err) { next(err) }
}

module.exports = { getOne, update }
