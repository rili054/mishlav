// ============================================================
// visit.controller.js - קונטרולר ביקורים
// מקבל בקשות מהראוטר לגבי ביקורים, קורא לservice ומחזיר תשובה
// ============================================================

const visitService = require('../services/visit.service')

const getByWard = async (req, res, next) => {
  try {
    const visits = await visitService.getVisitsByWard(req.query.wardId) // wardId מגיע כquery param: /api/visits?wardId=X
    res.json(visits)
  } catch (err) { next(err) }
}

const create = async (req, res, next) => {
  try {
    const visit = await visitService.createVisit(
      req.body.wardId,       // מזהה האשל"א מגוף הבקשה
      req.user.id,           // מזהה הבקר - מגיע מהטוקן (auth middleware)
      req.user.name,         // שם הבקר - מגיע מהטוקן
      req.body.date,         // תאריך הביקור
      req.body.notes,        // הערות
      req.file?.filename     // שם קובץ הקבלה אם הועלה (מגיע מ-multer)
    )
    res.status(201).json(visit) // 201 = נוצר בהצלחה
  } catch (err) { next(err) }
}

module.exports = { getByWard, create }
